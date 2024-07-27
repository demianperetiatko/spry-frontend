import React, {useState} from 'react';
import styled from "styled-components";
import {Body2} from "styles/Typography"
import {Icon, DropDownMenu} from "components/forms/index";

const Select = ({value, options, onChange, optional, size}) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleToggle = () => setIsOpen(!isOpen);

    const handleSelect = (option) => {
        onChange(option.value);
        setIsOpen(false);
    };

    const selectedOption = options.find(option => option.value === value);

    return (
        <DropdownContainer>
            <DropdownButton onClick={handleToggle}>
                <Body2>
                    {value ? selectedOption ? selectedOption.label : value : "Select value"}
                </Body2>
                <Icon size={24} type={isOpen ? "arrow-up-s-line" : "arrow-down-s-line"}/>
            </DropdownButton>
            {isOpen && (
                <DropDownMenu
                    width={"100%"}
                    options={options}
                    value={value}
                    onSelect={handleSelect}
                />
            )}
        </DropdownContainer>
    );
};

export default Select;


const DropdownContainer = styled.div`
    position: relative;
    width: 100%;
`;

const DropdownButton = styled.div`
    background: white;
    padding: 10px;
    border-radius: 6px;
    border: 1px solid ${({theme}) => theme.colors.Neutral["40"]};
    box-sizing: border-box;
    height: 32px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;
