
import { router } from 'expo-router';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
    doc,
    getDoc,
    serverTimestamp,
    setDoc,
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { auth, db } from '../lib/firebase';

export default function PersonalInformationScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [education, setEducation] = useState('');
  const [college, setCollege] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [careerInterest, setCareerInterest] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async currentUser => {
      setUser(currentUser);

      if (!currentUser) {
        setLoading(false);
        router.replace('/login');
        return;
      }

      try {
        const profileRef = doc(db, 'users', currentUser.uid);
        const profileSnap = await getDoc(profileRef);

        if (profileSnap.exists()) {
          const data = profileSnap.data();

          setName(data.name || currentUser.displayName || '');
          setEmail(data.email || currentUser.email || '');
          setPhone(data.phone || '');
          setEducation(data.education || '');
          setCollege(data.college || '');
          setGraduationYear(data.graduationYear || '');
          setCareerInterest(data.careerInterest || '');
          setCity(data.city || '');
          setState(data.state || '');
        } else {
          setName(currentUser.displayName || '');
          setEmail(currentUser.email || '');
        }
      } catch {
        Alert.alert('Error', 'Could not load your profile.');
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const saveProfile = async () => {
    if (!user) return;

    if (!name.trim()) {
      Alert.alert('Missing name', 'Please enter your full name.');
      return;
    }

    setSaving(true);

    try {
      await setDoc(
        doc(db, 'users', user.uid),
        {
          uid: user.uid,
          name: name.trim(),
          email: user.email || email.trim(),
          phone: phone.trim(),
          education: education.trim(),
          college: college.trim(),
          graduationYear: graduationYear.trim(),
          careerInterest: careerInterest.trim(),
          city: city.trim(),
          state: state.trim(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      Alert.alert('Success', 'Your personal information has been saved.', [
        {
          text: 'OK',
          onPress: () => router.replace('/profile' as never),
        },
      ]);
    } catch {
      Alert.alert('Error', 'Could not save your profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading your information...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 10 : 0}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          showsVerticalScrollIndicator={false}
        >
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.replace('/profile' as never)}
          >
            <Text style={styles.backText}>‹  Back to Profile</Text>
          </TouchableOpacity>

          <Text style={styles.logo}>MY CAREER 🚀</Text>
          <Text style={styles.heading}>Personal Information</Text>
          <Text style={styles.subtitle}>
            Keep your personal and career details up to date.
          </Text>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Personal Details</Text>

            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
              returnKeyType="next"
            />

            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={[styles.input, styles.disabledInput]}
              value={email}
              editable={false}
              keyboardType="email-address"
            />

            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              value={phone}
              onChangeText={setPhone}
              placeholder="Your phone number"
              keyboardType="phone-pad"
              returnKeyType="next"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Education Details</Text>

            <Text style={styles.label}>Education / Degree</Text>
            <TextInput
              style={styles.input}
              value={education}
              onChangeText={setEducation}
              placeholder="e.g. B.Tech, B.Com, MBA"
              returnKeyType="next"
            />

            <Text style={styles.label}>College / University</Text>
            <TextInput
              style={styles.input}
              value={college}
              onChangeText={setCollege}
              placeholder="Enter your college name"
              returnKeyType="next"
            />

            <Text style={styles.label}>Graduation Year</Text>
            <TextInput
              style={styles.input}
              value={graduationYear}
              onChangeText={setGraduationYear}
              placeholder="e.g. 2027"
              keyboardType="numeric"
              maxLength={4}
              returnKeyType="next"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Career Details</Text>

            <Text style={styles.label}>Career Interest</Text>
            <TextInput
              style={styles.input}
              value={careerInterest}
              onChangeText={setCareerInterest}
              placeholder="e.g. Software Development"
              returnKeyType="next"
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Location</Text>

            <Text style={styles.label}>City</Text>
            <TextInput
              style={styles.input}
              value={city}
              onChangeText={setCity}
              placeholder="Enter your city"
              returnKeyType="next"
            />

            <Text style={styles.label}>State</Text>
            <TextInput
              style={styles.input}
              value={state}
              onChangeText={setState}
              placeholder="Enter your state"
              returnKeyType="done"
            />
          </View>

          <TouchableOpacity
            style={[styles.saveButton, saving && styles.savingButton]}
            onPress={saveProfile}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.saveText}>Save Personal Information</Text>
            )}
          </TouchableOpacity>

          <Text style={styles.footer}>
            MY CAREER • Your future, your journey.
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F5F7FB' },
  keyboard: { flex: 1 },
  scroll: { flex: 1 },
  container: { flexGrow: 1, padding: 20, paddingBottom: 50 },
  center: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#F5F7FB',
  },
  loadingText: { marginTop: 12, color: '#64748B' },
  backButton: { alignSelf: 'flex-start', paddingVertical: 8 },
  backText: { color: '#2563EB', fontWeight: 'bold', fontSize: 15 },
  logo: {
    fontSize: 24, fontWeight: 'bold', color: '#2563EB',
    textAlign: 'center', marginTop: 12,
  },
  heading: {
    fontSize: 25, fontWeight: 'bold', color: '#172554',
    textAlign: 'center', marginTop: 12,
  },
  subtitle: {
    fontSize: 13, color: '#64748B', textAlign: 'center',
    marginTop: 8, marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 15, padding: 18,
    marginBottom: 16, borderWidth: 1, borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 18, fontWeight: 'bold', color: '#172554', marginBottom: 12,
  },
  label: {
    fontSize: 14, fontWeight: '600', color: '#334155',
    marginTop: 12, marginBottom: 7,
  },
  input: {
    backgroundColor: '#F8FAFC', borderWidth: 1, borderColor: '#DCE3EE',
    borderRadius: 10, padding: 13, fontSize: 15, color: '#172554',
  },
  disabledInput: { color: '#64748B', backgroundColor: '#EAEFF5' },
  saveButton: {
    backgroundColor: '#2563EB', padding: 17, borderRadius: 12,
    alignItems: 'center', marginTop: 8,
  },
  savingButton: { opacity: 0.7 },
  saveText: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  footer: {
    textAlign: 'center', color: '#94A3B8',
    fontSize: 11, marginTop: 25,
  },
});
