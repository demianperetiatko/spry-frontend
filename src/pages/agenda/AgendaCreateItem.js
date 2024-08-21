import {Subheader1, Helper} from "styles/Typography";
import styled from "styled-components";


const AgendaItem = () => {
    return (
        <ItemContainer>

        </ItemContainer>
    )
};

const ItemContainer = styled.div`
    height: 56px;
    width: 197px;
    padding: 40px 41px;
    border-radius: 8px;
    &:hover{
        border: 1px solid ${({ theme }) => theme.colors.Neutral["50"]}
    }  
    background-color: red;
`

export default AgendaItem;