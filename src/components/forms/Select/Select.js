import React, {useState} from 'react';
import styled from "styled-components";
import {Icon} from "../index";
import {Body2} from "styles/Typography"


const Select = ({value, options, onChange, optional }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleSelect = (option) => {
        onChange(option);
        setIsOpen(false);
    };

    return (
        <DropdownContainer>
            <DropdownButton onClick={handleToggle}>
                <Body2>
                    {optional && !value ? "Select value" : !optional && !value ? options[0].label : value}
                </Body2>
                <Icon size={24} type={isOpen ? "arrow-up-s-fill" : "arrow-down-fill"}/>
            </DropdownButton>
            {isOpen && (
                <DropdownMenu>
                    {options.map((option, index) => (
                        <DropdownItem
                            key={index}
                            onClick={() => handleSelect(option)}
                            isSelected={option.label === value}
                        >
                            <Body2>
                                {option.label}
                            </Body2>
                            {option.label === value && <Icon size={18} type="check-line" />}
                        </DropdownItem>
                    ))}
                </DropdownMenu>
            )}
        </DropdownContainer>
    );
};

export default Select;

const DropdownContainer = styled.div`
    position: relative;
`;

const DropdownButton = styled.div`
    background: white;
    padding: 10px;
    width: 197px;
    border-radius: 8px;
    box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.2);
    box-sizing: border-box;
    height: 32px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const DropdownMenu = styled.div`
    position: absolute;
    display: flex;
    flex-direction: column;
    top: 110%;
    left: 0;
    box-sizing: border-box;
    background: white;
    width: 197px;
    border-radius: 8px;
    justify-content: center;
    box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.2);
    overflow-y: auto;
    z-index: 1000;
    padding-bottom: 8px;
    max-height: 258px;
`;

const DropdownItem = styled.div`
    padding: 6px 8px;
    cursor: pointer;
    box-sizing: border-box;
    width: 181px;  
    margin-left: 8px;
    height: 32px;
    margin-top: 10px;
    background: ${(props) => (props.isSelected ? props.theme.colors.Neutral["20"] : 'white')};
    color: ${(props) => (props.isSelected ? props.theme.colors.Neutral["80"] :
            props.theme.colors.Neutral["70"])};
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 8px;

    &:hover {
        background: ${(props) => (props.isSelected ? '#white' :
                props.theme.colors.Neutral["20"])};
    }
`;