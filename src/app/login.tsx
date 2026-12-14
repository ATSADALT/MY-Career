import { router } from 'expo-router';
import {
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { auth } from '../lib/firebase';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const normalizedEmail = email.trim().toLowerCase();

  const handleLogin = async () => {
    if (!normalizedEmail || !password) {
      Alert.alert('Missing details', 'Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const credential = await signInWithEmailAndPassword(auth, normalizedEmail, password);

      if (!credential.user.emailVerified) {
        try {
          await sendEmailVerification(credential.user);
        } catch {
          // The existing verification email may still be valid.
        }
        await signOut(auth);
        Alert.alert(
          'Verify your email first',
          'Your account is not verified yet. We have requested a new verification email. Open the link in your inbox, then return here and log in again.'
        );
        return;
      }

      router.replace('/');
    } catch (error: unknown) {
      const errorCode =
        typeof error === 'object' && error !== null && 'code' in error
          ? String(error.code)
          : '';
      let message = 'Unable to log in. Please try again.';
      if (['auth/invalid-credential', 'auth/user-not-found', 'auth/wrong-password'].includes(errorCode)) {
        message = 'Incorrect email or password.';
      } else if (errorCode === 'auth/invalid-email') {
        message = 'Please enter a valid email address.';
      } else if (errorCode === 'auth/too-many-requests') {
        message = 'Too many attempts. Please try again later.';
      } else if (errorCode === 'auth/user-disabled') {
        message = 'This account has been disabled. Please contact support.';
      }
      Alert.alert('Login failed', message);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!normalizedEmail) {
      Alert.alert('Enter email', 'Please enter your email address first.');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, normalizedEmail);
      Alert.alert('Email sent', 'If an account exists for this address, a password reset email will arrive shortly.');
    } catch {
      Alert.alert('Unable to send email', 'Please check the email address and try again later.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.logo}>My Career</Text>
      <Text style={styles.heading}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Login to continue building your future.</Text>

      <Text style={styles.label}>Email Address</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
      />

      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          style={styles.passwordInput}
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPassword}
          autoCapitalize="none"
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} accessibilityRole="button">
          <Text style={styles.showText}>{showPassword ? 'Hide' : 'Show'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.forgotContainer} onPress={handleForgotPassword}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, loading && styles.buttonDisabled]} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>Login</Text>}
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push('/signup')}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F5F7FB', padding: 25, justifyContent: 'center' },
  logo: { fontSize: 30, fontWeight: 'bold', color: '#2563EB', textAlign: 'center', marginBottom: 25 },
  heading: { fontSize: 27, fontWeight: 'bold', color: '#172554', textAlign: 'center' },
  subtitle: { fontSize: 15, color: '#64748B', textAlign: 'center', marginTop: 8, marginBottom: 30 },
  label: { fontSize: 14, fontWeight: '600', color: '#334155', marginBottom: 7, marginTop: 12 },
  input: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE3EE', borderRadius: 12, padding: 15, fontSize: 15, color: '#172554' },
  passwordContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DCE3EE', borderRadius: 12, paddingHorizontal: 15 },
  passwordInput: { flex: 1, paddingVertical: 15, fontSize: 15, color: '#172554' },
  showText: { color: '#2563EB', fontWeight: 'bold', padding: 5 },
  forgotContainer: { alignItems: 'flex-end', marginTop: 15 },
  forgotText: { color: '#2563EB', fontWeight: '600' },
  button: { backgroundColor: '#2563EB', padding: 17, borderRadius: 12, alignItems: 'center', marginTop: 28 },
  buttonDisabled: { opacity: 0.65 },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 25, marginBottom: 20 },
  footerText: { color: '#64748B' },
  link: { color: '#2563EB', fontWeight: 'bold' },
});