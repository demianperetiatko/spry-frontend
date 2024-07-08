import React, {useState} from "react";
import NavMenu from "components/navigation/NavMenu";
import { Outlet } from "react-router-dom";
import styled from "styled-components";

const ProtectedLayout = () => {
    const [sidebarWidth, setSidebarWidth] = useState(54);

    return (
        <Container>
            <NavMenu setSidebarWidth={setSidebarWidth} />
            <Content sidebarWidth={sidebarWidth}>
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
    margin-left: ${props => props.sidebarWidth}px;
    padding: 16px;
    flex: 1;
`;