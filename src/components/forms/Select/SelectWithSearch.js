import React, {useState, useEffect} from 'react';
import styled from 'styled-components';
import {Body2Medium} from "styles/Typography";
import {DropDownMenu, Input} from "components/forms";

const SelectWithSearch = ({
                              label,
                              value,
                              onChange, options,
                              placeholderInput = "",
                              size = "small",
                          }) => {
    const [showDropDown, setShowDropDown] = useState(false);
    const [valueInput, setValueInput] = useState("");
    const [filteredOptions, setFilteredOptions] = useState(options);

    const handleInputChange = (event) => {
        setValueInput(event.target.value);
    };
    const handleSelect = (option) => {
        onChange(option.value);
        setShowDropDown(false);
    };
    const handleToggle = () => {
        setShowDropDown(!showDropDown);
    }
    useEffect(() => {
        const filterOptions = () => {
            if (valueInput !== "") {
                const filtered = options.filter(option =>
                    option.label.toLowerCase().includes(valueInput.toLowerCase())
                );
                setFilteredOptions(filtered);
            } else {
                setFilteredOptions(options);
            }
        };

        filterOptions();
    }, [valueInput, options]);


    const selectedOption = options.find(option => option.value === value);

    return (
        <SelectWithSearchContainer>
            {label && <InputLabel>{label}</InputLabel>}
            <Input
                size={size}
                value={!showDropDown && selectedOption ? selectedOption.label : valueInput}
                placeholder={placeholderInput}
                onChange={handleInputChange}
                onClick={handleToggle}
                icon={!showDropDown ? "arrow-up-s-line" : "arrow-down-s-line"}
                iconPosition="right"
            />
            {showDropDown && (
                <DropDownMenu
                    value={value}
                    options={filteredOptions}
                    onSelect={handleSelect}
                    inputValue={valueInput}
                    width="278px"
                />
            )}
        </SelectWithSearchContainer>
    );
};

const SelectWithSearchContainer = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
`;

const InputLabel = styled(Body2Medium)`
    color: ${({theme}) => theme.colors.Neutral["60"]};
    margin-bottom: 2px;
`;

export default SelectWithSearch;
