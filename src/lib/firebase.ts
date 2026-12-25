
import AsyncStorage from "@react-native-async-storage/async-storage";
import { getApp, getApps, initializeApp } from "firebase/app";
import {
    getAuth,
    initializeAuth,
    type Auth,
} from "firebase/auth";

// @ts-expect-error React Native persistence export may be missing from Firebase typings.
import { getReactNativePersistence } from "firebase/auth";

import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAjEeG_S_7jw2R8SoPKJ81uZ_A1WKjSq2Y",
  authDomain: "my-career-ec36b.firebaseapp.com",
  projectId: "my-career-ec36b",
  storageBucket: "my-career-ec36b.firebasestorage.app",
  messagingSenderId: "566586399127",
  appId: "1:566586399127:web:2a184be5e4443ef13c4cd2",
};

const app = getApps().length > 0
  ? getApp()
  : initializeApp(firebaseConfig);

let auth: Auth;

try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
  });
} catch {
  auth = getAuth(app);
}

const db = getFirestore(app);
const functions = getFunctions(app);
const storage = getStorage(app);

export { app, auth, db, functions, storage };

