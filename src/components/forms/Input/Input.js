import React, {useState, useEffect} from 'react';
import styled from 'styled-components';
import {Body2Medium, Helper} from "styles/Typography";
import {DropDownMenu, Icon} from "components/forms";

const Input = ({
                   label,
                   value,
                   onChange,
                   placeholder = "",
                   disabled = false,
                   searchIcon = "",
                   useDropDown,
                   dropDownShowIcon,
                   clearInputIcon,
                   dropwDownHideIcon,
                   size = "small",
                   options
               }) => {
    const [showDropDown, setShowDropDown] = useState(false);
    const [filteredOptions, setFilteredOptions] = useState(options);
    const [inputValue, setInputValue] = useState(value);
    const [selectedFromDropDown, setSelectedFromDropDown] = useState(false);

    useEffect(() => {
        if (inputValue && !selectedFromDropDown) {
            const filtered = options.filter((option) =>
                option.label.toLowerCase().includes(inputValue.toLowerCase())
            );
            setFilteredOptions(filtered);
            setShowDropDown(filtered.length > 0 || inputValue !== "");
        } else {
            setFilteredOptions(options);
            setShowDropDown(false);
            setSelectedFromDropDown(false);
        }
    }, [inputValue, options, selectedFromDropDown]);

    const handleInputChange = (event) => {
        const {value} = event.target;
        setInputValue(value);
        onChange(value);
    };

    const handleSelect = (option) => {
        setSelectedFromDropDown(true);
        setInputValue(option.label);
        onChange(option.label);
        setShowDropDown(false);
    };

    const handleClick = () => {
        if (showDropDown && filteredOptions.length === 0) {
            setInputValue("");
            setFilteredOptions(options);
            setShowDropDown(false);
        } else {
            setShowDropDown(!showDropDown);
        }
    };

    return (
        <InputContainer>
            <InputLabel>{label}</InputLabel>
            <InputWrapper>
                <StyledInput
                    size={size}
                    value={inputValue}
                    placeholder={placeholder}
                    onChange={handleInputChange}
                    disabled={disabled}
                />
                {searchIcon && <IconWrapper><Icon type={searchIcon} size={18}/></IconWrapper>}
                {useDropDown && <DropDownIconWrapper onClick={handleClick}>
                    <Icon
                        type={showDropDown && filteredOptions.length === 0 ? clearInputIcon : showDropDown ? dropwDownHideIcon : dropDownShowIcon}
                        size={18}/>
                </DropDownIconWrapper>}
            </InputWrapper>
            {!useDropDown && <DescriptionText>Description</DescriptionText>}
            {useDropDown && showDropDown && (
                <DropDownMenu options={filteredOptions} value={value} onSelect={handleSelect} inputValue={inputValue}
                              width="278px"/>
            )}
        </InputContainer>
    );
};

export const InputContainer = styled.div`
    position: relative;
    margin-left: 30px;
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

const IconWrapper = styled.div`
    position: absolute;
    left: 10px;
    top: 55%;
    transform: translateY(-50%);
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
    padding: 10px 10px 10px 36px;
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

const DescriptionText = styled(Helper)`
    color: ${({theme}) => theme.colors.Neutral["70"]};
`;

export default Input;
