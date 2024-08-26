import { Heading2 } from "styles/Typography";
import styled from "styled-components";
import ItemList from "./Template/ItemList";

const AgendaPage = () => {
    return (
        <PageContainer>
            <AgendaContent>
                <HeaderContent>
                    <Heading2>Agenda</Heading2>
                </HeaderContent>
                <MainContent>
                    <ItemList/>
                </MainContent>
            </AgendaContent>
            <MeetingContent>
                <p>1234</p>
            </MeetingContent>
        </PageContainer>
    )
};

const PageContainer = styled.div`
    display: flex;
    height: 100%;
`;

const AgendaContent = styled.div`
    flex: 1;
`;

const MeetingContent = styled.div`
    width: 334px;
    overflow-y: auto;
    background-color: ${({theme}) => theme.colors.Neutral["15"]};
    
`;

const HeaderContent = styled.div`
    padding: 16px 32px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.Neutral["30"]};
`;

const MainContent = styled.div`
    flex: 1;
    overflow-y: auto;
    padding: 32px;
`;

export default AgendaPage;
