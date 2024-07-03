import React, {useState} from "react";
import styled from "styled-components";

const NavMenuSection = ({ icon, hoveredIcon, label, expanded, style }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
    <SidebarItem
        style={style}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
        <img src={isHovered && hoveredIcon ? hoveredIcon : icon} alt="icon" />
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