import React, {useState} from 'react';
import styled from 'styled-components';

import {Button, Input} from "components/forms";
import {postRequest} from "utils/api"
import {authProvider} from "../../utils/auth";
import {useNavigate} from "react-router-dom";

const MainPage = () => {

    const navigate = useNavigate();
    const [value, setValue] = useState('');
    const [tokenLogin, settokenLogin] = useState("");

    const handleChange = (e) => {
        setValue(e.target.value);
    };
    const handleClick = async () => {
        const t = {
            "email": value
        }
        const response = await postRequest('/user/invite/', t);
        settokenLogin(response['token'])

    };
    const handleSignout= async () => {
        try {
            await authProvider.signout();
            navigate(`/login/${tokenLogin}`);
        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <>
            <Input
                label="Email"
                placeholder="Enter email..."
                onChange={handleChange}
            />
            <Button icon="google" onClick={handleClick}>click</Button>
            <p>{tokenLogin}</p>
            <Button onClick={handleSignout}>Sign Out</Button>
        </>
    );
};

export default MainPage;