import React, { useState } from "react";
import styled from "styled-components";
import NavMenuSection from "components/navigation/NavMenuSection";
import Icon from "components/forms/Icon/Icon";

const NavMenu = () => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHoveredLogo, setIsHoveredLogo] = useState(false);
    const [hoveredItemIndex, setHoveredItemIndex] = useState(false);


    const toggleSidebar = () => {
        setIsExpanded(!isExpanded);
    }

    const menuItems = [
        { icon: "two_persons", label: "Team view", linkTo: "/team_view" },
        { icon: "one_person", label: "Personal view", linkTo: "/personal_view" },
        { icon: "agenda", label: "Agenda", linkTo: "/agenda" },
        { icon: "smile", label: "Feedback loop", linkTo: "/feedback_loop" },
    ];

    return (
        <SidebarContainer>
            <SidebarWrapper expanded={isExpanded}>
                <SidebarHeader>
                    <LogoImage
                        onClick={toggleSidebar}
                        onMouseEnter={() => setIsHoveredLogo(true)}
                        onMouseLeave={() => setIsHoveredLogo(false)}
                    >
                        <Icon size={36} type={isHoveredLogo && !isExpanded ? "grey_right_arrow" : "spry_logo"} />
                    </LogoImage>
                    <SidebarHeaderIcon onClick={toggleSidebar}>
                        {isExpanded && <Icon size={24} type="grey_left_arrow" />}
                    </SidebarHeaderIcon>
                </SidebarHeader>
                <SidebarMenu>
                    {menuItems.map((item, index) => (
                        <React.Fragment key={index}>
                            <NavMenuSection
                                onMouseEnter={() => setHoveredItemIndex(index)}
                                onMouseLeave={() => setHoveredItemIndex(null)}
                                icon={<Icon type={hoveredItemIndex === index ? `${item.icon}_black` : item.icon} />}
                                linkTo={item.linkTo}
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
                        linkTo="/settings"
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
