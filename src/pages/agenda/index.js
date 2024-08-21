import {ContentHeader, ContentMain} from "components/layout/Container";
import {Heading2} from "styles/Typography";
import styled from "styled-components";
import AgendaTemplateItem from "./AgendaTemplateItem";
import AgendaCreateItem from "./AgendaCreateItem";

const AgendaPage = () => {
    return (
        <>
            <ContentHeader>
                <Heading2>Agenda</Heading2>
            </ContentHeader>
            <ContentMain>
                <Wrapper>
                <ContainerAgendas>
                    <AgendaTemplateItem name="[Template name]"
                                        description="Display text from the template in the same way how it works in message preview in Gmail "/>
                    <AgendaTemplateItem name="[Template name]"
                                        description="Display text from the template in the same way how it works in message preview in Gmail "/>
                    <AgendaTemplateItem name="[Template name]"
                                        description="Display text from the template in the same way how it works in message preview in Gmail "/>
                    <AgendaTemplateItem name="[Template name]"
                                        description="Display text from the template in the same way how it works in message preview in Gmail "/>
                     <AgendaCreateItem/>
                </ContainerAgendas>
                    </Wrapper>
            </ContentMain>
        </>
    )
};

const Wrapper = styled.div`
    display: flex;
    justify-content: center; 
    
`
const ContainerAgendas = styled.div`
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
`

export default AgendaPage;