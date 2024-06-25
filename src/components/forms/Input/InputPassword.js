import React, {useState} from 'react';
import styled from 'styled-components';
import {Icon} from "components/forms";

const Input = ({label, value, onChange, placeholder = "", disabled = false}) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    return (
        <InputContainer>
            <LabelContainer>
                <label>{label}</label>
            </LabelContainer>
            <StyledInputContainer>
                <StyledInput
                    type={isPasswordVisible ? 'text' : 'password'}
                    value={value}
                    placeholder={placeholder}
                    onChange={onChange}
                    disabled={disabled}
                />
                <ToggleVisibilityButton onClick={togglePasswordVisibility} type="button">
                    {isPasswordVisible ? <Icon type="open_eye"/> : <Icon type="close_eye"/>}
                </ToggleVisibilityButton>
            </StyledInputContainer>
        </InputContainer>
    );
};

export const InputContainer = styled.div`
    width: 100%;
`;

export const LabelContainer = styled.div`
    color: grey;
    margin-bottom: 8px;
`;

export const StyledInputContainer = styled.div`
    display: flex;
    align-items: center;
`;

export const StyledInput = styled.input`
    width: 100%;
    padding: 10px;
    border: 2px solid grey;
    border-radius: 4px 0 0 4px;
    border-right: none;
`;

export const ToggleVisibilityButton = styled.button`
    padding: 10px;
    border: 2px solid grey;
    border-radius: 0 4px 4px 0;
    background: white;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;

    &:focus {
        outline: none;
    }
`;

export default Input;
