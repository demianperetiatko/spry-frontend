import styled from "styled-components";
import {useEffect, useState} from "react";
import {StackedBarChart, Icon} from "components/forms";
import {getRequest} from "utils/api";
import {formatDate} from "utils/date";
import {Body1} from "styles/Typography";
import {colors} from "styles/colors";

const PlotsContainer = ({selMember, startDate, endDate, typeView}) => {
    const [plotData, setPlotData] = useState("");
    const today = formatDate(new Date(), "MMM dd")
    useEffect(() => {
        const fetchData = async () => {
            const params={
                start_date: startDate,
                end_date: endDate,
                type: typeView,
            }
            try {
                const result = await getRequest("/team/chart/",params);
                setPlotData(result.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();

    }, [selMember, startDate, endDate, typeView])

    const barConfig = [
        {dataKey: 'Recurring', fill: colors.Chart[1]},
        {dataKey: 'One-time', fill: colors.Chart[2]},
    ];

    const plotName = (
        <>
            <Body1>Meetings Cost</Body1>
            <LabelIcon><Icon type="dollar-icon" size={20}/></LabelIcon>
        </>
    )

    return (
        <Container>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={today}/>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={today}/>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={today}/>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={today}/>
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


