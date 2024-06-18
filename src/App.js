import React from 'react';
import {BrowserRouter as Router, Route, Routes, Navigate} from "react-router-dom";

import LoginPage from "./page/LoginPage";
import MainPage from "./page/MainPage";

import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <Routes>
                <Route element={<ProtectedRoute/>}>
                    <Route path="/" element={<MainPage/>}/>
                </Route>
                <Route path="/login" element={<LoginPage/>}/>
                <Route path="*" element={<Navigate to="/login"/>} />
            </Routes>
        </Router>
    );
}

export default App;
