import React, {useState} from "react";
import styled from "styled-components";
import {Icon} from "components/forms";
import {useNavigate, useLocation} from "react-router-dom";

const NavMenuSection = ({icon, label, expanded, linkTo}) => {
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = location.pathname === linkTo;

    return (
        <SidebarItem
            isActive={isActive}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => {
                navigate(linkTo)
            }}
        >
            <Icon type={icon} isHovered={isHovered} size={18}/>
            {expanded && <SidebarText>{label}</SidebarText>}
        </SidebarItem>
    );
};

export default NavMenuSection;

const SidebarItem = styled.div`
    display: flex;
    align-items: center;
    cursor: pointer;
    height: 38px;
    border-radius: 10px;
    padding: 0 10px;
    margin-bottom: 4px;
    background-color: ${({ isActive }) => (isActive ? '#E3E3E5' : 'transparent')};
    color: ${({ isActive }) => (isActive ? '#1A1A1A' : '#474747')};
    &:hover {
        background-color: ${({ isActive }) => (isActive ? '#E3E3E5' : '#EBEBED')};
    }
`;

const SidebarText = styled.span`
    font-family: "Roboto", sans-serif;
    font-weight: 500;
    font-size: 14px;
    line-height: 16px;
    margin-left: 8px;
`;
