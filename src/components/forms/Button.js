import React from 'react';
import styled, {css} from 'styled-components';
import {Icon} from 'components/forms/index';

const Button = ({
                    onClick,
                    text,
                    icon = "",
                    iconPosition = "left",
                    disabled = false,
                    type = 'primary',
                }) => {
    return (
        <StyledButton
            onClick={onClick}
            disabled={disabled}
            buttonType={type}
        >
            {icon && iconPosition === 'left' && <Icon type={icon}/>}
            <span className="button-text">{text}</span>
            {icon && iconPosition === 'right' && <Icon type={icon}/>}
        </StyledButton>
    );
};

const buttonStyles = {
    primary: {
        default: css`
            background-color: #FFCF40;
            color: #1A1A1A;
        `,
        hover: css`
            background-color: #F3C332;
            color: #1A1A1A;
        `,
        disabled: css`
            background-color: #F0F0F2;
            color: #919191;
        `,
    },
    secondary: {
        default: css`
            background-color: #EBEBED;
            color: #1A1A1A;
        `,
        hover: css`
            background-color: #E3E3E5;
            color: #1A1A1A;
        `,
        disabled: css`
            background-color: #F0F0F2;
            color: #919191;
        `,
    },
    tertiary: {
        default: css`
            color: #474747;
        `,
        hover: css`
            background-color: #EBEBED;
            color: #474747;
        `,
        disabled: css`
            color: #919191;
        `,
    },
    black: {
        default: css`
            background-color: #1A1A1A;
            color: #FFFFFF;
        `,
        hover: css`
            background-color: #474747;
            color: #FFFFFF;
        `,
        disabled: css`
            background-color: #F0F0F2;
            color: #919191;
        `,
    },
};

const StyledButton = styled.button`
    width: 100%;
    padding: 7px 12px;

    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    border: none;
    border-radius: 6px;


    font-size: 14px;
    font-weight: 500;
    line-height: 16px;
    letter-spacing: 0.0085em;
    text-align: right;


    ${({buttonType}) => buttonStyles[buttonType].default}
    &:hover {
        ${({buttonType}) => buttonStyles[buttonType].hover}
    }

    &:disabled {
        cursor: not-allowed;
        ${({buttonType}) => buttonStyles[buttonType].disabled}
    }

    .button-text {
        margin: 0 10px;
    }

    & > svg:first-child {
        margin-right: 10px;
    }

    & > svg:last-child {
        margin-left: 10px;
    }
`;

export default Button;
