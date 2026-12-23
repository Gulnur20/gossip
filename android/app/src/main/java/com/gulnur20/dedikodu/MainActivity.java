package com.gulnur20.dedikodu;

import android.graphics.Color;
import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.activity.SystemBarStyle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Oyun hep koyu: sistem çubuklarındaki simgeler açık renk olsun.
        SystemBarStyle koyu = SystemBarStyle.dark(Color.TRANSPARENT);
        EdgeToEdge.enable(this, koyu, koyu);
    }
}
