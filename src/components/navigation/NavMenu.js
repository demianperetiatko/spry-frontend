import React, { useState } from "react";
import styled from "styled-components";
import NavMenuSection from "./NavMenuSection";
import Icon from "../forms/Icon/Icon";

const NavMenu = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHovered, setIsHovered] = useState(false);

    const toggleSidebar = () => {
        setIsExpanded(!isExpanded);
    }

    const menuItems = [
        { icon: <Icon type="two_persons" />, hoveredIcon: <Icon type="two_persons_black" />, label: 'Team view' },
        { icon: <Icon type="one_person" />, hoveredIcon: <Icon type="person_black" />, label: 'Personal view' },
        { icon: <Icon type="agenda" />, hoveredIcon: <Icon type="black_agenda" />, label: 'Agenda' },
        { icon: <Icon type="smile" />, hoveredIcon: <Icon type="black_smile" />, label: 'Feedback loop' }
    ];

    return (
        <SidebarContainer>
            <SidebarWrapper expanded={isExpanded}>
                <SidebarHeader>
                    <LogoImage
                        onClick={toggleSidebar}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                    >
                        <Icon size={36} type={isHovered && !isExpanded ? "grey_right_arrow" : "spry_logo"} />
                    </LogoImage>
                    <SidebarHeaderIcon onClick={toggleSidebar}>
                        {isExpanded && <Icon size={24} type="grey_left_arrow" />}
                    </SidebarHeaderIcon>
                </SidebarHeader>
                <SidebarMenu>
                    {menuItems.map((item, index) => (
                        <React.Fragment key={index}>
                            <NavMenuSection
                                icon={item.icon}
                                hoveredIcon={item.hoveredIcon}
                                label={item.label}
                                expanded={isExpanded}
                            />
                            {index === 1 && <Separator />}
                        </React.Fragment>
                    ))}
                </SidebarMenu>
                <SidebarFooter>
                    <NavMenuSection
                        key={11}
                        icon={<Icon type="settings" />}
                        label="Settings"
                        expanded={isExpanded}
                        style={{ width: "100%", marginBottom: "16px" }}
                    />
                </SidebarFooter>
            </SidebarWrapper>
        </SidebarContainer>
    );
};

export default NavMenu;

const SidebarContainer = styled.div`
    position: fixed;
    height: 100%;
    z-index: 100;
`;

const SidebarWrapper = styled.div`
    width: ${(props) => (props.expanded ? '224px' : '54px')};
    height: 100vh;
    background-color: #F8F8F9;
    display: flex;
    flex-direction: column;
`;

const SidebarHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1rem;
    padding-left: 0.5rem;
    margin-bottom: 26px;
`;

const SidebarHeaderIcon = styled.div`
    cursor: pointer;
    padding-right: 1rem;
`;

const SidebarMenu = styled.div`
    flex: 1;
`;

const LogoImage = styled.div`
    cursor: pointer;
`;

const SidebarFooter = styled.div`
    display: flex;
    flex-direction: row;
`;

const Separator = styled.div`
    border-bottom: 1px solid #E3E3E5;
    display: flex;
    align-items: center;
    width: 85%;
    margin-left: 7.5%;
`;
