import * as SplashScreen from 'expo-splash-screen';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type AnimatedSplashOverlayProps = {
  isAppReady: boolean;
};

export function AnimatedSplashOverlay({
  isAppReady,
}: AnimatedSplashOverlayProps) {
  const [visible, setVisible] = useState(true);
  const capMotion = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.72)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const overlayOpacity = useRef(new Animated.Value(1)).current;

  // Keep the graduation cap gently floating while the app prepares.
  useEffect(() => {
    const floating = Animated.loop(
      Animated.sequence([
        Animated.timing(capMotion, {
          toValue: 1,
          duration: 520,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
        Animated.timing(capMotion, {
          toValue: 0,
          duration: 520,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: false,
        }),
      ])
    );

    floating.start();
    return () => floating.stop();
  }, [capMotion]);

  // Reveal the brand, then fade the intro away once authentication is ready.
  useEffect(() => {
    if (!isAppReady) return;

    SplashScreen.hideAsync().catch(() => undefined);

    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        damping: 11,
        stiffness: 125,
        mass: 0.8,
        useNativeDriver: false,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }),
    ]).start();

    const hideTimer = setTimeout(() => {
      Animated.timing(overlayOpacity, {
        toValue: 0,
        duration: 480,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: false,
      }).start(({ finished }) => {
        if (finished) setVisible(false);
      });
    }, 1850);

    return () => clearTimeout(hideTimer);
  }, [isAppReady, logoOpacity, logoScale, overlayOpacity]);

  if (!visible) return null;

  const capTranslateY = capMotion.interpolate({
    inputRange: [0, 1],
    outputRange: [5, -9],
  });
  const capRotate = capMotion.interpolate({
    inputRange: [0, 1],
    outputRange: ['-10deg', '10deg'],
  });

  return (
    <Animated.View
      pointerEvents="auto"
      accessibilityRole="progressbar"
      accessibilityLabel="Loading My Career"
      style={[styles.splashOverlay, { opacity: overlayOpacity }]}
    >
      <View style={styles.brand}>
        <Animated.View
          style={[
            styles.capWrap,
            {
              opacity: logoOpacity,
              transform: [
                { translateY: capTranslateY },
                { rotate: capRotate },
                { scale: logoScale },
              ],
            },
          ]}
        >
          <Text style={styles.cap} accessibilityLabel="Graduation hat">
            🎓
          </Text>
        </Animated.View>

        <Animated.Text style={[styles.title, { opacity: logoOpacity }]}>
          MY CAREER
        </Animated.Text>
        <Animated.Text style={[styles.tagline, { opacity: logoOpacity }]}>
          YOUR FUTURE STARTS HERE
        </Animated.Text>
        <Animated.Text style={[styles.credit, { opacity: logoOpacity }]}>
          BUILT BY ATSADALT360
        </Animated.Text>
        <View style={styles.loadingTrack}>
          <View style={styles.loadingBar} />
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#061747',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    elevation: 1000,
  },
  brand: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  capWrap: {
    width: 116,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cap: {
    fontSize: 86,
    lineHeight: 104,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
    letterSpacing: 3,
  },
  tagline: {
    color: '#C7D2FE',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2.4,
    marginTop: 10,
  },
  credit: {
    color: '#94A3C8',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 22,
  },
  loadingTrack: {
    width: 112,
    height: 3,
    borderRadius: 3,
    backgroundColor: '#263B70',
    overflow: 'hidden',
    marginTop: 20,
  },
  loadingBar: {
    width: '62%',
    height: '100%',
    borderRadius: 3,
    backgroundColor: '#A5B4FC',
  },
});
