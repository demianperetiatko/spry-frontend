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
        loader: loginLoader,
        Component: LoginPage
    },
    {
        path: "/logout",
        loader: logoutPage,
        Component: () => <div>Logging out...</div>
    }
]);

async function logoutPage() {
    await authProvider.signOut();
    return redirect("/login");
}

async function loginLoader() {
  if (authProvider.isAuthenticated) {
    return redirect("/");
  }
  return null;
}

function protectedLoader() {
    if (!authProvider.isAuthenticated) {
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
