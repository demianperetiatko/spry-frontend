import React, {useEffect} from "react";
import styled from "styled-components"


const InfosContainer = ({user, start_date, end_date, type_view}) => {
    useEffect(() => {
        if (user && start_date && end_date && type_view) {
            console.log(1)
        }
    }, [user, start_date, end_date, type_view])

    return (
        <>
            <GridContainer>
                <StyledContainer/>
                <StyledContainer/>
                <StyledContainer/>
                <StyledContainer/>
                <StyledContainer/>
            </GridContainer>
        </>
    )
}

export default InfosContainer;

const GridContainer = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(256px, 1fr));
    gap: 20px;
    margin-left: 32px;
`;


const StyledContainer = styled.div`
    width: 100%;
    height: 103px;
    border-radius: 8px;
    border: 1px solid;
    box-sizing: border-box;
    border-color: ${({theme}) => theme.colors.Neutral["30"]};
    background-color: ${({theme}) => theme.colors.Neutral["15"]};
`;