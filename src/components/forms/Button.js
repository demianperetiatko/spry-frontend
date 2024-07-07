import React from 'react';
import styled from 'styled-components';
import {Icon} from 'components/forms/index';

const Button = ({
                    onClick,
                    children,
                    icon = "",
                    disabled = false,
                    className = '',
                    textAlign = 'left',
                    iconSize = 16,
                }) => {
    return (
        <StyledButton
            className={`${className} text-align-${textAlign}`}
            onClick={onClick}
            disabled={disabled}
        >
            {icon && <Icon type={icon} size={iconSize}/>}
            {children}
        </StyledButton>
    );
};

const StyledButton = styled.button`
    width: 100%;
    padding: 10px;
    border: 1px solid gray;
    color: black;
    background-color: white;
    font-size: 16px;
    cursor: pointer;
    transition: color 0.3s ease, border-color 0.3s ease;
    display: flex;
    align-items: center;

    &:hover {
        color: #FFCF40;
        border-color: #FFCF40;
    }

    &.text-align-left {
        justify-content: flex-start;
    }

    &.text-align-center {
        justify-content: center;
    }

    &.text-align-right {
        justify-content: flex-end;
    }
`;


export default Button;
