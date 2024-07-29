import React from 'react';
import {Body2} from "styles/Typography";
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
                        icon={option?.icon}
                        key={index}
                        onClick={() => onSelect(option.value)}
                        isSelected={option.value === value}
                    >
                        <Body2>{option.label}</Body2>
                    </DropDownItem>
                ))
            )}
        </>
    );
};

export default DropdownBlock;
