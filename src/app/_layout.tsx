
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  useRouter,
  useSegments,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { auth } from '../lib/firebase';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();

  const [user, setUser] = useState<typeof auth.currentUser>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady) return;

    const currentScreen = segments[0];
    const isAuthScreen =
      currentScreen === 'login' || currentScreen === 'signup';

    if (!user && !isAuthScreen) {
      router.replace('/login');
    } else if (user && isAuthScreen) {
      router.replace('/');
    }
  }, [user, authReady, segments, router]);

  if (!authReady) {
    return <AnimatedSplashOverlay />;
  }

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      <AnimatedSplashOverlay />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />

        {/* Profile screens */}
        <Stack.Screen name="profile" />
        <Stack.Screen name="personal-information" />

        <Stack.Screen name="explore" />

        {/* Career features */}
        <Stack.Screen name="career-guide" />
        <Stack.Screen name="career-aptitude" />
        <Stack.Screen name="student-dashboard" />

        {/* Study features */}
        <Stack.Screen name="study-planner" />

        {/* Resume features */}
        <Stack.Screen name="resume-builder" />
        <Stack.Screen name="resume-templates" />
        <Stack.Screen name="resume-preview" />

        {/* Learning features */}
        <Stack.Screen name="skill-development" />
        <Stack.Screen name="learning-resources" />

        {/* Job and interview features */}
        <Stack.Screen name="find-jobs" />
        <Stack.Screen name="interview-prep" />
        <Stack.Screen name="my-progress" />
        <Stack.Screen name="job-tracker" />

        {/* Notifications */}
        <Stack.Screen name="notifications" />
      </Stack>
    </ThemeProvider>
  );
}
