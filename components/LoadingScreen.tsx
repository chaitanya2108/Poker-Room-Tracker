import { useVideoPlayer, VideoView } from 'expo-video';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [showVideo, setShowVideo] = useState(true);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const player = useVideoPlayer(require('../assets/videos/Tilt Reels Endscreen_1752927966341-9qQIOnZg.mp4'), (player) => {
    player.loop = false;
    player.play();
  });

  useEffect(() => {
    console.log('🎬 [WELCOME VIDEO] LoadingScreen component mounted, preparing video');
    
    // Emergency fallback if video completely fails to load after 8 seconds
    const fallbackTimer = setTimeout(() => {
      if (!videoLoaded && !videoError) {
        console.log('🎬 [FALLBACK] Video failed to load after 8 seconds, showing static welcome screen');
        setShowFallback(true);
        setShowVideo(false);
        setTimeout(() => {
          console.log('🎬 [FALLBACK] Static welcome complete - proceeding to dashboard');
          onComplete();
        }, 3000);
      }
    }, 8000);

    return () => {
      clearTimeout(fallbackTimer);
    };
  }, [videoLoaded, videoError, onComplete]);

  useEffect(() => {
    const subscription = player.addListener('statusChange', (status) => {
      if (status.status === 'readyToPlay' && !videoLoaded) {
        console.log('🎬 [WELCOME VIDEO] Video loaded successfully');
        setVideoLoaded(true);
        player.play();
      }
    });

    const playbackSubscription = player.addListener('playToEnd', () => {
      console.log('🎬 [WELCOME VIDEO] Video playback completed naturally');
      onComplete();
    });

    return () => {
      subscription.remove();
      playbackSubscription.remove();
    };
  }, [player, videoLoaded, onComplete]);

  const handleSkipVideo = () => {
    console.log('🎬 [WELCOME VIDEO] User manually skipped video');
    player.pause();
    onComplete();
  };

  return (
    <View style={styles.container}>
      {showVideo && !videoError && (
        <>
          <VideoView
            player={player}
            style={styles.video}
            contentFit="cover"
            nativeControls={false}
          />
          {!videoLoaded && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#FFFFFF" />
              <Text style={styles.loadingText}>Loading...</Text>
            </View>
          )}
          <TouchableOpacity style={styles.skipButton} onPress={handleSkipVideo}>
            <Text style={styles.skipButtonText}>Skip →</Text>
          </TouchableOpacity>
        </>
      )}

      {showFallback && (
        <View style={styles.fallbackContainer}>
          <View style={styles.fallbackContent}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>C</Text>
            </View>
            <Text style={styles.welcomeText}>Welcome to Tilt Room</Text>
            <View style={styles.loadingBar}>
              <View style={styles.loadingBarFill} />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#FFFFFF',
    marginTop: 16,
    fontSize: 14,
  },
  skipButton: {
    position: 'absolute',
    bottom: 32,
    right: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  skipButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  fallbackContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  fallbackContent: {
    alignItems: 'center',
  },
  logoContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#2563EB',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  logoText: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
  },
  welcomeText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '300',
    letterSpacing: 2,
    marginBottom: 32,
  },
  loadingBar: {
    width: 256,
    height: 8,
    backgroundColor: '#374151',
    borderRadius: 4,
    overflow: 'hidden',
  },
  loadingBarFill: {
    height: '100%',
    width: '100%',
    backgroundColor: '#F59E0B',
    borderRadius: 4,
  },
});
