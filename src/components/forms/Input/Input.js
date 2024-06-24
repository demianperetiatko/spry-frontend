import React from 'react';
import styled from 'styled-components';

const Input = ({label, onChange, placeholder, type = "text"}) => {
    return (
        <InputContainer>
            <LabelContainer>
                <label>{label}</label>
            </LabelContainer>
            <StyledInput
                type={type}
                placeholder={placeholder}
                onChange={onChange}
            />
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

export const StyledInput = styled.input`
    width: 100%;
    padding: 10px;
    border: 2px solid grey;
    border-radius: 4px;
`;


export default Input;
