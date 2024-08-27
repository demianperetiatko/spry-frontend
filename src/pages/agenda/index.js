import {Heading2, Heading3} from "styles/Typography";
import styled from "styled-components";
import ItemList from "./Template/ItemList";
import MeetingList from "./Meeting/List";
import {Button} from "components/forms"
import {useState} from "react";

const AgendaPage = () => {
    const [showMeeting, setShowMeeting] = useState(false);
    const handleShowMeeting = () => {
        setShowMeeting(!showMeeting);
    }

    return (
        <PageContainer>
            <AgendaContent>
                <HeaderContent>
                    <Heading2>Agenda</Heading2>
                    <LinksContainer>
                        <Button text="How it works?" type={'tertiary'}/>
                        {!showMeeting &&
                            <Button text="Meetings w/o agenda" type={'secondary'} onClick={handleShowMeeting}/>}
                        <Button icon="add-line" type={'primary'}/>
                    </LinksContainer>
                </HeaderContent>
                <MainContent>
                    <ItemList/>
                </MainContent>
            </AgendaContent>
            {showMeeting && <MeetingContent>
                <HeaderContent>
                    <Heading3>Meetings without agenda</Heading3>
                    <LinksContainer>
                        <Button icon="close-line" type='tertiary' onClick={handleShowMeeting}/>
                    </LinksContainer>
                </HeaderContent>
                <MainContent>
                    <MeetingList/>
                </MainContent>
            </MeetingContent>
            }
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
    display: flex;
    align-items: center;
    height: 24px;
    padding: 16px 32px;
    border-bottom: 1px solid ${({theme}) => theme.colors.Neutral["30"]};
    justify-content: space-between;
`;


const LinksContainer = styled.div`
    display: flex;
    align-items: center;
    gap: 16px;
`;
const MainContent = styled.div`
    flex: 1;
    overflow-y: auto;
    height: calc(100% - 121px);
    padding: 20px;
    text-align: center;
`;

export default AgendaPage;
