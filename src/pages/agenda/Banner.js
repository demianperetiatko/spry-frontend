import React, {useState} from 'react';
import styled from 'styled-components';
import {Body1Bold, Body2} from "styles/Typography"
import {Button} from "components/forms";


const Banner = () => {
    const [showBanner, setShowBanner] = useState(true);
    const handleShowBanner = () => {
        setShowBanner(!showBanner);
    }
    if (!showBanner) return null;
    return (
        <BannerContainer>
            <BannerText>
                <BannerTitle>
                    <Body1Bold>Get full power of Spry Agenda</Body1Bold>
                </BannerTitle>
                <BannerDescription>
                    <Body2>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
                        labore et dolore magna aliqua. Ut enim ad minim veniam.</Body2>
                </BannerDescription>
            </BannerText>
            <Button type="black" text="Get Chrome extension" icon="chrome-line"/>
            <Button type="tertiary" icon="close-line" onClick={handleShowBanner}/>
        </BannerContainer>
    );
};

const BannerContainer = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 24px;
    background: linear-gradient(90deg, rgb(255, 241, 247) 0%, rgba(210, 241, 247) 100%);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    gap: 10px;
`;

const BannerText = styled.div`
    flex: 1;
    margin-right: 16px;
`;

const BannerTitle = styled.h2`
    margin: 0;
    color: ${({theme}) => theme.colors.Neutral["80"]};
`;

const BannerDescription = styled.p`
    margin: 8px 0 0;
    color: ${({theme}) => theme.colors.Neutral["70"]};
`;

export default Banner;
