import React from "react";
import {useParams} from 'react-router-dom';

const InvitePage = () => {
    const {token} = useParams();

    return (
        <p>{token}</p>
    );

}
export default InvitePage;