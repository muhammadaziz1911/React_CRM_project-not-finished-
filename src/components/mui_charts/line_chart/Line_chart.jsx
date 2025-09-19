import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';

const margin = { right: 24 };
const uData = [3400, 4400, 7000, 4100, 1300, 2500, 3490, 4400, 4250, 5800, 3500];
const pData = [2400, 1398, 2000, 5000, 9000, 4100, 2700, 2100, 3550, 2000, 4800];
const xLabels = [
  '20 Jan',
  '21 Jan',
  '22 Jan',
  '23 Jan',
  '24 Jan',
  '25 Jan',
  '26 Jan',
  '28 Jan',
  '29 Jan',
  '30 Jan',
  '31 Jan',
];

export default function SimpleLineChart() {
  return (
    <LineChart
      width={730}
      height={300}
      series={[
        { data: pData, label: 'pv' },
        { data: uData, label: 'uv' },
      ]}
      xAxis={[{ scaleType: 'point', data: xLabels }]}
      yAxis={[{ width: 50 }]}
      margin={margin}
    />
  );
}
