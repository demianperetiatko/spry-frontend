import React from "react";
import styled from "styled-components";
import {Body2} from "styles/Typography";
import { Icon } from "components/forms/index";

const Tab = ({label, hovered, selected, onClick }) => {

    return (
        <>
            <StyledTab
                selected={selected}
                onClick={onClick}
            >
                <TabText
                    hovered={hovered}
                >
                    {label}
                </TabText>
                {selected && <Icon type="border"/> }
            </StyledTab>
        </>
    );
}

export default Tab;

const StyledTab = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    box-sizing: border-box;
    color: ${({ theme, selected }) => (selected ? theme.colors.Neutral["80"] : theme.colors.Neutral["70"])};
    cursor: pointer;
`;


const TabText = styled(Body2)`
    width: 74px;
    display: flex;
    justify-content: center;
    background-color: ${(props) => (props.hovered ? props.theme.colors.Neutral["25"] : null)};
    border-radius: ${(props) => (props.hovered ? "6px" : null)};
    margin: 0;
`;