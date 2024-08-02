import React, { useRef, useEffect, useCallback } from 'react';
import styled from 'styled-components';

const DropdownContainer = ({ children, isOpen, toggleDropdown, width }) => {
    const dropdownRef = useRef(null);

    const handleClickOutside = useCallback((event) => {
        if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
            toggleDropdown(false);
        }
    }, [toggleDropdown]);

    useEffect(() => {
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [handleClickOutside]);

    return (
        <Container ref={dropdownRef} width={width}>
            {isOpen && (
                <DropDownContent>
                    {children}
                </DropDownContent>
            )}
        </Container>
    );
};

export default DropdownContainer;

const Container = styled.div`
    position: relative;
    width: ${({ width }) => width ? width : "100%"};
`;

const DropDownContent = styled.div`
    margin: 6px 0;
    width: 100%;
    padding: 8px;
    position: absolute;
    top: 110%;
    left: 0;
    box-sizing: border-box;
    background: white;
    border-radius: 8px;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    overflow-y: auto;
    z-index: 1000;
`;
