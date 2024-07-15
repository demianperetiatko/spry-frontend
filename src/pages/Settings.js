import {Button, Input} from "components/forms";
import React from "react";
import {authProvider} from "../utils/auth";
import {useNavigate} from "react-router-dom";

const Settings = () => {
    const navigate = useNavigate();
    const handleSignout = async () => {
        try {
            await authProvider.signout();
            navigate(`/login`);
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <>
            <p>Settings</p>
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "20px",
                marginLeft: "20px"
            }}>
                <Button icon="google-color" onClick={handleSignout} text="Sign Out"/>
                <Button icon="google-color" onClick={handleSignout} text="Sign Out" size='small'/>
            </div>

        </>
    );
}

export default Settings;