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
import {ReactComponent as SpryLogo} from "assets/images/default_logo.svg";
import {ReactComponent as GreyRightArrow} from "assets/images/icons/grey_arrow_right.svg";
import {ReactComponent as GreyLeftArrow} from "assets/images/icons/grey_arrow_left.svg";
import {ReactComponent as Settings} from "assets/images/icons/settings.svg";
import {ReactComponent as TwoPersons} from "assets/images/icons/two_people.svg";
import {ReactComponent as TwoPersonsBlack} from "assets/images/icons/two_people_black.svg";
import {ReactComponent as PersonInBox} from "assets/images/icons/one_person.svg";
import {ReactComponent as PersonBlack} from "assets/images/icons/person_black.svg";
import {ReactComponent as Agenda} from "assets/images/icons/agenda.svg";
import {ReactComponent as BlackAgenda} from "assets/images/icons/black_agenda.svg";
import {ReactComponent as Smile} from "assets/images/icons/smile.svg";
import {ReactComponent as BlackSmile} from "assets/images/icons/black_smile.svg";


const dictWithIcons = {
    "arrow_left": ArrowLeft,
    "arrow_right": ArrowRight,
    "three_lines": ThreeLines,
    "twitter": TwitterIcon,
    "linkedin": LinkedInIcon,
    "chrome": ChromeIcon,
    "google": GoogleIcon,
    "open_eye": OpenEye,
    "close_eye": CloseEye,
    "spry_logo": SpryLogo,
    "grey_right_arrow": GreyRightArrow,
    "grey_left_arrow": GreyLeftArrow,
    "settings": Settings,
    "two_persons": TwoPersons,
    "two_persons_black": TwoPersonsBlack,
    "one_person": PersonInBox,
    "one_person_black": PersonBlack,
    "agenda": Agenda,
    "agenda_black": BlackAgenda,
    "smile": Smile,
    "smile_black": BlackSmile
};

const Icon = ({type, size = 16, fill = 'currentColor'}) => {
    const IconComponent = dictWithIcons[type];
    if (!IconComponent) return null;
    return (
        <IconComponent width={size} height={size} fill={fill}/>
    );
};

export default Icon;
