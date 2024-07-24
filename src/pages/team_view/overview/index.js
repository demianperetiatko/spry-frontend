import React, {useEffect, useState} from "react";
import styled from "styled-components";

import {SelectWithSearch, Select} from "components/forms";

import {formatDate} from "utils/date";

import InfosContainer from "./InfosContainer";
import PlotsContainer from "./PlotsContainer";
import {getRequest} from "utils/api";

function transformData(inputArray) {
    return inputArray.map(item => ({
        value: item.id,
        label: item.email
    }));
}

const OverviewPage = () => {
    const [val, setVal] = useState("");

    const [periodValue, setPeriodValue] = useState("current_month");

    const [typeView, setTypeView] = useState("week")

    const user = "";
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');


    const periodOptions = [
        {value: "current_month", label: "Current month"},
        {value: "next_30_days", label: "Next 30 days"},
        {value: "last_30_days", label: "Last 30 days"},
    ]
    const viewOptions = [
        {value: "week", label: "Weekly view"},
        {value: "day", label: "Daily view"},
    ]

    const [optionsInput, setOptionsInput] = useState([])

    const handleChange = (value) => {
        setVal(value);
    }

    const handleTeamChange = (value) => {
        setTypeView(value)
    }

    const handleChangeSelectPeriod = (value) => {
        setPeriodValue(value);
    }
    useEffect(()=>{
        console.log(val)
    },[val])

    useEffect(() => {
        let start, end;
        switch (periodValue) {
            case 'current_month':
                start = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
                end = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);
                break;
            case 'next_30_days':
                start = new Date();
                end = new Date();
                end.setDate(start.getDate() + 30);
                break;
            case 'last_30_days':
                end = new Date();
                start = new Date();
                start.setDate(end.getDate() - 30);
                break;
            default:
                start = '';
                end = '';
                break;
        }
        setStartDate(formatDate(start));
        setEndDate(formatDate(end));
    }, [periodValue])

    useEffect(() => {
        const fetchData = async () => {
            try {
                const result = await getRequest("/team/");
                if (result) {
                    setOptionsInput(transformData(result));
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, [])
    return (
        <MainContainer>
            <DropdDownsMenu>
                <SelectWithSearch value={val} onChange={handleChange} placeholder="Whole team" options={optionsInput}/>
                <div style={{display: "flex", flexDirection: "row", gap: "16px"}}>
                    <Select value={periodValue} options={periodOptions} optional={false}
                            onChange={handleChangeSelectPeriod}/>
                    <Select value={typeView} options={viewOptions} optional={false} onChange={handleTeamChange}/>
                </div>
            </DropdDownsMenu>
            <InfosContainer user={user} start_date={startDate} end_date={endDate} type_view={typeView}/>
            <PlotsContainer user={user} start_date={startDate} end_date={endDate} type_view={typeView}/>
        </MainContainer>
    )
};

export default OverviewPage;

const MainContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 32px;
`

const DropdDownsMenu = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
`;


