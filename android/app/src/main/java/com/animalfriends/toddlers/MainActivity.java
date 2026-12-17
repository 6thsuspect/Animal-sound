package com.animalfriends.toddlers;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        // Match Android's system bars to the warm canvas used by the toddler-friendly UI.
        int surface = Color.rgb(255, 246, 229);
        getWindow().setStatusBarColor(surface);
        getWindow().setNavigationBarColor(surface);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) {
            int appearance = getWindow().getDecorView().getSystemUiVisibility()
                | View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                appearance |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }
            getWindow().getDecorView().setSystemUiVisibility(appearance);
        }
    }
}
