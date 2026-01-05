import React from 'react';
import { StyleSheet, ActivityIndicator, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const injectedColorFix = `
  (function() {
    const meta = document.querySelector('meta[name="color-scheme"]') || document.createElement('meta');
    meta.name = 'color-scheme';
    meta.content = 'light';
    if (!meta.parentElement) {
      document.head.appendChild(meta);
    }
    const style = document.createElement('style');
    style.textContent = "input, textarea, select, option { color: #0f172a !important; background-color: #ffffff !important; } ::placeholder { color: #6b7280 !important; }";
    document.head.appendChild(style);
  })();
  true;
`;

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" translucent={false} />
      <WebView
        source={{ uri: 'https://ecosense.ducbinh203.tech' }}
        style={styles.webview}
        startInLoadingState={true}
        androidForceDarkEnabled={false}
        injectedJavaScriptBeforeContentLoaded={injectedColorFix}
        renderLoading={() => (
          <SafeAreaView style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#0000ff" />
          </SafeAreaView>
        )}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowsBackForwardNavigationGestures={true}
        scalesPageToFit={true}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
});
