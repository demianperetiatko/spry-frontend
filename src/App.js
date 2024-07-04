import React, {useEffect, useState} from 'react';
import "./assets/fonts.css";
import {authProvider} from "./utils/auth";
import {auth} from "./utils/firebaseConfig";
import {
    RouterProvider,
    createBrowserRouter,
    redirect, Outlet,
} from "react-router-dom";

import LoginPage from "./pages/login";
import MainPage from "./pages/main";
import {onAuthStateChanged} from "firebase/auth";
import NavMenu from "./components/navigation/NavMenu";


const router = [
    {
        id: "root",
        path: "/",
        loader: protectedLoader,
        Component: Layout,
        children: [
            {
                index: true,
                Component: MainPage,
            },
            {

            }
        ]
    },
    {
        path: "/login",
        loader: loginLoader,
        Component: LoginPage,
    },
];

function Layout() {
    return (
        <>
            <NavMenu/>
            <Outlet/>
        </>
    );
}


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
