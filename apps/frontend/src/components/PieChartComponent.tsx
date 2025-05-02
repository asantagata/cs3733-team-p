import React, {FC, PureComponent, useState} from 'react';
import {PieChart, Pie, Sector, ResponsiveContainer, Cell, Legend, Label, Tooltip} from 'recharts';
// import {getStoredColor} from 'apps/frontend/src/colorUtils.ts'
import {ActiveShape} from "recharts/types/util/types";



export interface renderProps {
    data: {name : string, value: number}[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const PieChartComponent: FC<renderProps> = ({
    data,
}) => {

    return (
        <PieChart width={300} height={300} margin={{top: 5, left: 10, right: 10, bottom: 5}}>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
            >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip />
            <Legend />
        </PieChart>
    );
}

export default PieChartComponent;
