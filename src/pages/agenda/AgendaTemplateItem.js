import {Subheader1, Helper} from "styles/Typography";
import styled from "styled-components";

const AgendaTemplateItem = ({name, description}) => {
    return (
        <ItemContainer>
            <ItemName>
                <Subheader1>{name}</Subheader1>
            </ItemName>
            <ItemDescription>
                <Helper>{description}</Helper>
            </ItemDescription>

        </ItemContainer>
    )
};


const ItemContainer = styled.div`
    height: 104px;
    width: 247px;
    padding: 16px;
    border-radius: 8px;
    &:hover{
        border: 1px solid ${({ theme }) => theme.colors.Neutral["50"]}
    }  
    background-color: ${({ theme }) => theme.colors.Neutral["15"]};
`

const ItemName = styled.div`
    color: ${({ theme }) => theme.colors.Neutral["80"]};
    margin-bottom: 12px;
`
const ItemDescription = styled.div`
    color: ${({ theme }) => theme.colors.Neutral["60"]};
`
export default AgendaTemplateItem;