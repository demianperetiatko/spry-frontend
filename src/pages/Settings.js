import {Button} from "components/forms";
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
    const handle =  () =>{
        console.log(1123)
    }
    const types = ["primary", "secondary", "tertiary", "black"]

    return (
        <>
            <p>Settings</p>
            <div style={{
                display: "flex",
                flexDirection: "row",
                gap: "20px",
                margin: "20px"
            }}>
                <Button icon="google-color" onClick={handleSignout} text="Sign Out"/>
            </div>
            {
                types.map(type => (
                    <div style={{
                        display: "flex",
                        flexDirection: "row",
                        gap: "20px",
                        margin: "20px"
                    }}>
                        <Button icon="search-line" onClick={handle} text="Button" type={type}/>
                        <Button icon="search-line" onClick={handle} text="Button" type={type} disabled={true}/>
                        <Button icon="search-line" onClick={handle} text="" type={type}/>
                        <Button icon="search-line" onClick={handle} text="Button" type={type} size='small'/>
                        <Button icon="search-line" onClick={handle} text="Button" type={type} size='small' disabled={true}/>
                        <Button icon="search-line" onClick={handle} text="" type={type} size='small'/>
                    </div>
                ))
            }


        </>
    );
}

export default Settings;