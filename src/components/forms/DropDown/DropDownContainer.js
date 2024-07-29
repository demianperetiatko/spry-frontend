import styled from "styled-components";

const DropdownContainer = styled.div`
    width: ${props => props.width ? props.width : "100%"};
    position: absolute;
    display: flex;
    flex-direction: column;
    top: 110%;
    left: 0;
    box-sizing: border-box;
    background: white;
    border-radius: 8px;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    overflow-y: auto;
    z-index: 1000;
    padding-bottom: 8px;
    max-height: 258px;
`;

export default DropdownContainer;
