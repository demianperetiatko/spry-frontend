import React from 'react';
import './Button.css';
import {Icon} from "components/forms";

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
        <button
            className={`custom-button ${className} text-align-${textAlign}`}
            onClick={onClick}
            disabled={disabled}
        >
            {icon && <Icon type={icon} size={iconSize}/>}
            {children}
        </button>
    );
};

export default Button;
