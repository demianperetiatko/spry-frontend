import React from "react";
import NavMenu from "components/navigation/NavMenu";
import { Outlet } from "react-router-dom";
import styled from "styled-components";

const ProtectedLayout = () => {
    return (
        <Container>
            <NavMenu />
            <Content>
                <Outlet />
            </Content>
        </Container>
    );
};

export default ProtectedLayout;

const Container = styled.div`
    display: flex;
`;

const Content = styled.div`
    margin-left: 224px;
    padding: 16px;
    flex: 1;
`;