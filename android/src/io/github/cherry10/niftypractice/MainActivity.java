package io.github.cherry10.niftypractice;

import android.app.Activity;
import android.app.AlertDialog;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.res.Configuration;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/** Shows the Nifty Practice site as a full-screen app. Site updates appear without a new app file. */
public class MainActivity extends Activity {
    private static final Uri HOME = Uri.parse("https://tradingsimulator-two.vercel.app/trade");
    private static final String OFFLINE = "<meta name=viewport content='width=device-width'><style>:root{color-scheme:light dark}"
        + "body{font:17px/1.5 sans-serif;padding:30vh 24px 0;text-align:center}a{display:inline-block;padding:14px 28px;border-radius:10px;background:#1F55C4;color:#fff;text-decoration:none}</style>"
        + "<h2>No internet</h2><p>Connect once so the app can save itself on this phone.</p><a href='" + HOME + "'>Try again</a>";
    private WebView web;

    @Override protected void onCreate(Bundle saved) {
        super.onCreate(saved);
        web = new WebView(this);
        web.setBackgroundColor(getColor(R.color.bar));
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                if (HOME.getHost().equals(r.getUrl().getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, r.getUrl())); } catch (ActivityNotFoundException e) { /* no browser */ }
                return true;
            }
            // Android may stop the page to free memory. Start again instead of closing the app.
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
                recreate();
                return true;
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if (r.isForMainFrame()) v.loadDataWithBaseURL(null, OFFLINE, "text/html", "utf-8", null);
            }
        });
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(getColor(R.color.bar));
        root.addView(web);
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            // Newer phones draw apps under the status bar and keyboard, so leave room for them.
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, all) -> {
                Insets i = all.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
            boolean dark = (getResources().getConfiguration().uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
            int light = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            getWindow().getDecorView().getWindowInsetsController().setSystemBarsAppearance(dark ? 0 : light, light);
        } else {
            root.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR);
        }
        askForUpdate();
        if (saved == null || web.restoreState(saved) == null) web.loadUrl(HOME.toString());
    }
    /** Old versions of Android's built-in browser draw the app wrongly. */
    private void askForUpdate() {
        if (Build.VERSION.SDK_INT < 26) return;
        PackageInfo p = WebView.getCurrentWebViewPackage();
        if (p == null || p.versionName == null || !p.versionName.matches("\\d+\\..*")) return;
        if (Integer.parseInt(p.versionName.substring(0, p.versionName.indexOf('.'))) >= 125) return;
        new AlertDialog.Builder(this).setTitle("Update needed")
            .setMessage("This phone has an old version of Android System WebView, so some screens will look wrong. Update it in the Play Store.")
            .setPositiveButton("Update", (d, w) -> {
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + p.packageName))); } catch (ActivityNotFoundException e) { /* no Play Store */ }
            }).setNegativeButton("Later", null).show();
    }
    @Override protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }
}
