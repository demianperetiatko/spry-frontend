import React, {useEffect, useState} from 'react';
import {authProvider} from "utils/auth";
import {auth} from "utils/firebaseConfig";
import {
    RouterProvider,
    createBrowserRouter,
    redirect,
    Navigate,
} from "react-router-dom";

import LoginPage from "pages/login";
import {onAuthStateChanged} from "firebase/auth";

import ProtectedLayout from "components/layout/ProtectedLayout"
import TeamLayout from "components/layout/TeamLayout";

import OverviewPage from "pages/team_view/overview"
import Insights from "pages/team_view/Insights";

import AgendaPage from "pages/agenda";
import AddEditTemplatePopUp from "pages/agenda/add_edit/AddEditTemplatePopUp";
import DeleteTemplatePopUp from "pages/agenda/delete/DeleteTemplatePopUp";
import FeedbackLoop from "pages/FeedbackLoop";
import PersonalView from "pages/PersonalView";
import Settings from "pages/Settings";
import NotFound from "pages/NotFound";


import {ThemeProvider} from 'styled-components';
import {theme} from 'styles/theme';
import InviteMembers from "./pages/InviteMembers";
import SignUpExtension from "./pages/SignUpExtension";


const router = [
    {
        path: "/",
        loader: protectedLoader,
        element: <ProtectedLayout />,
        errorElement: <NotFound />,
        children: [
            {
                index: true,
                element: <Navigate to="team_view" replace />,
            }, {
                path: "team_view",
                element: <TeamLayout />,
                children: [
                    {
                        index: true,
                        element: <Navigate to="overview" replace />,
                    }, {
                        path: "overview",
                        element: <OverviewPage />,
                    }, {
                        path: "insights",
                        element: <Insights />,
                    }
                ]
            }, {
                path: "agenda",
                element: <AgendaPage/>,
                children: [
                    {
                        path: "add",
                        element: <AddEditTemplatePopUp />,
                    },{
                        path: ":agenda_template_id/edit",
                        element: <AddEditTemplatePopUp />,
                    },{
                        path: ":agenda_template_id/delete",
                        element: <DeleteTemplatePopUp />,
                    }
                ]
            }, {
                path: "feedback_loop",
                element: <FeedbackLoop />,
            }, {
                path: "personal_view",
                element: <PersonalView />,
            }, {
                path: "settings",
                children: [
                    {
                        index: true,
                        element: <Navigate to="members" replace />,
                    }, {
                        path: "members",
                        element: <Settings />,
                    },{
                        path: "teams",
                        element: <h3>Teams</h3>,
                    },{
                        path: "departments",
                        element: <h3>Departments</h3>,
                    },{
                        path: "wages",
                        element: <h3>Wages</h3>,
                    }
                ]
            },
        ]
    },
    {
        path: "/invite_members",
        element: <InviteMembers />,
    },
    {
        path: "/signup",
        loader: loginLoader,
        element: React.createElement(LoginPage, { isLogin: false }),
    },
    {
        path: "/login",
        loader: loginLoader,
        element: React.createElement(LoginPage, { isLogin: false }),
    },
    {
        path: "/signup_extension",
        element: <SignUpExtension />,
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
        return redirect("/signup");
    }
    return null;
}

export default App;
