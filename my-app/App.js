import { useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Alert, BackHandler, Linking, Platform, Share, StyleSheet, useColorScheme, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system/legacy';
import { HTML } from './htmlContent';

// Must match the --bg tokens in ../index.html (Forest & Sand)
const BG_LIGHT = '#ffffff';
const BG_DARK = '#14180f';

export default function App() {
  const isDark = useColorScheme() === 'dark';
  const bg = isDark ? BG_DARK : BG_LIGHT;
  const webRef = useRef(null);
  const canGoBackRef = useRef(false);

  // Android hardware back button -> go back inside the WebView first
  useEffect(() => {
    if (Platform.OS !== 'android') return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBackRef.current && webRef.current) {
        webRef.current.goBack();
        return true; // handled — don't exit the app
      }
      return false; // let the OS close the app
    });
    return () => sub.remove();
  }, []);

  // Tell the web layer whether the save actually landed in the gallery
  function notifyWeb(ok, reason) {
    const js = `window.__saveResult && window.__saveResult(${ok ? 'true' : 'false'}, ${JSON.stringify(reason || '')}); true;`;
    webRef.current?.injectJavaScript(js);
  }

  // Save images coming from the web app into the phone gallery
  async function handleMessage(event) {
    let msg;
    try { msg = JSON.parse(event.nativeEvent.data); } catch { return; }
    if (!msg || !msg.type) return;

    // Open external links (Instagram, YouTube, email, Play Store, privacy policy…)
    if (msg.type === 'open' && msg.url) {
      Linking.openURL(msg.url).catch(() => Alert.alert('Could not open link', msg.url));
      return;
    }
    // Share the app
    if (msg.type === 'share') {
      Share.share({ message: msg.text || '' }).catch(() => {});
      return;
    }
    if (msg.type !== 'save' || !msg.data) return;
    let fileUri = null;
    try {
      // writeOnly = true: only asks for permission to WRITE to the gallery.
      // Without it expo-media-library also asks for AUDIO/VIDEO read access, which is
      // blocked in app.json -> "AUDIO permission not declared in AndroidManifest".
      const perm = await MediaLibrary.requestPermissionsAsync(true);
      if (!perm.granted) {
        notifyWeb(false, 'Permission denied');
        Alert.alert(
          'Permission needed',
          'Please allow photo access so Grid Maker can save images to your gallery.'
        );
        return;
      }
      const base64 = String(msg.data).split(',')[1];
      fileUri = FileSystem.cacheDirectory + (msg.name || `gridmaker_${Date.now()}.png`);
      await FileSystem.writeAsStringAsync(fileUri, base64, { encoding: FileSystem.EncodingType.Base64 });
      await MediaLibrary.saveToLibraryAsync(fileUri);
      notifyWeb(true);
    } catch (e) {
      notifyWeb(false, e && e.message ? e.message : String(e));
      Alert.alert('Save error', String(e && e.message ? e.message : e));
    } finally {
      // the gallery has its own copy now — don't leave the cache growing
      if (fileUri) FileSystem.deleteAsync(fileUri, { idempotent: true }).catch(() => {});
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} backgroundColor={bg} />
      <WebView
        ref={webRef}
        style={[styles.web, { backgroundColor: bg }]}
        originWhitelist={['*']}
        source={{ html: HTML, baseUrl: 'https://gridmaker.local/' }}
        javaScriptEnabled
        domStorageEnabled
        allowFileAccess
        allowsInlineMediaPlayback
        onMessage={handleMessage}
        onNavigationStateChange={(nav) => { canGoBackRef.current = nav.canGoBack; }}
        setSupportMultipleWindows={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_LIGHT },
  web: { flex: 1, backgroundColor: BG_LIGHT },
});
