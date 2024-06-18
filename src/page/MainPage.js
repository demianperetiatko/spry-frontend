import React from "react";
import {useNavigate} from "react-router-dom";
import { getAuth, signOut } from "firebase/auth";

function MainPage() {
    const navigate = useNavigate();
    const auth = getAuth();
    const handleLogout = () => {
        signOut(auth);
        navigate('/');
    };
    return (
        <div>
            <h2>Main Page</h2>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default MainPage;