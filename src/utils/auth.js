import {browserLocalPersistence, GoogleAuthProvider, setPersistence, signInWithPopup, signOut} from "firebase/auth";
import {auth} from "./firebaseConfig";

interface AuthProvider
{
    accessToken: null | String;
    signin(): Promise < void >;
    signout(): Promise < void >;
    init(): Promise < void >;
}

export const authProvider: AuthProvider = {
    accessToken: null,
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
        authProvider.accessToken = result.accessToken;
    },
    async signout() {
        await signOut(auth);
        authProvider.accessToken = null;
    },
    init(user) {
        if (user) {
            authProvider.accessToken = user.accessToken;
        }
        else {
             authProvider.accessToken = null;
        }
    }
};