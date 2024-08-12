import React, {useState} from 'react';
import styled from 'styled-components';
import {Icon} from 'components/forms';
import {Helper} from 'styles/Typography';

const InfoTooltip = ({tooltip}) => {
    const [isVisible, setIsVisible] = useState(false);
    const showTooltip = () => setIsVisible(true);
    const hideTooltip = () => setIsVisible(false);

    return (
        <TooltipContainer>
            <TooltipIcon
                onMouseEnter={showTooltip}
                onMouseLeave={hideTooltip}
            >
                <Icon type={"information-line"} />
            </TooltipIcon>
            {isVisible && (
                <TooltipBox>
                    <Helper>{tooltip}</Helper>
                </TooltipBox>
            )}
        </TooltipContainer>
    );
};

const TooltipContainer = styled.div`
    position: relative;
    display: inline-block;
`;

const TooltipIcon = styled.span`
    cursor: pointer;
    color: ${({theme}) => theme.colors.Neutral["60"]};
    display: flex;
    align-items: center;

    &:hover {
        color: ${({theme}) => theme.colors.Neutral["80"]};
    }
`;

const TooltipBox = styled.div`
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 8px;
    padding: 8px 12px;
    border-radius: 6px;
    background-color: ${({theme}) => theme.colors.Neutral["80"]};
    color: ${({theme}) => theme.colors.Neutral["15"]};
    white-space: nowrap;
    z-index: 10;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export default InfoTooltip;
