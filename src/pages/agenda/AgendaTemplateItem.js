import {Subheader1, Helper} from "styles/Typography";
import styled from "styled-components";
import {useState} from "react";
import {Button} from "components/forms";
const AgendaTemplateItem = ({name, description}) => {
     const [isHover, setIsHover] = useState(false);
    return (
        <ItemContainer
            onMouseEnter={() => setIsHover(true)}
            onMouseLeave={() => setIsHover(false)}
        >
            <ItemName>
                <Subheader1>{name}</Subheader1>
                {isHover && <Button icon="more-2-fill" type="secondary" size="small"/>}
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
    overflow-y: auto;
    &:hover{
        border: 1px solid ${({ theme }) => theme.colors.Neutral["50"]}
    }  
    background-color: ${({ theme }) => theme.colors.Neutral["15"]};
`

const ItemName = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    color: ${({ theme }) => theme.colors.Neutral["80"]};
    margin-bottom: 12px;
    height: 24px;
`;

const ItemDescription = styled.div`
    color: ${({ theme }) => theme.colors.Neutral["60"]};
`
export default AgendaTemplateItem;