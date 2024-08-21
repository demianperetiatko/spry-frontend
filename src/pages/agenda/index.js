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


export const ContentHeader = styled.div`
    padding: 16px 32px 16px 32px;
    border-bottom: 1px solid ${({theme}) => theme.colors.Neutral["30"]};
`
export const ContentMain = styled.div`
    flex: 1;
    padding: 32px;
`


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