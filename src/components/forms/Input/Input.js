import React from 'react';
import styled from 'styled-components';
import {Body2Medium, Helper} from "styles/Typography";
import {Icon} from "components/forms/index";

const Input = ({
                   label,
                   value,
                   onChange,
                   placeholder = "",
                   description = "",
                   disabled = false,
                   icon = "",
                   iconPosition = "left",
                   size = "small",
                   onClick
               }) => {
    return (
        <InputContainer onClick={onClick}>
            <InputLabel>
                {label}
            </InputLabel>
            <InputWrapper>
                <StyledInput
                    icon={icon}
                    iconPosition={iconPosition}
                    size={size}
                    value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                    disabled={disabled}
                />
                {icon && <IconWrapper iconPosition={iconPosition}><Icon type={icon} size={18}/></IconWrapper>}
            </InputWrapper>
            {description && (<DescriptionText>{description}</DescriptionText>)}
        </InputContainer>
    );
};


export const InputContainer = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
`;

const InputLabel = styled(Body2Medium)`
    color: ${({theme}) => theme.colors.Neutral["60"]};
`;

const InputWrapper = styled.div`
    position: relative;
    width: fit-content;
`;

const IconWrapper = styled.div`
    position: absolute;
    ${({iconPosition}) => iconPosition === 'left' ? 'left: 10px;' : 'right: 10px;'}
    top: 55%;
    transform: translateY(-50%);
    pointer-events: none;
`;
export const StyledInput = styled.input`
    padding: ${({ icon, iconPosition }) => icon ? (iconPosition === "left" ? "10px 10px 10px 36px" : "10px 36px 10px 10px") : "10px"};
    box-sizing: border-box;
    width: 278px;
    height: ${props => props.size === "small" ? "32px" : "40px"};
    border: 1px solid ${({theme}) => theme.colors.Neutral["40"]};
    border-radius: 4px;

    font-family: "Roboto";
    font-size: 16px;
    font-weight: 400;
    line-height: 24px;
    letter-spacing: 0.01em;


    &:hover {
        background-color: ${({theme}) => theme.colors.Neutral["15"]};
    }

    &:active {
        border: 1px solid ${({theme}) => theme.colors.Neutral["60"]};
    }

    &::placeholder {
        font-family: "Roboto";
        font-size: 16px;
        font-weight: 400;
        line-height: 24px;
        letter-spacing: 0.01em;
    }
`;

const DescriptionText = styled(Helper)`
    margin-top: 2px;
    color: ${({theme}) => theme.colors.Neutral["70"]};
`;

export default Input;