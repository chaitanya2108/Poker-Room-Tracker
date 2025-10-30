import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import AuthScreen from '../components/AuthScreen';
import LoadingScreen from '../components/LoadingScreen';

export default function Index() {
  const [showLoading, setShowLoading] = useState(true);
  const [hasShownLoading, setHasShownLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if we should show the loading screen
    // For now, show it once per session
    if (!hasShownLoading) {
      // You can add logic here to check sessionStorage or AsyncStorage
      // to determine if video should be shown
      setShowLoading(true);
    }
  }, [hasShownLoading]);

  const handleLoadingComplete = () => {
    console.log('🎬 [INDEX] Loading screen completed');
    setShowLoading(false);
    setHasShownLoading(true);
  };

  // Show loading screen with video first
  if (showLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  // Then show auth screen
  return (
    <View style={styles.container}>
      <AuthScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
