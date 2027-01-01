
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
    browserLocalPersistence,
    getAuth,
    setPersistence,
} from 'firebase/auth';

import { getFirestore } from 'firebase/firestore';
import { getFunctions } from 'firebase/functions';
import { getStorage } from 'firebase/storage';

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

const auth = getAuth(app);
const authPersistenceReady = setPersistence(auth, browserLocalPersistence);

const db = getFirestore(app);
const functions = getFunctions(app);
const storage = getStorage(app);

export { app, auth, authPersistenceReady, db, functions, storage };

