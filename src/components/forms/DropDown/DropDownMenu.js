import React from 'react';
import styled from "styled-components";
import { Body2 } from "styles/Typography";
import { Icon } from "components/forms/index";

const DropDownMenu = ({ options, onSelect, width, inputValue, lastSelected }) => {
    return (
        <DropdownMenu width={width}>
            {lastSelected && (
                <>
                    <LastSelectedItem>
                        <Body2>{lastSelected.label? lastSelected.label : lastSelected}</Body2>
                        <Icon size={18} type="check-line" />
                    </LastSelectedItem>
                    <Separator/>
                </>
            )}
            {options.length > 0 ? (
                options.map((option, index) => (
                    <DropdownItem
                        key={index}
                        onClick={() => onSelect(option)}
                        isSelected={option.label === inputValue}
                    >
                        <Body2>{option.label}</Body2>
                        {option.label === inputValue && <Icon size={18} type="check-line" />}
                    </DropdownItem>
                ))
            ) : (
                <DropdownItem disabled>
                    <ModifiedBody>No results for <SpanBody>"{inputValue}"</SpanBody></ModifiedBody>
                </DropdownItem>
            )}
        </DropdownMenu>
    );
};

export default DropDownMenu;

const DropdownMenu = styled.div`
    width: ${props => props.width};
    position: absolute;
    display: flex;
    flex-direction: column;
    top: 110%;
    left: 0;
    box-sizing: border-box;
    background: white;
    border-radius: 8px;
    justify-content: center;
    box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.2);
    overflow-y: auto;
    z-index: 1000;
    padding-bottom: 8px;
    max-height: 258px;
`;

const Separator = styled.div`
    width: 90%;
    height: 1px;
    background: ${(props) => props.theme.colors.Neutral["30"]};
    margin-top: 8px;
    margin-left: 16px;
`;

const LastSelectedItem = styled.div`
    padding: 6px 8px;
    box-sizing: border-box;
    width: 95%;  
    margin-top: 4px;
    margin-left: 8px;
    background: ${(props) => props.theme.colors.Neutral["20"]};
    color: ${({theme}) => theme.colors.Neutral["70"]};
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 8px;
    &:hover {
        background: ${(props) => (props.isSelected ? 'white' :
                props.theme.colors.Neutral["20"])};
    }
`;

const ModifiedBody = styled(Body2)`
    color: ${(props) => (props.theme.colors.Neutral["50"])};
`;

const SpanBody = styled(Body2)`
    color: ${(props) => (props.theme.colors.Neutral["70"])};
`;

const DropdownItem = styled.div`
    padding: 6px 8px;
    cursor: pointer;
    box-sizing: border-box;
    width: 95%;  
    margin-left: 8px;
    height: 32px;
    margin-top: 4px;
    background: ${(props) => (props.isSelected ? props.theme.colors.Neutral["20"] : 'white')};
    color: ${(props) => (props.isSelected ? props.theme.colors.Neutral["80"] :
            props.theme.colors.Neutral["70"])};
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 8px;

    &:hover {
        background: ${(props) => (props.isSelected ? 'white' :
                props.theme.colors.Neutral["20"])};
    }
`;
