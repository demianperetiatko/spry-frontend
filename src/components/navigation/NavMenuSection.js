import React from "react";
import styled from "styled-components";
import {
    useNavigate
} from "react-router-dom";

const NavMenuSection = ({ onMouseEnter, onMouseLeave, icon, label, expanded, style, linkTo }) => {
    const navigate = useNavigate();

    return (
    <SidebarItem onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}
        onClick={() => {navigate(linkTo)}}
        style={style}
    >
        {icon}
        <SidebarText expanded={expanded}>{label}</SidebarText>
    </SidebarItem>
    )
};

export default NavMenuSection;

const SidebarItem = styled.div`
    display: flex;
    align-items: center;
    padding: 1rem;
    cursor: pointer;
    position: relative;

    &:hover {
        background-color: #EBEBED;
        border-radius: 10px;
    }
`;

const SidebarText = styled.span`
    font-family: "Roboto", sans-serif;
    color: #474747;
    font-weight: 500;
    font-size: 14px;
    line-height: 16px;
    margin-left: 1rem;
    display: ${(props) => (props.expanded ? 'inline' : 'none')};
`;