import React from 'react';
import styled from 'styled-components';

const BannerContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(255,244,244,1) 100%);
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const BannerText = styled.div`
  flex: 1;
  margin-right: 16px;
`;

const BannerTitle = styled.h2`
  margin: 0;
  font-size: 16px;
  font-weight: bold;
  color: #000;
`;

const BannerDescription = styled.p`
  margin: 8px 0 0;
  font-size: 14px;
  color: #555;
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  padding: 8px 16px;
  background-color: #000;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #333;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 16px;
  color: #000;
  cursor: pointer;

  &:hover {
    color: #666;
  }
`;

const Banner = () => {
  return (
    <BannerContainer>
      <BannerText>
        <BannerTitle>Get full power of Spry Agenda</BannerTitle>
        <BannerDescription>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
        </BannerDescription>
      </BannerText>
      <Button>
        Get Chrome extension
      </Button>
      <CloseButton>&times;</CloseButton>
    </BannerContainer>
  );
};

export default Banner;
