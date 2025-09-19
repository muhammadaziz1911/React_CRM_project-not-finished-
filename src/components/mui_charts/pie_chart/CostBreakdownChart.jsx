// components/CostBreakdownChart.jsx

import React from 'react';
import { PieChart, Pie, Cell, Legend, Tooltip } from 'recharts';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';

const data = [
  { name: 'Strategy', value: 14859, color: '#E0E0E0' },
  { name: 'Outsourcing', value: 35690, color: '#00BCD4' },
  { name: 'Marketing', value: 45120, color: '#7E57C2' },
  { name: 'Other', value: 25486, color: '#FFA726' },
];

const CostBreakdownChart = () => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Typography variant="h6" gutterBottom>
        Cost Breakdown
      </Typography>
      <Typography variant="body2" sx={{ color: 'gray', marginBottom: 2 }}>
        Based on selected period
      </Typography>

      <PieChart width={250} height={170}>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={80}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>

      <Box sx={{ width: '100%', maxWidth: 300 }}>
        <List dense>
          {data.map((item, index) => (
            <ListItem key={index}>
              <Box sx={{
                width: 12,
                height: 12,
                backgroundColor: item.color,
                borderRadius: '50%',
                marginRight: 1.5,
                marginLeft: 4.2,
              }} />
              <ListItemText primary={item.name} secondary={`$${item.value.toLocaleString()}`} />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default CostBreakdownChart;
