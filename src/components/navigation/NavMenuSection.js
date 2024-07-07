import React, {useState} from "react";
import styled from "styled-components";
import {Icon} from "components/forms";
import {
    useNavigate
} from "react-router-dom";

const NavMenuSection = ({icon, label, expanded, style, linkTo}) => {
    const [isHovered, setIsHovered] = useState(false);
    const navigate = useNavigate();

    return (
        <SidebarItem
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => {
                navigate(linkTo)
            }}
            style={style}
        >
            <Icon type={icon} isHovered={isHovered}/>
            <SidebarText expanded={expanded}>{label}</SidebarText>
        </SidebarItem>
    )
};

export default NavMenuSection;

const SidebarItem = styled.div`
    display: flex;
    align-items: center;
    padding: 10px;
    margin: 10px;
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