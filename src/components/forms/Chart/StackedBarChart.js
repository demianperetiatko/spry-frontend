import React from 'react';
import styled from 'styled-components';
import {colors} from "styles/colors";
import {Helper} from "styles/Typography";
import {BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip} from 'recharts';

function CustomTooltip({payload, label, active}) {
    if (active && payload && payload.length) {
        return (
            <TooltipContainer>
            </TooltipContainer>
        );
    }

    return null;
}

const CustomCursor = ({x, y, width, height}) => {
    const midX = x + width / 2;
    return (
        <g>
            <line
                x1={midX}
                y1={y}
                x2={midX}
                y2={y + height}
                stroke={colors.Neutral[30]}
                strokeWidth={1}
            />
        </g>
    );
};


const StackedBarChart = ({name, plotData, xAxisKey, barConfigs}) => {
    return (
        <ChartContainer>
            <ChartHeader>
                <ChartTitle>{name}</ChartTitle>
                <LegendContainer>
                    {barConfigs.map((config, index) => (
                        <LegendEntry key={index}>
                            <LegendColorBox color={config.fill}/>
                            <Helper>{config.dataKey}</Helper>
                        </LegendEntry>
                    ))}
                </LegendContainer>
            </ChartHeader>
            <ResponsiveContainer width="100%" height={234}>
                <BarChart data={plotData} margin={{top: 8, right: 20, left: -10, bottom: 24}}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                    <XAxis
                        dataKey={xAxisKey}
                        tick={{fontSize: 12, fontFamily: 'Roboto', fill: colors['Neutral'][50]}}
                    />
                    <YAxis
                        tick={{fontSize: 12, fontFamily: 'Roboto', fill: colors['Neutral'][50]}}
                        interval={0}
                        tickCount={6}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={<CustomCursor />} />
                    {barConfigs.map((config, index) => (
                        <Bar
                            key={index}
                            dataKey={config.dataKey}
                            stackId="a"
                            fill={config.fill}
                            barSize={17}
                        />
                    ))}
                </BarChart>
            </ResponsiveContainer>
        </ChartContainer>
    );
}

const TooltipContainer = styled.div``;

const ChartContainer = styled.div`
    width: 100%;
    border-radius: 8px;
    border: 1px solid ${({theme}) => theme.colors.Neutral["30"]};
`;

const ChartHeader = styled.div`
    padding: 16px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const ChartTitle = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

const LegendContainer = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
`;

const LegendEntry = styled.div`
    display: flex;
    margin: 0 0 0 16px;
    align-items: center;
`;

const LegendColorBox = styled.div`
    width: 12px;
    height: 12px;
    border-radius: 10px;
    background-color: ${props => props.color};
    margin-right: 5px;
`;

export default StackedBarChart;
