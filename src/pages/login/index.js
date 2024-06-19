import React, { useState} from 'react';
import {signInWithPopup, GoogleAuthProvider} from 'firebase/auth';
import {auth} from '../../utils/firebaseConfig';
import styled from 'styled-components';

import Logo from '../../images/logo_image.svg';
import LoginButton from '../../images/button.svg';
import Arrow from '../../images/white_arrow.svg';
import YellowArrow from '../../images/yellow_arrow.svg';
import RightArrow from "../../images/hovered_login_button.svg";
import HoveredGoogle from "../../images/hovered_google.svg";
import BlankLeft from "../../images/blank_arrow_left.svg";
import BlankRight from "../../images/blank_right_arrow.svg";


import {useNavigate} from "react-router-dom";

const commentsData = [
    {
        bigText: '$37B',
        text: 'approximate cost that companies spend on meetings annually.',
        link: 'https://hbr.org/2018/02/how-to-fix-the-most-soul-crushing-meetings',
        name: 'Harvard Business Review',
    },
    {
        bigText: '252%',
        text: 'increase in meeting time for the typical employee since February 2020',
        link: 'https://www.microsoft.com/en-us/worklab/work-trend-index/great-expectations-making-hybrid-work-work',
        name: 'Microsoft report',
    },
    {
        bigText: '$25000',
        text: 'costs of the meeting time per employee, annually.',
        link: 'https://www.nytimes.com/2023/04/07/business/office-meetings-time.html',
        name: 'NY Times',
    },
];

const LoginPage = () => {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const handleRightClick = () => {
        setCurrentIndex((prevState) => (prevState + 1) % commentsData.length);
    };

    const handleLeftClick = () => {
        setCurrentIndex(
            (prevState) => (prevState - 1 + commentsData.length) % commentsData.length
        );
    };

    const handleCLickPrivacyPolicy = (e) => {
        e.preventDefault();
        window.open('/privacy_policy', '_blank');
    };

    const handleClickTermsOfUse = (e) => {
        e.preventDefault();
        window.open('/terms_of_use', '_blank');
    };

    const handleGoogleSignIn = async () => {
        const googleProvider = new GoogleAuthProvider();
        googleProvider.addScope('https://www.googleapis.com/auth/calendar');
        googleProvider.addScope('https://www.googleapis.com/auth/userinfo.email');
        googleProvider.addScope('https://www.googleapis.com/auth/userinfo.profile');
        googleProvider.addScope('openid');

        googleProvider.setCustomParameters({
            prompt: 'select_account consent',
        });

        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            console.log("Logged in user:", user);
            navigate('/');


        } catch (error) {
            console.log(error.message);
        }
    };

    return (
        <MainContainer>
            <LeftBox>
                <StyledDiv>
                    <LeftB onClick={handleLeftClick}>
                        <img src={BlankLeft}/>
                    </LeftB>
                    <CommentsContainer>
                        <BigText>{commentsData[currentIndex].bigText}</BigText>
                        <Text>{commentsData[currentIndex].text}</Text>
                        <Link
                            href={commentsData[currentIndex].link}
                            target='_blank'
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                        >
                            <StyledLink isHovered={isHovered}>{commentsData[currentIndex].name}</StyledLink>
                            <StyledImage src={isHovered ? YellowArrow : Arrow}/>
                        </Link>
                    </CommentsContainer>
                    <RightB onClick={handleRightClick}>
                        <img src={BlankRight}/>
                    </RightB>
                </StyledDiv>
            </LeftBox>
            <RightBox>
                <LoginContainer>
                    <LogoImage src={Logo}/>
                    <TextHeading>Sign up to get all the features</TextHeading>
                    <ChromeLogin src={LoginButton} onClick={handleGoogleSignIn}/>
                    <UserInfo>
                        <Terms>
                            By using Spry Plan you agree to the{' '}
                            <CustomLink onClick={handleClickTermsOfUse}>
                                Terms of Use
                            </CustomLink>{' '}
                            and{' '}
                            <CustomLink onClick={handleCLickPrivacyPolicy}>
                                Privacy Policy
                            </CustomLink>
                        </Terms>
                    </UserInfo>
                </LoginContainer>
            </RightBox>
        </MainContainer>
    );
};

export default LoginPage;

const StyledImage = styled.img`
    margin-left: 5px;
    width: 16px;
`;

const StyledLink = styled.a`
    text-decoration: none;
    color: ${(props) => (props.isHovered ? '#ffcf40' : 'white')};
    margin-right: 8px;
`;

const Link = styled.a`
    text-decoration: none;
    display: flex;
    align-items: center;
    margin-top: 16px;
    margin-bottom: 40px;
`;

const MainContainer = styled.div`
    width: 100vw;
    height: 100vh;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    position: fixed;
    top: 0;
    left: 0;
`;

const LeftBox = styled.div`
    height: auto;
    width: 50%;
    position: relative;
    background-color: #140027;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
`;


const LeftB = styled.div`
    width: 40px;
    height: 40px;
    margin-left: 38px;
    display: flex;
    justify-content: center;
    max-width: 40px;
    max-height: 40px;
    align-items: center;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.2);

    &:hover {
        border-color: rgba(255, 255, 255, 0.8);
    }
`;

const RightB = styled.div`
    width: 40px;
    height: 40px;
    margin-right: 38px;
    display: flex;
    justify-content: center;
    max-width: 40px;
    max-height: 40px;
    align-items: center;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.2);

    &:hover {
        border-color: rgba(255, 255, 255, 0.8);
    }
`

const CommentsContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 40px;
    width: 485px;
`;

const Text = styled.div`
    text-align: center;
    font-weight: 400;
    font-size: 18px;
    line-height: 28px;
    font-family: 'Inter';
    color: #ffffff;
`;

const StyledDiv = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 70px;
    @media (max-width: 1000px) {
        flex-direction: column;
    }
`;

const LeftButton = styled.img`
    cursor: pointer;
    margin-left: 38px;
    //margin-left: 2vh;
`;

const RightButton = styled.img`
    cursor: pointer;
    margin-right: 38px;
    transition: all 0.3s ease-in-out;

    &:hover {
        content: url(${RightArrow});
    }
`;


const RightBox = styled.div`
    width: 50%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    height: auto;
`;

const LoginContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
`;

const LogoImage = styled.img`
    width: 132px;
    height: 24px;
    margin-bottom: 224px;
    margin-top: 50px;
`;

const TextHeading = styled.div`
    font-family: 'SharpGrotesk-Medium20';
    font-size: 3vh;
    display: flex;
    color: #000000;
`;

const ChromeLogin = styled.img`
    cursor: pointer;
    margin-top: 64px;

    width: 100%;

    &:hover {
        content: url(${HoveredGoogle});
    }

`;

const BigText = styled.div`
    font-family: 'Inter';
    font-size: 8vh;
    color: #ffffff;
    font-weight: 500;
    line-height: 82px;
`;

const UserInfo = styled.div`
    display: flex;
    flex-direction: column;
`;

const Terms = styled.div`
    text-align: center;
    font-family: 'Inter';
    font-weight: 400;
    font-size: 1.5vh;
    margin-top: 342px;
    margin-bottom: 24px;
`;

const CustomLink = styled.a`
    text-decoration: none;
    color: #146ef6;
    cursor: pointer;
    font-family: 'Inter';
`;
