import React from 'react';
import {Body2} from "styles/Typography";
import {Icon} from "components/forms/index";
import DropDownItem from './DropDownItem';

const DropdownBlock = ({ value = "", options=[], onSelect,  highlightSelected = false}) => {
    const selectedOption = options.filter(option => option.value === value);
    const otherOptions = options.filter(option => option.value !== value);

    const sortedOptions = highlightSelected ? [...selectedOption, ...otherOptions] : options;

    return (
        <>
            {options.length > 0 && (
                sortedOptions.map((option, index) => (
                    <DropDownItem
                        key={index}
                        onClick={() => onSelect(option.value)}
                        isSelected={option.value === value}
                    >
                        <Body2>{option.label}</Body2>
                        {option.value === value && <Icon size={18} type="check-line"/>}
                    </DropDownItem>
                ))
            )}
        </>
    );
};

export default DropdownBlock;
