import React from "react";
import styled from "styled-components";
import {Body2} from "styles/Typography";
import { Icon } from "components/forms/index";

const Tab = ({label, selected, onClick }) => {

    return (
        <>
            <StyledTab
                selected={selected}
                onClick={onClick}
            >
                <TabText>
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

    &:hover {
        background-color: ${({theme}) => theme.colors.Neutral["25"]};
        border-radius: 6px;
    }
`;