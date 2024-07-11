import React, {useEffect, useState} from 'react';
import "assets/fonts.css";
import {authProvider} from "utils/auth";
import {auth} from "utils/firebaseConfig";
import {
    RouterProvider,
    createBrowserRouter,
    redirect
} from "react-router-dom";

import LoginPage from "pages/login";
import MainPage from "pages/main";
import InvitePage from "pages/invite";
import {onAuthStateChanged} from "firebase/auth";

import ProtectedLayout from "components/layout/ProtectedLayout"
import Agenda from "pages/Agenda";
import FeedbackLoop from "pages/FeedbackLoop";
import PersonalView from "pages/PersonalView";
import Settings from "pages/Settings";
import TeamView from "pages/TeamView";
import NotFound from "pages/NotFound";

import { ThemeProvider } from 'styled-components';
import { theme } from 'styles/theme';



const router = [
    {
        id: "root",
        path: "/",
        loader: protectedLoader,
        Component: ProtectedLayout,
        errorElement: <NotFound/>,
        children: [
            {
                index: true,
                Component: MainPage,
            },
            {
                path: "invite",
                Component: InvitePage,
            },
            {
                path: "/agenda",
                Component: Agenda,
            },
            {
                path: "/feedback_loop",
                Component: FeedbackLoop,
            },
            {
                path: "/personal_view",
                Component: PersonalView,
            },
            {
                path: "/settings",
                Component: Settings,
            },
            {
                path: "/team_view",
                Component: TeamView,
            },
        ]
    },
    {
        path: "/login",
        loader: loginLoader,
        Component: LoginPage,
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
          <ThemeProvider theme={theme}>
            <RouterProvider router={createBrowserRouter(router)} fallbackElement={<p>Initial Load...</p>}/>
          </ThemeProvider>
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
