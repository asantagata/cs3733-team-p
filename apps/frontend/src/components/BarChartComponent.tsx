import React, {FC} from 'react';
import { BarChart, Bar, Rectangle, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export interface renderProps {
    data: {name : string, value: number}[];
}

const BarChartComponent: FC<renderProps> = ({
        data,
    }) => {

    return (
        <BarChart
            width={1000}
            height={600}
            data={data}
            margin={{
                top: 25,
                right: 10,
                left: 10,
                bottom: 0,
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" padding={"no-gap"} tickCount={7}/>
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" fill="#006ca6"/>
        </BarChart>
    );
}

export default BarChartComponent;

