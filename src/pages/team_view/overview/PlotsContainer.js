import styled from "styled-components";
import {useEffect, useState} from "react";
import {StackedBarChart, Icon} from "components/forms";
import {getRequest} from "utils/api";
import {Body1} from "styles/Typography";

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

    const barConfig = [
        {dataKey: 'Recurring', fill: '#0088FE'},
        {dataKey: 'One-time', fill: '#00C49F'},
    ];

    const plotName = (
        <>
            <Body1>Meetings Cost</Body1>
            <LabelIcon><Icon type="dollar-icon" size={20}/></LabelIcon>
        </>
    )

    return (
        <Container>
            <StackedBarChart name={plotName} plotData={plotData} xAxisKey="Date" barConfigs={barConfig}/>
            <StackedBarChart name={plotName} plotData={plotData} xAxisKey="Date" barConfigs={barConfig}/>
            <StackedBarChart name={plotName} plotData={plotData} xAxisKey="Date" barConfigs={barConfig}/>
            <StackedBarChart name={plotName} plotData={plotData} xAxisKey="Date" barConfigs={barConfig}/>
        </Container>
    );
};

const Container = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(564px, 1fr));
    gap: 24px;
`;

const LabelIcon = styled.div`
    margin-left: 8px;
`
export default PlotsContainer;


