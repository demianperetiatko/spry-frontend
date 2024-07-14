import React from 'react';
import styled from 'styled-components';
import { Body2Medium, Helper } from "styles/Typography";
import { Icon } from "components/forms/index";

const Input = ({label, value, onChange, placeholder = "", disabled = false, size }) => {
    return (
        <InputContainer>
            <InputLabel>
                {label}
            </InputLabel>
            <InputWrapper>
                <StyledInput
                    size={size}
                    value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                    disabled={disabled}
                />
                <IconWrapper>
                    <Icon type="small_search" size={18}/>
                </IconWrapper>
            </InputWrapper>
            <DescriptionText>
                Description
            </DescriptionText>
        </InputContainer>
    );
};


export const InputContainer = styled.div`
    margin-left: 30px;
    display: flex;
    flex-direction: column;
    width: 100%;
`;

const InputLabel = styled(Body2Medium)`
    color: ${({theme}) => theme.colors.Neutral["60"]};
    margin-bottom: 2px;
`;

const InputWrapper = styled.div`
    position: relative;
    width: fit-content;
`;

const IconWrapper = styled.div`
    position: absolute;
    left: 10px;
    top: 55%;
    transform: translateY(-50%);
    pointer-events: none;
`;

export const StyledInput = styled.input`
    margin-bottom: 2px;
    padding: 10px 10px 10px 36px;
    box-sizing: border-box;
    width: 278px;
    height: ${props => props.size === "small"? "32px" : "40px" };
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

const DescriptionText = styled(Helper) `
    color: ${({theme}) => theme.colors.Neutral["70"]}; 
`;

export default Input;
