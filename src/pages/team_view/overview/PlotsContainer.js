import styled from "styled-components";
import {useEffect, useState} from "react";
import {ChartBar} from "components/forms";
import {getRequest} from "utils/api";

const PlotsContainer = ({selMember, startDate, endDate, typeView}) => {
    const [plotData, setPlotData] = useState("");
    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await getRequest("/team/chart/");
                setPlotData(result.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();

    }, [selMember, startDate, endDate, typeView])

    return (
        <Container>
            <ChartBar name={"Meetings Cost"} plotData={plotData} colorBars={['#165DFF', '#14C9C9']} />
            <ChartBar name={"Meetings Cost"} plotData={plotData} colorBars={['#165DFF', '#14C9C9']} />
            <ChartBar name={"Meetings Cost"} plotData={plotData} colorBars={['#165DFF', '#14C9C9']} />
            <ChartBar name={"Meetings Cost"} plotData={plotData} colorBars={['#165DFF', '#14C9C9']} />
        </Container>
    );
};


const Container = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(564px, 1fr));
    gap: 24px;
`;


export default PlotsContainer;


