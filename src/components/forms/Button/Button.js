import React from 'react';
import styled, {css} from 'styled-components';
import {Icon} from 'components/forms/index';
import {Subheader1} from "styles/Typography"

const Button = ({
                    onClick,
                    text,
                    icon = "",
                    iconPosition = "left",
                    disabled = false,
                    type = 'primary',
                    size = 'medium',
                }) => {
    return (
        <StyledButton
            onClick={onClick}
            disabled={disabled}
            buttonType={type}
            buttonSize={size}
        >
            {icon && iconPosition === 'left' && <Icon type={icon}/>}
            {text && <Subheader1>{text}</Subheader1>}
            {icon && iconPosition === 'right' && <Icon type={icon}/>}
        </StyledButton>
    );
};

const buttonStyles = {
    primary: {
        default: css`
            background-color: ${({ theme }) => theme.colors.Yellow["50"]};
            color: ${({ theme }) => theme.colors.Neutral["80"]};
        `,
        hover: css`
            background-color: ${({ theme }) => theme.colors.Yellow["55"]};
            color: ${({ theme }) => theme.colors.Neutral["80"]};
        `,
        disabled: css`
            background-color: ${({ theme }) => theme.colors.Neutral["20"]};
            color: ${({ theme }) => theme.colors.Neutral["50"]};
        `,
    },
    secondary: {
        default: css`
            background-color:  ${({ theme }) => theme.colors.Neutral["25"]};
            color: ${({ theme }) => theme.colors.Neutral["80"]};
        `,
        hover: css`
            background-color: ${({ theme }) => theme.colors.Neutral["30"]};
            color: ${({ theme }) => theme.colors.Neutral["80"]};
        `,
        disabled: css`
            background-color: ${({theme}) => theme.colors.Neutral["20"]};
            color: ${({theme}) => theme.colors.Neutral["50"]};
        `,
    },
    tertiary: {
        default: css`
            color:  ${({ theme }) => theme.colors.Neutral["70"]};
        `,
        hover: css`
            background-color: ${({ theme }) => theme.colors.Neutral["25"]};;
            color: ${({ theme }) => theme.colors.Neutral["70"]};
        `,
        disabled: css`
            color: ${({ theme }) => theme.colors.Neutral["50"]};;
        `,
    },
    black: {
        default: css`
            background-color: ${({ theme }) => theme.colors.Neutral["80"]};
            color: #${({ theme }) => theme.colors.Neutral["15"]};;
        `,
        hover: css`
            background-color: ${({ theme }) => theme.colors.Neutral["70"]};
            color: ${({ theme }) => theme.colors.Neutral["15"]};
        `,
        disabled: css`
            background-color: ${({ theme }) => theme.colors.Neutral["20"]};
            color:  ${({ theme }) => theme.colors.Neutral["50"]};
        `,
    },
};

const sizeStyles = {
    large: css`
        padding: 16px 12px;
    `,
    medium: css`
        padding: 8px 12px;
    `,
};



const StyledButton = styled.button`
    width: 100%;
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
    
    ${({ buttonSize }) => sizeStyles[buttonSize]}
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
