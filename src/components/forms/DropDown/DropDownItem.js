import React from 'react';
import styled from "styled-components";


const DropDownItem = ({ children, onClick, isSelected, disabled }) => (
    <StyledDropdownItem onClick={onClick} isSelected={isSelected} disabled={disabled}>
        {children}
    </StyledDropdownItem>
);

export default DropDownItem;

const StyledDropdownItem = styled.div`
    padding: 6px 8px;
    cursor: pointer;
    box-sizing: border-box;
    width: 95%;
    margin-left: 8px;
    height: 32px;
    margin-top: 4px;
    background: ${(props) => (props.isSelected ? props.theme.colors.Neutral["20"] : 'white')};
    color: ${(props) => (props.isSelected ? props.theme.colors.Neutral["80"] :
            props.theme.colors.Neutral["70"])};
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-radius: 8px;

    &:hover {
        background: ${(props) => (props.isSelected ? 'white' :
                props.theme.colors.Neutral["20"])};
    }
`;
