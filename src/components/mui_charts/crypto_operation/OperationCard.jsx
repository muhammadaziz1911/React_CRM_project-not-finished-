import React, { useState } from "react";
import {
  Card,
  CardContent,
  Tabs,
  Tab,
  Box,
  TextField,
  Button,
  Typography,
  InputAdornment,
} from "@mui/material";
import { SwapVert } from "@mui/icons-material";

export default function OperationCard() {
  const [tab, setTab] = useState(0);

  const handleTabChange = (e, newValue) => {
    setTab(newValue);
  };

  return (
    <Card sx={{ maxWidth: 400, borderRadius: "20px", boxShadow: 3 }}>
      <CardContent>
        {/* Title */}
        <Typography variant="h6" sx={{ mb: 2 }}>
          Operation
        </Typography>

        {/* Tabs */}
        <Tabs value={tab} onChange={handleTabChange}>
          <Tab label="Buy" />
          <Tab label="Sell" />
        </Tabs>

        {/* From Input */}
        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            From
          </Typography>
          <TextField
            fullWidth
            value="0.4567"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/800px-Bitcoin.svg.png"
                    alt="btc"
                    width={20}
                  />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Swap Icon */}
        <Box sx={{ textAlign: "center", my: 2 }}>
          <SwapVert sx={{ fontSize: 28, color: "gray" }} />
        </Box>

        {/* To Input */}
        <Box>
          <Typography variant="body2" sx={{ mb: 1 }}>
            To
          </Typography>
          <TextField
            fullWidth
            value="5.9093"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <img
                    src="https://files.coinswitch.co/public/coins/eth.png"
                    alt="eth"
                    width={20}
                  />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Rate */}
        <Typography variant="body2" sx={{ mt: 2, color: "gray" }}>
          1 BTC = $20,024.90
        </Typography>

        {/* Action Button */}
        <Button
          fullWidth
          sx={{ mt: 3, borderRadius: "12px", p: 1.5 }}
          variant="contained"
          color="primary"
        >
          Buy Ethereum
        </Button>
      </CardContent>
    </Card>
  );
}
