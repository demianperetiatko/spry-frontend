import React from 'react';
import styled from "styled-components";
import {Body2} from "styles/Typography";
import {Icon} from "components/forms/index";

const DropDownMenu = ({value = "", options, onSelect, width="100%", inputValue}) => {
    const selectedOption = options.filter(option => option.value === value);
    const otherOptions = options.filter(option => option.value !== value);
    return (
        <DropdownMenu width={width}>
            {options.length > 0 ? (
                [...selectedOption, ...otherOptions].map((option, index) => (
                    <DropdownItem
                        key={index}
                        onClick={() => onSelect(option)}
                        isSelected={option.value === value}
                    >
                        <Body2>{option.label}</Body2>
                        {option.value === value && <Icon size={18} type="check-line"/>}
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
