import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Body2Medium, Helper } from "styles/Typography";
import { DropDownMenu, Icon } from "components/forms";

const SelectWithSearch = ({
                              label,
                              value,
                              onChange,
                              placeholder = "",
                              size = "small",
                              options
                          }) => {
    const [showDropDown, setShowDropDown] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [selectedFromDropDown, setSelectedFromDropDown] = useState(false);

    useEffect(() => {
        const filtered = options.filter(option =>
            option.label.toLowerCase().includes(value.toLowerCase())
        );
        setFilteredOptions(filtered);
        const isInitialValueInOptions = options.some(option => option.label === value);
        setShowDropDown(value !== '' && !selectedFromDropDown && (filtered.length > 0 || value !== '') && !isInitialValueInOptions);
    }, [value, selectedFromDropDown, options]);

    const handleInputChange = (event) => {
        const { value } = event.target;
        onChange(value);
        setSelectedFromDropDown(false);
    };

    const handleSelect = (option) => {
        setSelectedFromDropDown(true);
        onChange(option.label);
        setShowDropDown(false);
    };

    const handleClick = () => {
        setShowDropDown(!showDropDown);
    };

    const handleClearInput = () => {
        onChange("");
        setShowDropDown(false);
        setSelectedFromDropDown(false);
    };

    return (
        <InputContainer>
            <InputLabel>{label}</InputLabel>
            <InputWrapper>
                <StyledInput
                    size={size}
                    value={value}
                    placeholder={placeholder}
                    onChange={handleInputChange}
                    onClick={handleClick}
                />
                <DropDownIconWrapper onClick={value ? handleClearInput : handleClick}>
                    <Icon
                        type={showDropDown && filteredOptions.length === 0 ? "close-line" : showDropDown ? "arrow-up-s-line" : "arrow-down-s-line"}
                        size={18}
                    />
                </DropDownIconWrapper>
            </InputWrapper>
            {showDropDown && (
                <DropDownMenu options={filteredOptions} onSelect={handleSelect} inputValue={value} width="278px"/>
            )}
        </InputContainer>
    );
};

export const InputContainer = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
`;

const InputLabel = styled(Body2Medium)`
    color: ${({theme}) => theme.colors.Neutral["60"]};
    margin-bottom: 2px;
`;

const InputWrapper = styled.div`
    position: relative;
    width: fit-content;
`;

const DropDownIconWrapper = styled.div`
    cursor: pointer;
    position: absolute;
    left: 250px;
    top: 55%;
    transform: translateY(-50%);
`;

export const StyledInput = styled.input`
    cursor: pointer;
    margin-bottom: 2px;
    padding: 10px 10px 10px 10px;
    box-sizing: border-box;
    width: 278px;
    height: ${props => props.size === "small" ? "32px" : "40px"};
    border: 1px solid ${({theme}) => theme.colors.Neutral["40"]};
    border-radius: 4px;

    font-family: "Roboto";
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0.01em;

    &:hover {
        background-color: ${({theme}) => theme.colors.Neutral["15"]};
    }

    &:active {
        border: 1px solid ${({theme}) => theme.colors.Neutral["60"]};
    }

    &::placeholder {
        font-family: "Roboto";
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
        letter-spacing: 0.01em;
    }
`;

export default SelectWithSearch;
