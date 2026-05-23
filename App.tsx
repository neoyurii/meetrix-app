import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { ThemeProvider, useAppTheme } from './src/Ui/ThemeContext';
import { PublicPagesNavigation } from './src/Pages/PublicPages/PublicPageNavigation/PublicPageNavigation';

function App() {
  const isDarkMode = useColorScheme() === 'light';

  return (
    <ThemeProvider>
      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        <AppContent />
      </SafeAreaProvider>
    </ThemeProvider>

  );
}

function AppContent() {
  const {theme} = useAppTheme()

  return (
    <View style={[styles.container, { backgroundColor: theme.background}]}>
      <PublicPagesNavigation/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 8,
  },
});

export default App;
