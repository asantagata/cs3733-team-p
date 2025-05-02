import React, {FC, PureComponent, useState} from 'react';
import { PieChart, Pie, Sector, ResponsiveContainer } from 'recharts';
// import {getStoredColor} from 'apps/frontend/src/colorUtils.ts'
import {ActiveShape} from "recharts/types/util/types";
import {PieSectorDataItem} from "recharts/types/polar/Pie";


interface renderProps {
    fill: string;
    value: number;
    payload: {name : string, value: number}[];
    percent: number;
}

const [dataPayload, setDataPayload] = useState<renderProps['payload']>([]);

const renderActiveShape = (
    {
        fill,
        value,
        payload,
        percent,
    }: renderProps) => {
    const RADIAN = Math.PI / 180;
    const sin = Math.sin(-RADIAN * 90);
    const cos = Math.cos(-RADIAN * 90);
    const sx = (1/2) + (120 + 10) * cos;
    const sy = (1/2) + (120 + 10) * sin;
    const mx = (1/2) + (120 + 30) * cos;
    const my = (1/2) + (120 + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';
    setDataPayload(payload);

    return (
        <g>
            {payload.map((x) => (<text x={(1/2)} y={(1/2)} dy={8} textAnchor="middle" fill={fill}>{x.name}</text>))}

            <Sector
                cx={(1/2)}
                cy={(1/2)}
                innerRadius={80}
                outerRadius={120}
                startAngle={0}
                endAngle={0}
                fill={fill}
            />
            <Sector
                cx={(1/2)}
                cy={(1/2)}
                startAngle={0}
                endAngle={0}
                innerRadius={120 + 6}
                outerRadius={120 + 10}
                fill={fill}
            />
            <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" />
            <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
            <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#333">{`${value} Requests`}</text>
            <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="#999">
                {`(Rate ${(percent * 100).toFixed(2)}%)`}
            </text>
        </g>
    );
};

// interface Props {
//     fill: string;
//     value: number;
//     payload: {name : string, value: number}[];
//     percent: number;
// }

export default class Example extends PureComponent {
    static demoUrl = 'https://codesandbox.io/s/pie-chart-with-customized-active-shape-y93si';

    state = {
        activeIndex: 0,
    };

    onPieEnter = (_, index) => {
        this.setState({
            activeIndex: index,
        });
    };

    render() {
        return (
                <PieChart width={600} height={600}>
                    <Pie
                        activeIndex={this.state.activeIndex}
                        activeShape={renderActiveShape as ActiveShape<PieSectorDataItem>}
                        data={dataPayload}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        fill="#006ca6"
                        dataKey="value"
                        onMouseEnter={this.onPieEnter}
                    />
                </PieChart>
        );
    }
}
