import React from 'react';
import {
  Box,
  Typography,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  useMediaQuery
} from '@mui/material';

const trafficData = [
  { label: 'Source A', value: 40 },
  { label: 'Source B', value: 50 },
  { label: 'Source C', value: 35 },
  { label: 'Source D', value: 45 },
  { label: 'Source E', value: 42 },
  { label: 'Source F', value: 43 },
  { label: 'Source G', value: 44 },
];

const countryData = [
  { country: 'United States', value: 31200, seo: '40%' },
  { country: 'United Kingdom', value: 12700, seo: '47%' },
  { country: 'Russia', value: 10360, seo: '65%' },
  { country: 'Canada', value: 5749, seo: '23%' },
  { country: 'Germany', value: 2932, seo: '45%' },
  { country: 'Spain', value: 200, seo: '56%' },
];

const TrafficAndVisits = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        gap: 3,
        width: '100%',
        flexWrap: 'wrap',
      }}
    >
      {/* Traffic Sources */}
      <Paper
        elevation={3}
        sx={{
          flex: '1 1 48%',
          minWidth: isMobile ? '100%' : '300px',
          p: 3,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Traffic Sources
        </Typography>
        {trafficData.map((source, index) => (
          <Box key={index} mb={2}>
            <Typography variant="body2" sx={{ mb: 0.5 }}>
              {source.label}
            </Typography>
            <LinearProgress
              variant="determinate"
              value={source.value}
              sx={{
                height: 10,
                borderRadius: 5,
                backgroundColor: '#f0f0f0',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: '#7c7cfc',
                },
              }}
            />
          </Box>
        ))}
      </Paper>

      {/* Visits by Country */}
      <Paper
        elevation={3}
        sx={{
          flex: '1 1 48%',
          minWidth: isMobile ? '100%' : '300px',
          p: 3,
        }}
      >
        <Typography variant="h6" gutterBottom>
          Visits by Country
        </Typography>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell><strong>Country</strong></TableCell>
              <TableCell align="right"><strong>Value</strong></TableCell>
              <TableCell align="right"><strong>SEO</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {countryData.map((row, index) => (
              <TableRow key={index}>
                <TableCell>{row.country}</TableCell>
                <TableCell align="right">{row.value.toLocaleString()}</TableCell>
                <TableCell align="right">{row.seo}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
};

export default TrafficAndVisits;
