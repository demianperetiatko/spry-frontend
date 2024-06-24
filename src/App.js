import React, {useEffect, useState} from 'react';
import "assets/fonts.css";
import {authProvider} from "utils/auth";
import {auth} from "utils/firebaseConfig";
import {
    RouterProvider,
    createBrowserRouter,
    redirect,
} from "react-router-dom";

import {LoginLayout, LoginPage, InvitePage} from "pages/login";

import MainPage from "pages/main";
import {onAuthStateChanged} from "firebase/auth";


const router = [
    {
        id: "root",
        path: "/",
        children: [
            {
                index: true,
                loader: protectedLoader,
                Component: MainPage,
            },
        ]
    },
    {
        path: "/login",
        loader: loginLoader,
        Component: LoginLayout,
        children: [
            {
                index: true,
                Component: LoginPage,
            },
            {
                path: ":token",
                Component: InvitePage,
            }
        ],
    },
];


function App() {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            authProvider.init(user);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    if (loading) {
        return <p>Loading...</p>;
    }
    return (
        <RouterProvider router={createBrowserRouter(router)} fallbackElement={<p>Initial Load...</p>}/>
    );
}


async function loginLoader() {
    if (authProvider.accessToken) {
        return redirect("/");
    }
    return null;
}

async function protectedLoader() {
    if (!authProvider.accessToken) {
        return redirect("/login");
    }
    return null;
}

export default App;
