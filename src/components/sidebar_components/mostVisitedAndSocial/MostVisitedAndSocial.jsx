import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow
} from '@mui/material';
import { PieChart, Pie, Cell, Legend } from 'recharts';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';

const pageData = [
  { path: '/', visitors: 95847, unique: 8584, bounce: '16%' },
  { path: '/auth/login', visitors: 7500, unique: 648, bounce: '5%' },
  { path: '/dashboard', visitors: 85406, unique: 568, bounce: '2%' },
  { path: '/blog/top-5-react-frameworks', visitors: 75050, unique: 12322, bounce: '12%' },
  { path: '/blog/understand-programming-principles', visitors: 68003, unique: 11645, bounce: '10%' },
  { path: '/blog/design-patterns', visitors: 49510, unique: 10259, bounce: '8%' },
];

const socialMediaData = [
  { name: 'Linkedin', value: 45 },
  { name: 'Instagram', value: 35 },
  { name: 'Facebook', value: 20 },
];

const COLORS = ['#7c7cfc', '#00C49F', '#FFA500'];

const MostVisitedAndSocial = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 3,
        width: '100%',
      }}
    >
      {/* Most Visited Pages */}
      <Paper
        elevation={3}
        sx={{
          flex: '1 1 65%',
          minWidth: '300px',
          p: 3,
          boxSizing: 'border-box',
        }}
      >
        <Typography variant="h6" gutterBottom>
          Most Visited Pages
        </Typography>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell><strong>PAGE NAME</strong></TableCell>
              <TableCell align="right"><strong>VISITORS</strong></TableCell>
              <TableCell align="right"><strong>UNIQUE PAGE VISITS</strong></TableCell>
              <TableCell align="right"><strong>BOUNCE RATE</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {pageData.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <OpenInNewIcon fontSize="small" />
                    {row.path}
                  </Box>
                </TableCell>
                <TableCell align="right">{row.visitors.toLocaleString()}</TableCell>
                <TableCell align="right">{row.unique.toLocaleString()}</TableCell>
                <TableCell align="right">{row.bounce}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>

      {/* Social Media Sources */}
      <Paper
        elevation={3}
        sx={{
          flex: '1 1 30%',
          minWidth: '250px',
          p: 3,
          boxSizing: 'border-box',
          textAlign: 'center',
        }}
      >
        <Typography variant="h6" gutterBottom>
          Social Media Sources
        </Typography>
        <PieChart width={200} height={200}>
          <Pie
            data={socialMediaData}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={70}
            paddingAngle={3}
            dataKey="value"
          >
            {socialMediaData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </Paper>
    </Box>
  );
};

export default MostVisitedAndSocial;
