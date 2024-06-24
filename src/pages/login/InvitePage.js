import React, {useState, useEffect} from "react";
import {useParams} from 'react-router-dom';
import {Button, Input, InputPassword} from "components/forms"
import {getRequest, postRequest} from "utils/api";

const InvitePage = () => {
    const {token} = useParams();

    const [email, setEmail] = useState('');
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getRequest('/user/create/', {invite_token: token});
                setEmail(response.email)
            } catch (error) {
                console.log(error.message);
            }
        };

        fetchData();
    }, [token]);


    const handleClick = async () => {
        const t = {
            "invite_token": token,
            "name": name,
            "password": password
        }
        const response = await postRequest('/user/create/', t);
        console.log(response);
    }

    return (
        <>
            <p>{token}</p>
            <Input
                label="Email"
                value={email}
                disabled={true}
            />
            <Input
                label="Name"
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <InputPassword
                label="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
            />
            <Button icon="google" onClick={handleClick}>click</Button>


        </>
    );

}
export default InvitePage;