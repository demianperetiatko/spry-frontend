import React from 'react';
import {ReactComponent as ArrowLeft} from "assets/images/icons/arrow_left.svg";
import {ReactComponent as ArrowRight} from "assets/images/icons/arrow_right.svg";
import {ReactComponent as TwitterIcon} from 'assets/images/icons/twitter_icon.svg';
import {ReactComponent as LinkedInIcon} from 'assets/images/icons/linkedin_icon.svg';
import {ReactComponent as ThreeLines} from "assets/images/icons/three_lines.svg";
import {ReactComponent as ChromeIcon} from "assets/images/icons/chrome_icon.svg";
import {ReactComponent as GoogleIcon} from "assets/images/icons/google_icon.svg";
import {ReactComponent as OpenEye} from "assets/images/icons/oppened_eye.svg";
import {ReactComponent as CloseEye} from "assets/images/icons/closed_eye.svg";


const dictWithIcons = {
    "arrow_left": ArrowLeft,
    "arrow_right": ArrowRight,
    "three_lines": ThreeLines,
    "twitter": TwitterIcon,
    "linkedin": LinkedInIcon,
    "chrome": ChromeIcon,
    "google": GoogleIcon,
    "open_eye": OpenEye,
    "close_eye": CloseEye
};

const Icon = ({type, size = 16, fill = 'currentColor'}) => {
    const IconComponent = dictWithIcons[type];

    if (!IconComponent) return null;

    return <IconComponent width={size} height={size} fill={fill}/>;
};

export default Icon;
