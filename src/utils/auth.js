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
        localStorage.setItem('authUser', JSON.stringify({ isAuthenticated: true, username: result.user.email }));
    },

    async signOut() {
        await signOut(auth);
        this.isAuthenticated = false;
        this.username = null;
        localStorage.removeItem('authUser');
    },

    init() {
        const authData = localStorage.getItem('authUser');
        if (authData) {
            const { isAuthenticated, username } = JSON.parse(authData);
            this.isAuthenticated = isAuthenticated;
            this.username = username;
        }
        else{
            this.isAuthenticated = false;
            this.username = null;

        }
    }
};

authProvider.init();