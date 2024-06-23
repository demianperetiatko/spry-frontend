import React, {useState} from 'react';
import './Input.css';

const Input = ({label, onChange, placeholder, type="text"}) => {

    return (
        <div className="input-container">
            <div className="label-container">
                <label>{label}</label>
            </div>
            <input
                type={type}
                placeholder={placeholder}
                onChange={onChange}
            />
        </div>
    );
};

export default Input;
