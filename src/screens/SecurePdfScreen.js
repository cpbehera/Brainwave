import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Platform,
  AppState,
} from 'react-native';
import { WebView } from 'react-native-webview';

const SecurePdfScreen = ({ route }) => {
  const pdfUrl = route?.params?.pdfUrl;
  const subjectName = route?.params?.subjectName ?? 'PDF';

  const [blur, setBlur] = useState(false);

  useEffect(() => {
    // 🔒 Screenshot / recording block
    if (Platform.OS === 'android') {
      const { NativeModules } = require('react-native');
      NativeModules.PreventScreenshot?.enable();
    }

    // 🔥 App background / focus listener
    const sub = AppState.addEventListener('change', state => {
      if (state !== 'active') {
        setBlur(true); // blur when background
      } else {
        setBlur(false); // remove blur on return
      }
    });

    return () => {
      if (Platform.OS === 'android') {
        const { NativeModules } = require('react-native');
        NativeModules.PreventScreenshot?.disable();
      }
      sub.remove();
    };
  }, []);

  if (!pdfUrl) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{subjectName}</Text>
        <Text style={{ color: 'red', textAlign: 'center' }}>
          PDF not available
        </Text>
      </View>
    );
  }

  const viewerUrl =
    `file:///android_asset/pdf_viewer.html?pdf=${encodeURIComponent(pdfUrl)}`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{subjectName}</Text>

      {/* 🔥 BLUR OVERLAY */}
      {blur && (
        <View style={styles.blurOverlay}>
          <Text style={styles.blurText}>
            ⚠️ Content Hidden for Security
          </Text>
        </View>
      )}

      <WebView
        source={{ uri: viewerUrl }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        cacheEnabled={false}
        incognito
        allowFileAccess
        allowUniversalAccessFromFileURLs
        style={{ opacity: blur ? 0 : 1 }}
      />
    </View>
  );
};

export default SecurePdfScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  title: {
    color: '#fff',
    textAlign: 'center',
    padding: 12,
    fontSize: 16,
    fontWeight: 'bold',
  },
  blurOverlay: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#020617',
    zIndex: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurText: {
    color: '#94A3B8',
    fontSize: 16,
    fontWeight: '600',
  },
});
