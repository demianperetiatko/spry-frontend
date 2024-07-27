import React from 'react';
import styled from 'styled-components';
import {Icon} from "components/forms";
import {Body1Medium} from "styles/Typography";
import {colors} from "styles/colors";
import {Chart} from "react-google-charts";


const ChartBar = ({name, plotData, colorBars}) => {
  const options = {
    isStacked: true,
    colors: colorBars,
    bar: { groupWidth: '20%' },
    chartArea: { width: '70%', height: "80%" },
    hAxis: {
        textStyle: {
            color: colors['Neutral'][50],
            fontSize: 12,
            fontName: 'Roboto'
        },
    },
    vAxis: {
        textStyle: {
            color: colors['Neutral'][50],
            fontSize: 12,
            fontName: 'Roboto'
        },
    },
      legend: {position: "top", alignment:"end"},
};

    return (
        <>
            <MainContainer>
                {plotData && (
                    <>
                    <TitleLegendContainer>
                            <div style={{display: "flex", alignItems: "center", gap: "8px", paddingLeft: "20px"}}>
                                <Body1Styled>
                                    {name}
                                </Body1Styled>
                                <Icon type="dollar-icon"/>
                            </div>
                        </TitleLegendContainer>
                        <StyledChart
                            chartType={"ColumnChart"}
                            width="100%"
                            height="100%"
                            data={plotData}
                            options={options}
                        />
                    </>

                )}
            </MainContainer>
        </>
    );
}


const Body1Styled = styled(Body1Medium) `
  display: flex;
  align-items: center;
  justify-content: center;
`;

const TitleLegendContainer = styled.div`
  display: flex;
  padding: 20px;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const MainContainer = styled.div`
  width: 100%;
  height: 322px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.Neutral["30"]};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
`;

const StyledChart = styled(Chart)`
  width: 100%;
  height: 100%;
  box-sizing: border-box; 
  padding: 0;
  margin: 0;
`;

export default ChartBar;