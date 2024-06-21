import {browserLocalPersistence, GoogleAuthProvider, setPersistence, signInWithPopup, signOut} from "firebase/auth";
import {auth} from "./firebaseConfig";

interface AuthProvider
{
    isAuthenticated: boolean;
    signin(): Promise < void >;
    signout(): Promise < void >;
    init(): Promise < void >;
}

export const authProvider: AuthProvider = {
    isAuthenticated: false,
    async signin() {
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
        console.log(result)
        authProvider.isAuthenticated = true;
    },
    async signout() {
        await signOut(auth);
        authProvider.isAuthenticated = false;
    },
    init(user) {
        if (user) {
            authProvider.isAuthenticated = true;
        }
        else {
             authProvider.isAuthenticated = false;
        }
    }
};