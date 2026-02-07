import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { WebView } from 'react-native-webview';

const SecurePdfScreen = ({ route }) => {
  const pdfUrl = route?.params?.pdfUrl;
  const subjectName = route?.params?.subjectName ?? 'PDF';

  useEffect(() => {
    if (Platform.OS === 'android') {
      const { NativeModules } = require('react-native');
      NativeModules.PreventScreenshot?.enable();
    }
    return () => {
      if (Platform.OS === 'android') {
        const { NativeModules } = require('react-native');
        NativeModules.PreventScreenshot?.disable();
      }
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

      <WebView
        source={{ uri: viewerUrl }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        cacheEnabled={false}
        incognito
        allowFileAccess
        allowUniversalAccessFromFileURLs
      />
    </View>
  );
};

export default SecurePdfScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  title: {
    color: '#fff',
    textAlign: 'center',
    padding: 12,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
