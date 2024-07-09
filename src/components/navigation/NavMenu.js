import React, {useState} from "react";
import styled from "styled-components";
import NavMenuSection from "components/navigation/NavMenuSection";
import {Icon} from "components/forms";

const NavMenu = ({setSidebarWidth}) => {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isHoveredLogo, setIsHoveredLogo] = useState(false);

    const toggleSidebar = () => {
        setIsExpanded(!isExpanded);
        setSidebarWidth(isExpanded ? 54 : 224);
    }

    const menuItems = [
        [
            {icon: "two_persons", label: "Team view", linkTo: "/team_view"},
            {icon: "one_person", label: "Personal view", linkTo: "/personal_view"},
        ], [
            {icon: "agenda", label: "Agenda", linkTo: "/agenda"},
            {icon: "smile", label: "Feedback loop", linkTo: "/feedback_loop"},
        ]
    ];

    return (
        <SidebarContainer expanded={isExpanded}>
            <SidebarWrapper>
                <SidebarHeader>
                    <LogoImage
                        onClick={toggleSidebar}
                        onMouseEnter={() => setIsHoveredLogo(true)}
                        onMouseLeave={() => setIsHoveredLogo(false)}
                    >
                        <Icon size={36} type={isHoveredLogo && !isExpanded ? "grey_right_arrow" : "spry_logo"}/>
                    </LogoImage>
                    <SidebarHeaderIcon onClick={toggleSidebar}>
                        {isExpanded && <Icon size={24} type="grey_left_arrow"/>}
                    </SidebarHeaderIcon>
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
                        icon="settings"
                        label="Settings"
                        linkTo="/settings"
                        expanded={isExpanded}
                    />
                </SidebarFooter>
            </SidebarWrapper>
        </SidebarContainer>
    );
};

export default NavMenu;

const SidebarContainer = styled.div`
    width: ${(props) => (props.expanded ? '224px' : '70px')};
    position: fixed;
    height: 100%;
    z-index: 100;
    background-color: #F8F8F9;
`;

const SidebarWrapper = styled.div`
    height: 100vh;
    display: flex;
    flex-direction: column;
    margin: 16px;
`;

const SidebarHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
`;
const SidebarBlock = styled.div`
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
    margin-bottom: 20px;
`;

const Separator = styled.div`
    border-bottom: 1px solid #E3E3E5;
    display: flex;
    align-items: center;
    width: 100%;
    margin: 16px 0;
`;
