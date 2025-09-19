import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import General from "./../../mui_charts/account_links/general/General"
import Billing from "./../../mui_charts/account_links/billing/Billing"
import Team from "./../../mui_charts/account_links/team/Team"
import Notification from '../account_links/notification/Notification';
import Security from '../account_links/security/Security';




function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="General" {...a11yProps(0)} sx={{ fontSize: "12px" }} />
          <Tab label="Billing" {...a11yProps(1)} sx={{ fontSize: "12px" }} />
          <Tab label="Team" {...a11yProps(2)} sx={{ fontSize: "12px" }} />
          <Tab label="Notifications" {...a11yProps(3)} sx={{ fontSize: "12px" }} />
          <Tab label="Security" {...a11yProps(4)} sx={{ fontSize: "12px" }} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        
        <General />

      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        
        <Billing />

      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        
        <Team />

      </CustomTabPanel>

      <CustomTabPanel value={value} index={3}>
        
        <Notification />

      </CustomTabPanel>

      <CustomTabPanel value={value} index={4}>

        <Security />

      </CustomTabPanel>

    </Box>
  );
}
