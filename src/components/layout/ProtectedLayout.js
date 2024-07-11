import React, {useState} from "react";
import NavMenu from "components/navigation/NavMenu";
import {Outlet} from "react-router-dom";
import styled from "styled-components";

const ProtectedLayout = () => {
    return (
        <Container>
            <NavMenu/>
            <Content>
                <Outlet/>
            </Content>
        </Container>
    );
};

export default ProtectedLayout;

const Container = styled.div`
    display: flex;
`;

const Content = styled.div`
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
`;