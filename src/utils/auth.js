import {
    GoogleAuthProvider,
    signInWithPopup,
    setPersistence,
    browserLocalPersistence,
    signOut
} from "firebase/auth";
import {auth} from "./firebaseConfig";


export async function signInWithGoogle() {
    const googleProvider = new GoogleAuthProvider();
    googleProvider.addScope('https://www.googleapis.com/auth/calendar');
    googleProvider.addScope('https://www.googleapis.com/auth/userinfo.email');
    googleProvider.addScope('https://www.googleapis.com/auth/userinfo.profile');
    googleProvider.addScope('openid');

    googleProvider.setCustomParameters({
        prompt: 'select_account consent',
    });

    await setPersistence(auth, browserLocalPersistence);
    const result = await signInWithPopup(auth, googleProvider);
    return result;
}

export async function signOutUser() {
    await signOut(auth);
}
