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
        <Text style={{ color: 'red', textAlign: 'center', marginTop: 20 }}>
          PDF link not available
        </Text>
      </View>
    );
  }

  const cacheBuster = Date.now();

  const googleViewerUrl =
    `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
      pdfUrl
    )}&_=${cacheBuster}`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{subjectName}</Text>

      <WebView
        key={googleViewerUrl}
        source={{ uri: googleViewerUrl }}
        style={{ flex: 1 }}
        javaScriptEnabled
        domStorageEnabled
        mixedContentMode="always"
        originWhitelist={['*']}
        cacheEnabled={false}
        incognito
        startInLoadingState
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
});
