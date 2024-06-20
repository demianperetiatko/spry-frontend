import React from 'react';
import "./assets/fonts.css";
import {authProvider} from "./utils/auth";
import {AuthContext} from "./contexts/AuthContext";
import {
    RouterProvider,
    createBrowserRouter,
    redirect,
} from "react-router-dom";
import {Protected} from "./components/Protected";

import LoginPage from "./pages/login";
import MainPage from "./pages/main";

const router = createBrowserRouter([
    {
        id: "root",
        path: "/",
        element:<Protected><MainPage/></Protected>
    },
    {
        path: "/login",
        element: <LoginPage/>
    },
]);


function App() {
    return (
        <AuthContext>
            <RouterProvider router={router}/>
        </AuthContext>
    );
}

export default App;
