import styled from "styled-components";
import MeetingCard from "./Card";

const MeetingList = () => {
    return (
        <ContainerAgendas>
            <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            />
             <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            />
             <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            />
             <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            /> <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            /> <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            /> <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            /> <MeetingCard
                title="[Meeting name name name name name]"
                description="description"
            />
        </ContainerAgendas>
    )
}

const ContainerAgendas = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
`;


export default MeetingList