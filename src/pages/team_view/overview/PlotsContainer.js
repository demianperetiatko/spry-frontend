import styled from "styled-components";
import {useEffect, useState} from "react";
import {StackedBarChart, Icon} from "components/forms";
import {getRequest} from "utils/api";
import {formatDate} from "utils/date";
import {Body1} from "styles/Typography";
import {colors} from "styles/colors";

const PlotsContainer = ({selMember, startDate, endDate, typeView}) => {
    const [plotData, setPlotData] = useState("");
    const [activeLabel, setActiveLabel] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            const params = {
                start_date: startDate,
                end_date: endDate,
                type: typeView,
            }
            try {
                const result = await getRequest("/team/chart/", params);
                setPlotData(result.data);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();

    }, [selMember, startDate, endDate, typeView])

    useEffect(() => {
        const findActiveLabel = () => {
            const today = new Date();
            const start = new Date(startDate);
            const end = new Date(endDate);
            let activeEntry;
            if (typeView === "week") {
                const weekStart = start;
                const weekEnd = new Date(start);
                weekEnd.setDate(weekEnd.getDate() + 6);
                if (today >= weekStart && today <= weekEnd) {
                    activeEntry = `${formatDate(weekStart, "MMM dd")} - ${formatDate(weekEnd, "MMM dd")}`;
                }
            } else if (typeView === "day") {
                // Check if today is within the daily range
                if (today >= start && today <= end) {
                    activeEntry = formatDate(today, "MMM dd");
                }
            }
            setActiveLabel(activeEntry || "");
        };
        findActiveLabel();
    }, [startDate, endDate, typeView]);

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
                             activeXAxisLabel={activeLabel}/>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={activeLabel}/>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={activeLabel}/>
            <StackedBarChart title={plotName} data={plotData} xAxisKey="Date" bars={barConfig}
                             activeXAxisLabel={activeLabel}/>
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


