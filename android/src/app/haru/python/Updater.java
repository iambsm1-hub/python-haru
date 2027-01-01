package app.haru.python;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Properties;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * 학습 내용(content.json: 파일 이름과 내용의 묶음)을 정해진 주소에서 내려받아 보관한다. 화면 기능을 쓰지 않아 따로 시험할 수 있다.
 * update.json: n 내용 번호, sha content.json의 SHA-256, min 필요한 앱 번호, apk 최신 앱 번호, apkVer 최신 앱 버전
 */
final class Updater {
  private static final int MAX = 8 << 20;
  private final File dir;
  private final String base;
  private final int bundled, app;

  /** base가 비어 있으면 확인하지 않는다. bundled는 앱에 든 내용의 번호, app은 앱 번호. */
  Updater(File dir, String base, int bundled, int app) { this.dir = dir; this.base = base; this.bundled = bundled; this.app = app; }

  private Properties load() {
    Properties p = new Properties();
    try (InputStream in = new FileInputStream(new File(dir, "state"))) { p.load(in); } catch (IOException | IllegalArgumentException e) { p.clear(); }
    return p;
  }
  private void save(Properties p) throws IOException {
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    p.store(o, null);
    write("state", o.toByteArray());
  }
  private static long num(Properties p, String k) {
    try { return Long.parseLong(p.getProperty(k, "0")); } catch (NumberFormatException e) { return 0; }
  }
  /** 쓰다가 꺼져도 반쯤 쓴 파일이 남지 않게 다른 이름으로 쓴 뒤 바꾼다. */
  private void write(String name, byte[] b) throws IOException {
    dir.mkdirs();
    File t = new File(dir, name + ".tmp");
    try (FileOutputStream o = new FileOutputStream(t)) { o.write(b); o.getFD().sync(); }
    if (!t.renameTo(new File(dir, name))) throw new IOException("rename");
  }
  static byte[] read(InputStream in) throws IOException {
    ByteArrayOutputStream o = new ByteArrayOutputStream();
    byte[] b = new byte[16384];
    for (int n; (n = in.read(b)) > 0; ) { o.write(b, 0, n); if (o.size() > MAX) throw new IOException("too big"); }
    return o.toByteArray();
  }
  static String sha(byte[] b) {
    try {
      StringBuilder s = new StringBuilder();
      for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x));
      return s.toString();
    } catch (NoSuchAlgorithmException e) { throw new IllegalStateException(e); }
  }
  private byte[] get(String name) throws IOException {
    HttpURLConnection c = (HttpURLConnection) new URL(base + name).openConnection();
    c.setConnectTimeout(10000);
    c.setReadTimeout(20000);
    c.setUseCaches(false);
    try {
      if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
      try (InputStream in = c.getInputStream()) { return read(in); }
    } finally { c.disconnect(); }
  }

  /** 새 내용이 있으면 받아 둔다. new 받았음, same 이미 최신, app 앱부터 새로 설치해야 함, fail 확인하지 못함. */
  synchronized String check(long now) {
    if (base.isEmpty()) return "off";
    try {
      JSONObject j = new JSONObject(new String(get("update.json"), "UTF-8"));
      Properties p = load();
      p.setProperty("apk", "" + j.optInt("apk"));
      p.setProperty("apkVer", j.optString("apkVer"));
      p.setProperty("last", "" + now);
      int n = j.getInt("n");
      if (n <= Math.max(bundled, Math.max(num(p, "n"), num(p, "bad")))) { save(p); return "same"; }
      if (j.optInt("min") > app) { save(p); return "app"; }
      byte[] b = get("content.json");
      if (!sha(b).equals(j.getString("sha"))) return "fail"; // 올리는 중이거나 전송이 깨졌다. 다음에 다시 받는다
      p.setProperty("n", "0"); // 파일을 바꾸는 사이에 꺼지면 앱에 든 내용을 쓴다
      save(p);
      write("content.json", b);
      p.setProperty("n", "" + n);
      p.setProperty("sha", sha(b));
      p.setProperty("tries", "0");
      save(p);
      return "new";
    } catch (Exception e) { return "fail"; }
  }

  /** 받아 둔 내용. 쓸 수 없으면 null이고, 그때는 앱에 든 내용을 쓴다. 두 번 열리지 않은 내용은 버린다. */
  synchronized String page() {
    Properties p = load();
    long n = num(p, "n"), tries = num(p, "tries");
    if (n <= bundled) return null;
    try (InputStream in = new FileInputStream(new File(dir, "content.json"))) {
      byte[] b = read(in);
      if (tries >= 2 || !sha(b).equals(p.getProperty("sha"))) {
        if (tries >= 2) p.setProperty("bad", "" + n);
        p.setProperty("n", "0");
        save(p);
        return null;
      }
      p.setProperty("tries", "" + (tries + 1));
      save(p);
      return new String(b, "UTF-8");
    } catch (IOException e) { return null; }
  }

  /** 화면이 제대로 열렸을 때 부른다. */
  synchronized void ready() {
    Properties p = load();
    if (num(p, "tries") == 0) return;
    p.setProperty("tries", "0");
    try { save(p); } catch (IOException e) { /* 다음에 다시 기록한다 */ }
  }

  synchronized long last() { return num(load(), "last"); }

  synchronized String status() {
    Properties p = load();
    try {
      return new JSONObject().put("on", !base.isEmpty()).put("last", num(p, "last")).put("n", Math.max(bundled, num(p, "n"))).put("apk", num(p, "apk") > app).put("apkVer", p.getProperty("apkVer", "")).toString();
    } catch (JSONException e) { return "{}"; }
  }
}
