import styled from "styled-components";

const DropdownContainer = styled.div`
    width: ${props => props.width ? props.width : "100%"};
    padding: 8px;
    position: absolute;
    top: 110%;
    box-sizing: border-box;
    background: ${({theme}) => theme.colors.Neutral["0"]};
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    overflow-y: auto;
    max-height: 228px;
    z-index: 1000;
    
    &::-webkit-scrollbar {
        width: 4px;
    }
    &::-webkit-scrollbar-track {
        margin: 4px;
    }
    
    &::-webkit-scrollbar-thumb {
        background-color: ${({theme}) => theme.colors.Neutral["50"]};
        border-radius: 4px;
        width: 4px;
        margin-right: 25px;
    }
    
`;

export default DropdownContainer;
