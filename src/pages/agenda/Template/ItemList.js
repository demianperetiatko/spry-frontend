import React from "react";
import Item from "./Item";
import ItemCreate from "./ItemCreate";
import styled from "styled-components";

const itemsData = [
    {
        name: "[Template name]",
        description: "Display text from the template in the same way how it works in message preview in Gmail"
    },
    {
        name: "[Template name]",
        description: "Display text from the template in the same way how it works in message preview in Gmail"
    },
    {
        name: "[Template name]",
        description: "Display text from the template in the same way how it works in message preview in Gmail"
    },
    {
        name: "[Template name]",
        description: "Display text from the template in the same way how it works in message preview in Gmail"
    }
];

const ItemList = () => {
    return (
        <ContainerAgendas>
            {itemsData.map((item, index) => (
                <Item
                    key={index}
                    name={item.name}
                    description={item.description}
                />
            ))}
            <ItemCreate />
        </ContainerAgendas>
    );
};

const ContainerAgendas = styled.div`
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    max-width: 880px;
`;


export default ItemList