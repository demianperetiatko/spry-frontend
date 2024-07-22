import React, {useEffect, useState} from "react";
import styled from "styled-components";

import {Input, Select} from "components/forms";

import {formatDate} from "utils/date";

import InfosContainer from "./InfosContainer";
import PlotsContainer from "./PlotsContainer";


const OverviewPage = () => {
    const [val, setVal] = useState("Whole team");

    const [periodValue, setPeriodValue] = useState("current_month");

    const [typeView, setTypeView] = useState("week")

    const user = "";
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');


    const selectOptions = [
        {value: "current_month", label: "Current month"},
        {value: "next_30_days", label: "Next 30 days"},
        {value: "last_30_days", label: "Last 30 days"},
    ]

    const options = [
        {value: "week", label: "Weekly view"},
        {value: "day", label: "Daily view"},
    ]

    const optionsInput = [
        {value: 1, label: "Whole team"},
    ]

    const handleChange = (value) => {
        setVal(value);
    }

    const handleTeamChange = (value) => {
        setTypeView(value)
    }

    const handleChangeSelectPeriod = (value) => {
        setPeriodValue(value);
    }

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

    return (
        <div style={{
            width: "95%",
            justifyContent: "center",
            paddingTop: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "32px"
        }}>
            <DropdDownsMenu>
                <Input value={val} onChange={handleChange} placeholder="Type here" searchIcon="small_search"
                       options={optionsInput} useDropDown={true}
                       dropDownShowIcon="arrow-down-s-line" dropwDownHideIcon="arrow-up-s-line"
                       clearInputIcon="close-line"/>
                <div style={{display: "flex", flexDirection: "row", gap: "16px"}}>
                    <Select value={periodValue} options={selectOptions} optional={false}
                            onChange={handleChangeSelectPeriod}/>
                    <Select value={typeView} options={options} optional={false} onChange={handleTeamChange}/>
                </div>
            </DropdDownsMenu>
            <InfosContainer user={user} start_date={startDate} end_date={endDate} type_view={typeView}/>
            <PlotsContainer user={user} start_date={startDate} end_date={endDate} type_view={typeView}/>
        </div>
    )
};

export default OverviewPage;


const DropdDownsMenu = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
`;


