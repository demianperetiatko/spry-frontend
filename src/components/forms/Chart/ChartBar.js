import React from 'react';
import styled from 'styled-components';
import {Icon} from "components/forms";
import {Body1Medium, Helper} from "styles/Typography";
import {Chart} from "react-google-charts";


const ChartBar = ({name, plotData}) => {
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
                            <div style={{paddingRight: "20px"}}>
                                <CustomLegend/>
                            </div>
                        </TitleLegendContainer>
                        <StyledChart
                            chartType={"ColumnChart"}
                            width="100%"
                            height="90%"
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

const MainContainer = styled.div`
  width: 100%;
  height: 322px;
  border-radius: 8px;
  border: 1px solid;
  box-sizing: border-box;
  border-color: ${({ theme }) => theme.colors.Neutral["30"]};
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const StyledChart = styled(Chart)`
  flex-grow: 1;
  width: 100%;
  height: 100%;
`;

const customLegendStyles = {
  display: 'flex',
  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
  marginTop: "10px",
};

const legendItemStyles = {
  display: 'flex',
  marginBottom: '20px',
  alignItems: 'center',
  marginRight: '20px',
};

const TitleLegendContainer = styled.div`
  display: flex;
  padding: 20px;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const colorBoxStyles = (color) => ({
  width: '12px',
  height: '12px',
  borderRadius: "10px",
  backgroundColor: color,
  marginRight: '5px',
});


const CustomLegend = () => (
  <div style={customLegendStyles}>
    <div style={legendItemStyles}>
      <div style={colorBoxStyles('#165DFF')}></div>
      <Helper>Recurring</Helper>
    </div>
    <div style={legendItemStyles}>
      <div style={colorBoxStyles('#14C9C9')}></div>
      <Helper>One-time</Helper>
    </div>
  </div>
);

const options = {
  isStacked: true,
  colors: ['#165DFF', '#14C9C9'],
  bar: { groupWidth: '20%' },
  chartArea: { width: '80%', height: "80%" },
  legend: { position: 'none' },
  titlePosition: 'none',
  hAxis: {
    textStyle: {
      color: '#919191',
      fontSize: 12,
      fontName: 'Roboto'
    },
  },
  vAxis: {
    textStyle: {
      color: '#919191',
      fontSize: 12,
      fontName: 'Roboto'
    },
  }
};


export default ChartBar;