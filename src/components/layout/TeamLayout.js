import React from "react";
import {Outlet} from "react-router-dom";

const TeamLayout = () => {
    return (
        <>
            <p>Tabs</p>
            <Outlet/>
        </>
    );
};

export default TeamLayout;