import {
    GoogleAuthProvider,
    signInWithPopup,
    onAuthStateChanged,
    setPersistence,
    browserLocalPersistence,
    signOut
} from "firebase/auth";
import {auth} from "./firebaseConfig";

interface AuthProvider {
    isAuthenticated: null | boolean;
    username: null | string;
    signInGoogle(): Promise<void>;
    signOut(): Promise<void>;
}

export const authProvider: AuthProvider = {
    isAuthenticated: null,
    username: null,

    async signInGoogle() {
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
        authProvider.isAuthenticated = true;
        authProvider.username = result.user.email;
    },

    async signOut() {
        await signOut(auth);
        authProvider.isAuthenticated = false;
        authProvider.username = null;
    }
};

// Function to initialize auth state
export const initializeAuthState = () => {
    return new Promise((resolve, reject) => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                authProvider.isAuthenticated = true;
                authProvider.username = user.email;
            } else {
                authProvider.isAuthenticated = false;
                authProvider.username = null;
            }
            resolve();
        }, reject);
    });
};
