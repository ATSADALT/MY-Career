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

  // Firebase authentication listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // Keep unverified users signed in temporarily during signup
      // so their initial Firestore profile can be created.
      // Login explicitly signs out unverified users.
      setUser(
        currentUser && currentUser.emailVerified
          ? currentUser
          : null
      );

      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Authentication and navigation protection
  useEffect(() => {
    if (!authReady) return;
    const currentScreen = segments[0];

    // Screens accessible without logging in
    const isAuthScreen =
      currentScreen === 'login' ||
      currentScreen === 'signup' ||
      currentScreen === 'forgot-password';

    // Logged-out users can access only authentication screens
    if (!user && !isAuthScreen) {
      router.replace('/login');
    }

    // Logged-in users should not return to authentication screens
    else if (user && isAuthScreen) {
      router.replace('/');
    }
  }, [user, authReady, segments, router]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      {authReady ? (
        <Stack
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            animationDuration: 350,
          }}
        >
          {/* Main screens */}
          <Stack.Screen name="index" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="personal-information" />
          <Stack.Screen name="explore" />

          {/* Authentication screens */}
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />
          <Stack.Screen name="forgot-password" />

          {/* Career features */}
          <Stack.Screen name="career-guide" />
          <Stack.Screen name="career-aptitude" />
          <Stack.Screen name="career-opportunities" />
          <Stack.Screen name="student-dashboard" />
          <Stack.Screen name="study-planner" />
          <Stack.Screen name="resume-builder" />
          <Stack.Screen name="resume-templates" />
          <Stack.Screen name="resume-preview" />

          {/* Learning and development */}
          <Stack.Screen name="skill-development" />
          <Stack.Screen name="skill-assessments" />
          <Stack.Screen name="coding-lab" />
          <Stack.Screen name="learning-resources" />
          <Stack.Screen name="exam-preparation" />\n          <Stack.Screen name="technical-branches" />\n          <Stack.Screen name="technical-subject" />
          <Stack.Screen name="interview-prep" />
          <Stack.Screen name="my-progress" />

          {/* Job features */}
          <Stack.Screen name="find-jobs" />
          <Stack.Screen name="job-tracker" />
          <Stack.Screen name="notifications" />
        </Stack>
      ) : null}

      <AnimatedSplashOverlay isAppReady={authReady} />
    </ThemeProvider>
  );
}
