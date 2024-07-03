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
import TwoPersons from "./images/two_people.svg"
import TwoPersonsBlack from "./images/two_people_black.svg"
import PersonInBox from "./images/one_person.svg"
import PersonBlack from "./images/person_black.svg"
import Agenda from "./images/agenda.svg"
import BlackAgenda from "./images/black_agenda.svg"
import Smile from "./images/smile.svg"
import BlackSmile from "./images/black_smile.svg"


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

const menuItems = [
    { icon: TwoPersons, hoveredIcon: TwoPersonsBlack, label: 'Team view' },
    { icon: PersonInBox, hoveredIcon: PersonBlack, label: 'Personal view' },
    { icon: Agenda, hoveredIcon: BlackAgenda, label: 'Agenda' },
    { icon: Smile, hoveredIcon: BlackSmile, label: 'Feedback loop' }
];

function Layout() {
    return (
        <>
            <NavMenu menuItems={menuItems}/>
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
