import {Heading2, Heading3} from "styles/Typography";
import styled from "styled-components";
import ItemList from "./Template/ItemList";
import MeetingList from "./Meeting/List";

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
                 <HeaderContent>
                    <Heading3>Meetings without agenda</Heading3>
                </HeaderContent>
                <MainContent>
                    <MeetingList/>
                </MainContent>
            </MeetingContent>
        </PageContainer>
    )
};

const PageContainer = styled.div`
    display: flex;
    height: 100vh;
    overflow: hidden;
`;

const AgendaContent = styled.div`
    flex: 1;
`;

const MeetingContent = styled.div`
    width: auto;
    background-color: ${({theme}) => theme.colors.Neutral["15"]};

`;

const HeaderContent = styled.div`
    height: 24px;
    padding: 16px 32px;
    border-bottom: 1px solid ${({theme}) => theme.colors.Neutral["30"]};
`;

const MainContent = styled.div`
    flex: 1;
    overflow-y: auto;
    height: calc(100% - 121px);
    padding: 32px;
`;

export default AgendaPage;
