import { Input, Select } from "components/forms";
import React, { useState } from "react";
import styled from "styled-components";
import InfosContainer from "./InfosContainer";
import PlotsContainer from "./PlotsContainer";


const OverviewPage = () => {
    const [val, setVal] = useState("Whole team");

    const [periodValue, setPeriodValue] = useState("Current month");

    const [teamValue, setTeamValue] = useState("Weekly view")

    const user="";
    const start_date= "";
    const end_date= "";
    const type_view="";



    const selectOptions = [
        {value: 1, label: "Current month"},
        {value: 2, label: "Next 30 days"},
        {value: 3, label: "Last 30 days"},
    ]

    const options = [
        {value: 1, label: "Weekly view"},
        {value: 2, label: "Daily view"},
    ]

    const optionsInput = [
        {value: 1, label: "Whole team"},
    ]

    const handleChange = (value) => {
        setVal(value.label);
    }

    const handleTeamChange = (value) => {
        setTeamValue(value.label)
    }

    const handleChangeSelectPeriod = (value) => {
        setPeriodValue(value.label);
    }

    return (
        <div style={{width: "95%", justifyContent: "center", paddingTop: "32px", display: "flex", flexDirection: "column", gap: "32px"}}>
            <DropdDownsMenu>
                <Input value={val} onChange={handleChange} placeholder="Type here" searchIcon="small_search" options={optionsInput} useDropDown={true}
                dropDownShowIcon="arrow-down-s-line" dropwDownHideIcon="arrow-up-s-line" clearInputIcon="close-line"/>
                <div style={{display: "flex", flexDirection: "row", gap: "16px"}}>
                    <Select value={periodValue} options={selectOptions} optional={false} onChange={handleChangeSelectPeriod} size="medium"/>
                    <Select value={teamValue} options={options} optional={false} onChange={handleTeamChange} size="small"/>
                </div>
            </DropdDownsMenu>
            <InfosContainer user={user} start_date={start_date} end_date={end_date} type_view={type_view} />
            <PlotsContainer user={user} start_date={start_date} end_date={end_date} type_view={type_view} />
        </div>
    )
};

export default OverviewPage;


const DropdDownsMenu = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: space-between;
`;


