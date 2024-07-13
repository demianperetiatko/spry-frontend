import React, {useEffect, useState} from "react";
import styled from "styled-components";
import NavMenuSection from "components/navigation/NavMenuSection";
import {Icon, Button} from "components/forms";

const NavMenu = () => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [isHoveredSideBar, setIsHoveredSideBar] = useState(false);

    const toggleSideBar = () => {
        setIsExpanded(!isExpanded);
        setIsHoveredSideBar(false);
    }

    const menuItems = [
        [
            {icon: "group-3-line", label: "Team view", linkTo: "/team_view"},
            {icon: "account-circle-line", label: "Personal view", linkTo: "/personal_view"},
        ], [
            {icon: "file-list-2-line", label: "Agenda", linkTo: "/agenda"},
            {icon: "emotion-happy-line", label: "Feedback loop", linkTo: "/feedback_loop"},
        ]
    ];

    return (
        <SidebarContainer
            isExpanded={isExpanded}
            onMouseEnter={() => setIsHoveredSideBar(true)}
            onMouseLeave={() => setIsHoveredSideBar(false)}
        >
            <SidebarHeader>
                {(isExpanded || !isHoveredSideBar) && <Icon size={32} type="logo"/>}
                {isHoveredSideBar &&
                    <Button icon={isExpanded ? "arrow-left-line" : "arrow-right-line"} onClick={toggleSideBar} type="tertiary"/>
                }
            </SidebarHeader>
            <SidebarMenu>
                {menuItems.map((block, index) => (
                    <React.Fragment key={index}>
                        <SidebarBlock>
                            {block.map((item) => (
                                <NavMenuSection
                                    key={item.linkTo}
                                    icon={item.icon}
                                    linkTo={item.linkTo}
                                    label={item.label}
                                    expanded={isExpanded}
                                />
                            ))}
                        </SidebarBlock>
                        {index === 0 && <Separator/>}
                    </React.Fragment>
                ))}
            </SidebarMenu>
            <SidebarFooter>
                <NavMenuSection
                    icon="settings-line"
                    label="Settings"
                    linkTo="/settings"
                    expanded={isExpanded}
                />
            </SidebarFooter>
        </SidebarContainer>
    );
};

export default NavMenu;

const SidebarContainer = styled.div`
    display: flex;
    flex-direction: column;
    height: 100vh;
    width: ${(props) => (props.isExpanded ? '224px' : '70px')};
    background-color: ${({theme}) => theme.colors.Neutral["15"]};
`;

const SidebarHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 16px 16px 0 18px;
    padding-bottom: 20px;
`;

const SidebarMenu = styled.div`
    flex: 1;
    margin: 0 16px;
`;

const SidebarFooter = styled.div`
    flex-direction: row;
    margin: 0 16px 16px 16px;
`;


const SidebarBlock = styled.div`
`;

const Separator = styled.div`
    border-bottom: 1px solid #E3E3E5;
    display: flex;
    align-items: center;
    width: 100%;
    margin: 16px 0;
`;
