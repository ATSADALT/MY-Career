import AsyncStorage from '@react-native-async-storage/async-storage';
import { auth, db } from './firebase';
import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';

/**
 * Per-account storage for student data.
 * Values are stored under users/{uid}/appData/{encodedKey}.
 * The local AsyncStorage values are deliberately not auto-migrated because
 * older app versions used device-wide keys that may belong to another account.
 */
const getUserDataRef = (key: string) => {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) {
    throw new Error('Please log in with your verified email to access saved data.');
  }
  const safeKey = encodeURIComponent(key).replace(/%/g, '_');
  return doc(db, 'users', user.uid, 'appData', safeKey);
};

const UserStorage = {
  async getItem(key: string): Promise<string | null> {
    const snapshot = await getDoc(getUserDataRef(key));
    if (!snapshot.exists()) return null;
    const value = snapshot.data().value;
    return typeof value === 'string' ? value : null;
  },

  async setItem(key: string, value: string): Promise<void> {
    await setDoc(getUserDataRef(key), {
      value,
      updatedAt: serverTimestamp(),
    });
  },

  async removeItem(key: string): Promise<void> {
    await deleteDoc(getUserDataRef(key));
  },
};

export default UserStorage;
