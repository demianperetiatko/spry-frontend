import React from "react";
import {Outlet} from "react-router-dom";
import {Tabs} from "components/navigation";
import {ContentHeader, ContentMain} from "./Container";
const TeamLayout = () => {
    const tabs = [
        {label: "Overview", linkTo: "/team_view/overview"},
        {label: "Insights", linkTo: "/team_view/insights"},
    ]
    return (
        <>
            <ContentHeader>
                <Tabs tabs={tabs}/>
            </ContentHeader>
            <ContentMain>
                <Outlet/>
            </ContentMain>
        </>
    );
};

export default TeamLayout;
