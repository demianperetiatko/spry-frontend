import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import {Body2, Body2Medium} from "styles/Typography";
import {DropDownBlock, DropDownContainer, DropDownItem, Input} from "components/forms";

const SelectWithSearch = ({
                              label,
                              value,
                              onChange,
                              options,
                              placeholderInput = "",
                              size = "small",
                          }) => {
    const [showDropDown, setShowDropDown] = useState(false);
    const [valueInput, setValueInput] = useState("");
    const [filteredOptions, setFilteredOptions] = useState(options);
    const dropdownRef = useRef(null);

    const handleInputChange = (event) => {
        setValueInput(event.target.value);
    };

    const handleSelect = (value) => {
        onChange(value);
        setShowDropDown(false);
    };

    const handleToggle = () => {
        setShowDropDown(!showDropDown);
        setValueInput("")
    };

    useEffect(() => {
        const filterOptions = () => {
            if (valueInput.trim() !== "") {
                const filtered = options.map(group =>
                    group.filter(option =>
                        option.label.toLowerCase().includes(valueInput.toLowerCase())
                    )
                );
                setFilteredOptions(filtered);
            } else {
                setFilteredOptions(options);
            }
        };

        filterOptions();
    }, [valueInput, options]);

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setShowDropDown(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const selectedOption = options.flat().find(option => option.value === value);

    return (
        <SelectWithSearchContainer ref={dropdownRef}>
            {label && <InputLabel>{label}</InputLabel>}
            <Input
                size={size}
                value={!showDropDown && selectedOption ? selectedOption.label : valueInput}
                placeholder={placeholderInput}
                onChange={handleInputChange}
                onClick={handleToggle}
                icon={showDropDown ? "arrow-up-s-line" : "arrow-down-s-line"}
                iconPosition="right"
            />
            {showDropDown && (
                <DropDownContainer>
                    {filteredOptions.flat().length > 0 ? (
                        filteredOptions.map((group, index) => (
                            <React.Fragment key={index}>
                                <DropDownBlock
                                    value={value}
                                    options={group}
                                    onSelect={handleSelect}
                                    highlightSelected={true}
                                />
                                {index < filteredOptions.length - 1 && <Separator/>}
                            </React.Fragment>
                        ))
                    ) : (
                        <DropDownItem>
                            <ModifiedBody>
                                No results for <SpanBody>"{valueInput}"</SpanBody>
                            </ModifiedBody>
                        </DropDownItem>
                    )}
                </DropDownContainer>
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

const ModifiedBody = styled(Body2)`
    color: ${(props) => props.theme.colors.Neutral["50"]};
`;

const SpanBody = styled(Body2)`
    color: ${(props) => props.theme.colors.Neutral["70"]};
`;

const Separator = styled.div`
    height: 1px;
    background-color: ${({theme}) => theme.colors.Neutral["30"]};
    margin: 0 8px 4px 8px;
`;

export default SelectWithSearch;
