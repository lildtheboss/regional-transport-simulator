package fr.monpetitquartier;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintManager;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.view.Window;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.OutputStream;
import java.nio.charset.Charset;
import java.util.Locale;

/**
 * Mon petit quartier — Android wrapper.
 * Shows the offline game (assets/index.html, built by tools/build-single.py) in a WebView.
 * The page talks to Android through window.AndroidBridge:
 *   speak(text, rate)   French text-to-speech, used only where the tutor turned read-aloud on
 *   stop()              stop speaking
 * While speaking, Android 8+ reports each word (onRangeStart) → ARA.audio._range(start), then ARA.audio._end(),
 * so the story reader can highlight the word being read.
 *   saveFile(name, text) "save as" dialog for backups
 *   printPage()         Android print service for the page on screen (the parent page; « Save as PDF » works too)
 * Back button: asks the page (ARA.ui.androidBack) to close a pop-up or go back one screen.
 */
public class MainActivity extends Activity {
    private static final int REQ_OPEN = 1;
    private static final int REQ_SAVE = 2;

    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady = false;
    private ValueCallback<Uri[]> fileCallback;
    private String pendingSave;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        requestWindowFeature(Window.FEATURE_NO_TITLE);
        web = new WebView(this);
        setContentView(web);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);          // localStorage: profiles and progress
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);           // the game itself is file:///android_asset/index.html
        s.setAllowFileAccessFromFileURLs(false);
        s.setAllowUniversalAccessFromFileURLs(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setSaveFormData(false);
        s.setTextZoom(100);
        s.setMediaPlaybackRequiresUserGesture(true);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                // Only the game's own pages load. Nothing else opens: no browser, no other app, no other file.
                return !url.startsWith("file:///android_asset/");
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (fileCallback != null) fileCallback.onReceiveValue(null);
                fileCallback = callback;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try {
                    startActivityForResult(Intent.createChooser(i, "Backup"), REQ_OPEN);
                } catch (ActivityNotFoundException e) {
                    fileCallback = null;
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "AndroidBridge");

        tts = new TextToSpeech(this, new TextToSpeech.OnInitListener() {
            @Override
            public void onInit(int status) {
                if (status == TextToSpeech.SUCCESS) {
                    int r = tts.setLanguage(Locale.FRANCE);
                    if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) r = tts.setLanguage(Locale.FRENCH);
                    ttsReady = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        public void onStart(String id) { }
                        public void onDone(String id) { js("ARA.audio._end()"); }
                        public void onError(String id) { js("ARA.audio._end()"); }
                        // Android 8+ (API 26). No @Override: the app compiles against API 23, the call still arrives at run time.
                        public void onRangeStart(String id, int start, int end, int frame) { js("ARA.audio._range(" + start + ")"); }
                    });
                }
            }
        });

        if (state != null) web.restoreState(state);
        else web.loadUrl("file:///android_asset/index.html");
    }

    private class Bridge {
        @JavascriptInterface
        public void speak(String text, float rate) {
            if (!ttsReady) {
                runOnUiThread(new Runnable() { public void run() {
                    Toast.makeText(MainActivity.this, "No French voice: install one in Settings › Text-to-speech", Toast.LENGTH_LONG).show();
                } });
                return;
            }
            tts.setSpeechRate(rate > 0 ? rate : 0.9f);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "say");
        }

        @JavascriptInterface
        public boolean hasVoice() { return ttsReady; }

        @JavascriptInterface
        public void stop() { if (tts != null) tts.stop(); }

        @JavascriptInterface
        public void printPage() {
            runOnUiThread(new Runnable() { public void run() {
                PrintManager pm = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                if (pm == null || web == null) { Toast.makeText(MainActivity.this, "Printing is not available", Toast.LENGTH_LONG).show(); return; }
                pm.print("Mon petit quartier", web.createPrintDocumentAdapter("mon-petit-quartier"), new PrintAttributes.Builder().setMediaSize(PrintAttributes.MediaSize.NA_LETTER).build());
            } });
        }

        @JavascriptInterface
        public void saveFile(final String name, String text) {
            pendingSave = text;
            runOnUiThread(new Runnable() { public void run() {
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("application/json");
                i.putExtra(Intent.EXTRA_TITLE, name);
                try { startActivityForResult(i, REQ_SAVE); }
                catch (ActivityNotFoundException e) { Toast.makeText(MainActivity.this, "No file app available", Toast.LENGTH_LONG).show(); }
            } });
        }
    }

    private void js(final String code) {
        runOnUiThread(new Runnable() { public void run() {
            if (web != null) web.evaluateJavascript("(window.ARA && ARA.audio) ? (" + code + ", 1) : 0", null);
        } });
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        Uri uri = (result == RESULT_OK && data != null) ? data.getData() : null;
        if (request == REQ_OPEN) {
            if (fileCallback != null) fileCallback.onReceiveValue(uri != null ? new Uri[]{uri} : null);
            fileCallback = null;
        } else if (request == REQ_SAVE) {
            if (uri != null && pendingSave != null) {
                try {
                    OutputStream out = getContentResolver().openOutputStream(uri);
                    out.write(pendingSave.getBytes(Charset.forName("UTF-8")));
                    out.close();
                    Toast.makeText(this, "Backup saved", Toast.LENGTH_SHORT).show();
                } catch (Exception e) {
                    Toast.makeText(this, "Could not save the backup", Toast.LENGTH_LONG).show();
                }
            }
            pendingSave = null;
        }
        super.onActivityResult(request, result, data);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.ARA && ARA.ui && ARA.ui.androidBack) ? String(ARA.ui.androidBack()) : 'false'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (v == null || v.contains("false")) MainActivity.super.onBackPressed();
            }
        });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) tts.stop();
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
