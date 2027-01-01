package app.haru.python;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;
import org.json.JSONException;
import org.json.JSONObject;

/** 앱 안에 들어 있는 학습 화면(assets)을 여는 하나뿐인 화면입니다. */
public class MainActivity extends Activity {
    // 실제 인터넷 주소가 아니라, 앱 안의 파일을 가리키는 이름입니다.
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private Updater updater;
    private volatile JSONObject fresh;      // 내려받은 학습 내용. 없으면 앱에 든 파일을 씁니다
    private volatile boolean checking;

    @Override
    protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        try {
            updater = new Updater(new java.io.File(getFilesDir(), "update"), getString(R.string.update_url),
                    getResources().getInteger(R.integer.content), getPackageManager().getPackageInfo(getPackageName(), 0).versionCode);
        } catch (android.content.pm.PackageManager.NameNotFoundException e) {
            throw new IllegalStateException(e);        // 자기 자신은 언제나 있습니다
        }
        web = new WebView(this);
        web.addJavascriptInterface(new Bridge(), "HaruApp");
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);      // 학습 기록 저장
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.setWebViewClient(new Files());
        setContentView(web);
        web.loadUrl("https://" + HOST + "/index.html");
    }

    /** 화면이 요청하는 파일을 모두 앱 안에서 꺼내 줍니다. */
    private class Files extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
            Uri u = req.getUrl();
            String path = u.getPath() == null ? "" : u.getPath().replaceFirst("^/", "");
            Map<String, String> head = new HashMap<String, String>();
            head.put("Cache-Control", "no-cache");
            if (HOST.equals(u.getHost())) {
                if (path.equals("index.html")) load();    // 화면을 새로 열 때마다 가장 새로운 내용을 고릅니다
                JSONObject f = fresh;
                try {
                    if (f != null && f.has(path)) {
                        return new WebResourceResponse(type(path), "utf-8", 200, "OK", head, new ByteArrayInputStream(f.getString(path).getBytes("UTF-8")));
                    }
                    return new WebResourceResponse(type(path), path.endsWith(".wasm") || path.endsWith(".woff2") ? null : "utf-8",
                            200, "OK", head, getAssets().open(path));
                } catch (IOException | JSONException e) {
                    // 아래에서 '없음'으로 답합니다.
                }
            }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", head, new ByteArrayInputStream(new byte[0]));
        }

        // 안드로이드 7부터 있는 기능이라, 빌드용 목록(안드로이드 6)에는 없어 @Override를 붙이지 않습니다.
        public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
            return !HOST.equals(req.getUrl().getHost());   // 바깥 사이트로는 이동하지 않습니다.
        }
    }

    private void load() {
        String s = updater.page();
        try {
            fresh = s == null ? null : new JSONObject(s);
        } catch (JSONException e) {
            fresh = null;
        }
    }

    /** 새 내용이 있는지 뒤에서 확인하고, 끝나면 화면에 알립니다. */
    private void update(final boolean asked) {
        if (checking) return;
        checking = true;
        new Thread(new Runnable() {
            @Override
            public void run() {
                final String r = updater.check(System.currentTimeMillis());
                checking = false;
                runOnUiThread(new Runnable() {
                    @Override
                    public void run() {
                        if (!isDestroyed()) web.evaluateJavascript("window.appUpdate&&appUpdate('" + r + "'," + asked + ")", null);
                    }
                });
            }
        }).start();
    }

    /** 화면(자바스크립트)이 부를 수 있는 기능은 이 두 가지뿐입니다. */
    private class Bridge {
        /** 화면이 제대로 열렸습니다. */
        @JavascriptInterface
        public void ready() {
            updater.ready();
        }

        /** status 상태 보기, check 지금 확인, apk 새 설치 파일 내려받기 */
        @JavascriptInterface
        public String update(final String cmd) {
            if (!cmd.equals("status")) runOnUiThread(new Runnable() {
                @Override
                public void run() {
                    if (cmd.equals("check")) MainActivity.this.update(true);
                    if (cmd.equals("apk")) {
                        try {
                            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(getString(R.string.update_url) + "python-haru.apk")));
                        } catch (android.content.ActivityNotFoundException e) {
                            android.widget.Toast.makeText(MainActivity.this, "인터넷 브라우저가 없습니다.", android.widget.Toast.LENGTH_LONG).show();
                        }
                    }
                }
            });
            return updater.status();
        }
    }

    private static String type(String p) {
        if (p.endsWith(".html")) return "text/html";
        if (p.endsWith(".js")) return "text/javascript";
        if (p.endsWith(".json")) return "application/json";
        if (p.endsWith(".wasm")) return "application/wasm";
        if (p.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }

    /** 뒤로 가기: 앱 안에서 한 단계 돌아가고, 첫 화면이면 앱을 나갑니다. */
    @Override
    public void onBackPressed() {
        web.evaluateJavascript("!!(window.appBack&&window.appBack())", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String done) {
                if (!"true".equals(done)) moveTaskToBack(true);
            }
        });
    }

    @Override
    protected void onPause() {
        // 나가기 전에 쓰던 코드를 저장합니다.
        web.evaluateJavascript("window.appSave&&window.appSave()", null);
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        if (System.currentTimeMillis() - updater.last() > 60L * 60 * 1000) update(false);   // 한 시간에 한 번까지만
    }

    @Override
    protected void onDestroy() {
        web.destroy();
        super.onDestroy();
    }
}
