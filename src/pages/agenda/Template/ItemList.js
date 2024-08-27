import Item from "./Item";
import ItemCreate from "./ItemCreate";
import styled from "styled-components";

const ItemList = () => {
    return (
        <ContainerAgendas>
            <Item name="[Template name]"
                  description="Display text from the template in the same way how it works in message preview in Gmail "/>
            <Item name="[Template name]"
                  description="Display text from the template in the same way how it works in message preview in Gmail "/>
            <Item name="[Template name]"
                  description="Display text from the template in the same way how it works in message preview in Gmail "/>
            <Item name="[Template name]"
                  description="Display text from the template in the same way how it works in message preview in Gmail "/>
            <ItemCreate/>
        </ContainerAgendas>
    )
}

const ContainerAgendas = styled.div`
    display: inline-flex;
    flex-wrap: wrap;
    gap: 20px;
    max-width: 880px;
    flex-direction: row;
    justify-content: center;
`;


export default ItemList