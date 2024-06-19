import React from 'react';
import "./assets/fonts.css";
import {authProvider} from "./utils/auth";
import {
    RouterProvider,
    createBrowserRouter,
    redirect,
} from "react-router-dom";


import LoginPage from "./pages/login";
import MainPage from "./pages/main";

const router = createBrowserRouter([
    {
        id: "root",
        path: "/",
        loader: protectedLoader,
        Component: MainPage
    },
    {
        path: "/login",
        Component: LoginPage
    },
]);
function protectedLoader() {
    if (authProvider.isAuthenticated === false) {
        return redirect("/login");
    }
    return null;
}

function App() {
    return (
        <RouterProvider router={router}/>
    );
}

export default App;
