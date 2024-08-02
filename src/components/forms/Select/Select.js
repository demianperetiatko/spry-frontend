import React, { useState, useEffect, useRef } from 'react';
import styled from 'styled-components';
import { Icon, DropDownContainer, DropDownBlock, DropDownLabel } from 'components/forms/index';

const Select = ({ value, options, onChange, size = 'small' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const handleToggle = () => setIsOpen(!isOpen);

    const handleSelect = (value) => {
        onChange(value);
        setIsOpen(false);
    };

    const handleClickOutside = (event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            setIsOpen(false);
        }
    };

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const isNestedArray = Array.isArray(options[0]);
    const flattenedOptions = options.flat();
    const selectedOption = flattenedOptions.find(option => option.value === value);

    return (
        <DropdownContainer ref={dropdownRef}>
            <DropdownButton onClick={handleToggle} size={size}>
                <DropDownLabel option={selectedOption} />
                <Icon size={24} type={isOpen ? 'arrow-up-s-line' : 'arrow-down-s-line'} />
            </DropdownButton>
            {isOpen && (
                <DropDownContainer>
                    {isNestedArray ? (
                        options.map((group, index) => (
                            <React.Fragment key={index}>
                                <DropDownBlock
                                    value={value}
                                    options={group}
                                    onSelect={handleSelect}
                                    size={size}
                                />
                                {index < options.length - 1 && <Separator />}
                            </React.Fragment>
                        ))
                    ) : (
                        <DropDownBlock
                            value={value}
                            options={options}
                            onSelect={handleSelect}
                        />
                    )}
                </DropDownContainer>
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
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.colors.Neutral['40']};
    box-sizing: border-box;
    height: ${props => props.size === 'small' ? '32px' : '40px'};
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const Separator = styled.div`
    border-bottom: 1px solid #E3E3E5;
    display: flex;
    align-items: center;
    margin: 0 8px 4px 8px;
`;
