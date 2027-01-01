package kr.kaiwa.english;

import android.Manifest;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.ArrayList;
import java.util.Locale;
import org.json.JSONObject;

/** 앱 안에 넣어 둔 학습 화면(assets/index.html)을 띄우고, 휴대전화의 음성 읽기와 음성 인식을 연결한다. */
public class MainActivity extends Activity {
  private final Handler ui = new Handler(Looper.getMainLooper());
  private WebView web;
  private TextToSpeech tts;
  private int ttsState = 0; // 0 준비 중, 1 사용 가능, -1 영어 음성 없음
  private SpeechRecognizer sr;
  private Updater updater;
  private boolean checking;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    if (android.os.Build.VERSION.SDK_INT >= 27) { // 흰 화면에 맞춰 아래 이동 막대도 흰색, 단추는 어둡게
      getWindow().setNavigationBarColor(0xffffffff);
      getWindow().getDecorView().setSystemUiVisibility(0x2000 | 0x10); // LIGHT_STATUS_BAR | LIGHT_NAVIGATION_BAR
    }
    try {
      updater = new Updater(new java.io.File(getFilesDir(), "update"), getString(R.string.update_url), getResources().getInteger(R.integer.content), getPackageManager().getPackageInfo(getPackageName(), 0).versionCode);
    } catch (PackageManager.NameNotFoundException e) { throw new IllegalStateException(e); }
    web = new WebView(this);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true); // 학습 기록
    web.getSettings().setTextZoom(100); // 글자 크기는 앱 설정에서 고른다
    web.setWebChromeClient(new WebChromeClient());
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) { return !url.startsWith("file:///android_asset/"); }
    });
    web.addJavascriptInterface(new Bridge(), "KaiwaApp");
    setContentView(web);
    tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
      @Override public void onInit(int s) {
        if (s != TextToSpeech.SUCCESS || tts == null) { ttsState = -1; return; }
        int r = tts.setLanguage(Locale.US);
        ttsState = r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED ? -1 : 1;
      }
    });
    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
      @Override public void onStart(String id) {}
      @Override public void onDone(String id) { send("tts", id, "done"); }
      @Override public void onError(String id) { send("tts", id, "error"); }
      @Override public void onStop(String id, boolean interrupted) { send("tts", id, "stop"); }
    });
    if (b == null || web.restoreState(b) == null) web.loadUrl("file:///android_asset/index.html");
  }

  @Override protected void onResume() { super.onResume(); if (System.currentTimeMillis() - updater.last() > 60000L) update(false); }

  /** 새 내용을 뒤에서 확인하고 내려받는다. 앱을 열 때마다 하되 1분에 한 번까지만 한다. */
  private void update(final boolean asked) {
    if (checking) return;
    checking = true;
    new Thread(new Runnable() { @Override public void run() {
      final String r = updater.check(System.currentTimeMillis());
      ui.post(new Runnable() { @Override public void run() { checking = false; send("upd", r, asked ? "asked" : ""); } });
    }}).start();
  }

  /** 화면 쪽 함수 __kaiwa(종류, 값, 값)를 부른다. */
  private void send(final String kind, final String a, final String c) {
    ui.post(new Runnable() { @Override public void run() {
      if (web != null) web.evaluateJavascript("window.__kaiwa&&__kaiwa(" + JSONObject.quote(kind) + "," + JSONObject.quote(a) + "," + JSONObject.quote(c) + ")", null);
    }});
  }

  /** hint: 지금 연습하는 말(줄마다 하나). 비어 있어도 된다. */
  private void startListening(String hint) {
    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
      requestPermissions(new String[] {Manifest.permission.RECORD_AUDIO}, 1);
      send("sr", "error", "ask");
      return;
    }
    if (!SpeechRecognizer.isRecognitionAvailable(this)) { send("sr", "error", "unavailable"); return; }
    if (sr != null) sr.destroy();
    sr = SpeechRecognizer.createSpeechRecognizer(this);
    sr.setRecognitionListener(new RecognitionListener() {
      private String first(Bundle r) {
        ArrayList<String> x = r == null ? null : r.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        return x == null || x.isEmpty() ? "" : x.get(0);
      }
      @Override public void onReadyForSpeech(Bundle p) { send("sr", "ready", ""); } // 이제부터 들린다
      @Override public void onBeginningOfSpeech() {}
      @Override public void onRmsChanged(float v) {}
      @Override public void onBufferReceived(byte[] v) {}
      @Override public void onEndOfSpeech() {}
      @Override public void onEvent(int t, Bundle p) {}
      @Override public void onPartialResults(Bundle r) { send("sr", "partial", first(r)); }
      @Override public void onResults(Bundle r) {
        ArrayList<String> x = r == null ? null : r.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (x != null && x.size() > 1) send("sr", "alts", new org.json.JSONArray(x).toString()); // 비슷하게 들린 다른 후보
        send("sr", "final", first(r));
      }
      @Override public void onError(int e) {
        send("sr", "error", e == SpeechRecognizer.ERROR_NO_MATCH || e == SpeechRecognizer.ERROR_SPEECH_TIMEOUT ? "quiet"
          : e == SpeechRecognizer.ERROR_NETWORK || e == SpeechRecognizer.ERROR_NETWORK_TIMEOUT ? "network"
          : e == SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "not_granted"
          : e == 12 || e == 13 ? "language" : String.valueOf(e)); // 12, 13: 영어 미지원 또는 미설치
      }
    });
    Intent i = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
    i.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
    i.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "en-US");
    i.putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, getPackageName());
    i.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
    i.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 5);
    // 안드로이드 13부터: 연습하는 말을 귀띔해 짧은 단어를 엉뚱하게 듣는 일을 줄인다
    if (android.os.Build.VERSION.SDK_INT >= 33 && hint != null && !hint.isEmpty())
      i.putStringArrayListExtra(RecognizerIntent.EXTRA_BIASING_STRINGS, new ArrayList<String>(java.util.Arrays.asList(hint.split("\n"))));
    i.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 4000L);
    sr.startListening(i);
  }

  @Override public void onRequestPermissionsResult(int code, String[] p, int[] r) {
    send("sr", "permission", r.length > 0 && r[0] == PackageManager.PERMISSION_GRANTED ? "yes" : "no");
  }

  private static final int SAVE = 3, PICK = 4;
  private String pending; // 저장할 곳을 고르는 동안 들고 있는 기록

  /** 기록 백업 명령. 결과는 JSON으로 바로 돌려주고, 파일을 고르는 화면이 필요한 일은 나중에 send로 알린다. */
  private String backup(final String cmd, final String data) {
    String ok = "true";
    if (cmd.equals("save")) {
      if (Backup.auto()) ok = String.valueOf(Backup.save(this, data));
      else {
        ok = "\"ask\"";
        ui.post(new Runnable() { @Override public void run() { pending = data; ask(new Intent(Intent.ACTION_CREATE_DOCUMENT).putExtra(Intent.EXTRA_TITLE, Backup.name()).setType("application/json"), SAVE); } });
      }
    } else if (cmd.equals("pick")) ui.post(new Runnable() { @Override public void run() { ask(new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*"), PICK); } });
    return "{\"ok\":" + ok + ",\"auto\":" + Backup.auto() + ",\"last\":" + Backup.prefs(this).getLong("last", 0) + "}";
  }
  private void ask(Intent i, int code) {
    try { startActivityForResult(i.addCategory(Intent.CATEGORY_OPENABLE), code); } catch (RuntimeException e) { send("file", "", "err"); }
  }
  @Override protected void onActivityResult(final int code, int result, Intent i) {
    super.onActivityResult(code, result, i);
    final Uri u = result == RESULT_OK && i != null ? i.getData() : null;
    final String data = pending;
    pending = null;
    if (u == null || code != PICK && (code != SAVE || data == null)) return;
    new Thread(new Runnable() { @Override public void run() {
      try {
        if (code == SAVE) { Backup.write(getContentResolver(), u, data); Backup.done(MainActivity.this); send("file", "", "saved"); return; }
        try (java.io.InputStream in = getContentResolver().openInputStream(u)) {
          if (in == null) throw new java.io.IOException("open");
          java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream();
          byte[] b = new byte[65536];
          for (int n; (n = in.read(b)) > 0; ) { o.write(b, 0, n); if (o.size() > 20000000) throw new java.io.IOException("big"); } // 엉뚱한 큰 파일
          send("file", o.toString("UTF-8"), "text");
        }
      } catch (java.io.IOException | RuntimeException e) { send("file", "", "err"); }
    }}).start();
  }

  private android.speech.tts.Voice main, second; // 상대 음성과 내 음성
  /** 기기에 이미 설치된 다른 미국 영어 음성. 남자 목소리로 알려진 것을 먼저 고른다. */
  private android.speech.tts.Voice other() {
    android.speech.tts.Voice best = null;
    int top = -1;
    java.util.Set<android.speech.tts.Voice> all = tts.getVoices();
    if (all == null) return null;
    for (android.speech.tts.Voice v : all) {
      if (v.getName().equals(main.getName()) || v.isNetworkConnectionRequired() || !v.getLocale().getLanguage().equals("en")
        || v.getFeatures() != null && v.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
      int p = (v.getLocale().getCountry().equals("US") ? 2 : 0) + (v.getName().matches(".*-x-(iom|iol|tpd)-.*") ? 4 : 0) + (v.getName().endsWith("language") ? 0 : 1);
      if (p > top || p == top && v.getName().compareTo(best.getName()) < 0) { top = p; best = v; }
    }
    return best;
  }

  private class Bridge {
    @JavascriptInterface public String backup(String cmd, String data) { return MainActivity.this.backup(cmd, data); }
    /** 화면에 펼칠 내용: 내려받은 새 내용 또는 앱에 든 내용. */
    @JavascriptInterface public String page() throws java.io.IOException {
      String h = updater.page();
      if (h != null) return h;
      try (java.io.InputStream in = getAssets().open("app.html")) { return new String(Updater.read(in), "UTF-8"); }
    }
    @JavascriptInterface public void ready() { updater.ready(); }
    @JavascriptInterface public String update(String cmd) {
      if (cmd.equals("check")) ui.post(new Runnable() { @Override public void run() { MainActivity.this.update(true); } });
      else if (cmd.equals("apk")) startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(getString(R.string.update_url) + "english-kaiwa.apk")));
      return updater.status();
    }
    @JavascriptInterface public String speak(String text, float rate, String id) {
      if (ttsState != 1) return ttsState == 0 ? "wait" : "none";
      tts.setSpeechRate(rate);
      return tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, id) == TextToSpeech.SUCCESS ? "ok" : "none";
    }
    /** 대화용. me가 참이면 다른 음성으로 읽고, 음성이 하나뿐이면 낮은 소리로 읽는다. */
    @JavascriptInterface public String say(String text, float rate, boolean me, String id) {
      if (ttsState != 1) return ttsState == 0 ? "wait" : "none";
      try {
        if (main == null) { main = tts.getVoice(); second = other(); }
        if (main != null && second != null) tts.setVoice(me ? second : main);
        tts.setPitch(!me ? 1f : second != null ? 0.95f : 0.75f);
      } catch (RuntimeException e) { second = null; } // 음성 목록을 못 읽는 기기에서는 기본 음성으로 읽는다
      return speak(text, rate, id);
    }
    /** 듣거나 시험을 보는 동안 화면을 켜 둔다. */
    @JavascriptInterface public void awake(final boolean on) { ui.post(new Runnable() { @Override public void run() {
      if (on) getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    } }); }
    @JavascriptInterface public void hush() { if (tts != null) tts.stop(); }
    @JavascriptInterface public void listen() { listenFor(""); }
    @JavascriptInterface public void listenFor(final String hint) { ui.post(new Runnable() { @Override public void run() { startListening(hint); } }); }
    @JavascriptInterface public void stopListening() { ui.post(new Runnable() { @Override public void run() { if (sr != null) sr.stopListening(); } }); }
    @JavascriptInterface public void copy(String t) {
      ((ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE)).setPrimaryClip(ClipData.newPlainText("kaiwa", t));
    }
  }

  @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
  @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
  @Override protected void onPause() { super.onPause(); if (tts != null) tts.stop(); if (sr != null) sr.cancel(); send("sr", "error", "quiet"); }
  @Override protected void onDestroy() {
    if (tts != null) { tts.shutdown(); tts = null; }
    if (sr != null) { sr.destroy(); sr = null; }
    web.destroy(); web = null;
    super.onDestroy();
  }
}
