import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Body2Medium } from "styles/Typography";
import { DropDownMenu, Icon } from "components/forms";

const SelectWithSearch = ({
  label,
  value,
  onChange,
  placeholder = "",
  size = "small",
  options
}) => {
  const [displayedOutput, setDisplayedOutput] = useState("");
  const [showDropDown, setShowDropDown] = useState(false);
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [selectedFromDropDown, setSelectedFromDropDown] = useState(false);

  useEffect(() => {
    const filtered = options.filter(option =>
      option.label.toLowerCase().includes(displayedOutput.toLowerCase())
    );
    setFilteredOptions(filtered);
    const isInitialValueInOptions = options.some(option => option.label === displayedOutput);
    setShowDropDown(displayedOutput !== '' && !selectedFromDropDown && (filtered.length > 0 || displayedOutput !== '') && !isInitialValueInOptions);
  }, [displayedOutput, selectedFromDropDown, options]);

  useEffect(() => {
    setDisplayedOutput(value);
  }, [value]);

  const handleInputChange = (event) => {
    setDisplayedOutput(event.target.value);
    setSelectedFromDropDown(false);
  };

  const handleSelect = (option) => {
    setSelectedFromDropDown(true);
    setDisplayedOutput(option.label);
    onChange(option.value);
    setShowDropDown(false);
  };

  const handleClick = () => {
    setShowDropDown(!showDropDown);
  };

  const handleClearInput = () => {
    onChange("");
    setDisplayedOutput("");
    setShowDropDown(false);
    setSelectedFromDropDown(false);
  };

  return (
    <InputContainer>
      <InputLabel>{label}</InputLabel>
      <InputWrapper>
        <StyledInput
          size={size}
          value={displayedOutput}
          placeholder={placeholder}
          onChange={handleInputChange}
          onClick={handleClick}
        />
        <DropDownIconWrapper onClick={displayedOutput ? handleClearInput : handleClick}>
          <Icon
            type={showDropDown && filteredOptions.length === 0 ? "close-line" : showDropDown ? "arrow-up-s-line" : "arrow-down-s-line"}
            size={18}
          />
        </DropDownIconWrapper>
      </InputWrapper>
      {showDropDown && (
        <DropDownMenu options={filteredOptions} onSelect={handleSelect} inputValue={displayedOutput} width="278px"/>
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
