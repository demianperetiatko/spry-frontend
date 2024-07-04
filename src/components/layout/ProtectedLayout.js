import NavMenu from "components/navigation/NavMenu";
import {Outlet} from "react-router-dom";
import React from "react";

function ProtectedLayout() {
    return (
        <>
            <NavMenu/>
            <Outlet/>
        </>
    );
}

export default ProtectedLayout;