package com.edusecure

import android.os.Bundle
import android.view.WindowManager
import com.facebook.react.ReactActivity

class MainActivity : ReactActivity() {

  override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)

    // 🔒 BLOCK SCREENSHOT & SCREEN RECORDING
    window.setFlags(
      WindowManager.LayoutParams.FLAG_SECURE,
      WindowManager.LayoutParams.FLAG_SECURE
    )
  }

  override fun getMainComponentName(): String {
    return "EduSecure"
  }
}
