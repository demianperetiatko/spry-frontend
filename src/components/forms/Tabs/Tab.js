import React, {useState} from "react";
import styled from "styled-components";
import {Body2} from "../../../styles/Typography";
import Icon from "../Icon";

const Tab = ({label, hovered}) => {
    const [selected, setSelected] = useState(false);

    const handleSelectClick = () => {
        setSelected(!selected);
    }


    return (
        <>
            <StyledTab
                selected={selected}
                onClick={handleSelectClick}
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
    border-bottom-right-radius: 2px;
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