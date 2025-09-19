import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { ArrowDropUp, ArrowDropDown } from "@mui/icons-material";

const btcData = [
  { value: 4 }, { value: 5 }, { value: 4.5 }, { value: 5.5 }, { value: 4 }, { value: 6 }, { value: 5.5 }, { value: 5.8 }, { value: 9.5 }, { value: 6 }, { value: 7 }, { value: 3 }, { value: 8.5 }, { value: 10.5 }, { value: 9 }, { value: 7.5 }, { value: 9 }, { value: 10.5 }, { value: 10 }, { value: 7 }, { value: 12 }, { value: 10 }, { value: 13 }, { value: 14 }, { value: 15 }, { value: 14.5 }, { value: 14 }, { value: 15 }, { value: 16 }, { value: 17 },{ value: 15.5 }, { value: 17 }, { value: 17 }, { value: 18 }, { value: 16 }, { value: 19 }
];

const ethData = [
  
  { value: 4 }, { value: 5 }, { value: 0.1 }, { value: 2 }, { value: 3 }, { value: 6 }, { value: 5.5 }, { value: 5.8 }, { value: 9.5 }, { value: 6 }, { value: 7 }, { value: 3 }, { value: 8.5 }, { value: 10.5 }, { value: 9 }, { value: 7.5 }, { value: 9 }, { value: 10.5 }, { value: 10 }, { value: 7 }, { value: 16 }, { value: 14 }, { value: 14.5 }, { value: 12 }, { value: 15 }, { value: 14.5 }, { value: 14 }, { value: 15 }, { value: 16 }, { value: 17 },{ value: 15.5 }, { value: 17 }, { value: 17 }, { value: 18 }, { value: 16 }, { value: 19 }
];

const CryptoCard = ({ amount, currency, usdValue, data, color, change, icon }) => {
  const isPositive = change > 0;

  return (
    <Card sx={{ flex: 1, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        {/* Amount */}
        <Typography variant="h6" fontWeight="bold">
          {amount} {currency}
        </Typography>
        {/* USD Value */}
        <Typography variant="body2" color="text.secondary">
          ${usdValue.toLocaleString()}
        </Typography>

        {/* Chart */}
        <Box sx={{ width: "100%", height: 80, mt: 1 }}>
          <ResponsiveContainer>
            <LineChart data={data}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>

        {/* Bottom Row */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
          {/* Icon */}
          <Box sx={{ width: 24, height: 24 }}>{icon}</Box>
          <Typography variant="body2" fontWeight="bold">
            {currency}/USD
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", color: isPositive ? "green" : "red" }}>
            {isPositive ? <ArrowDropUp /> : <ArrowDropDown />}
            <Typography variant="body2">
              {change}%
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default function CryptoCards() {
  return (
    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
      <CryptoCard
        amount="0.7568"
        currency="BTC"
        usdValue={16213.20}
        data={btcData}
        color="#6366F1"
        change={0.56}
        icon={<img src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Bitcoin.svg/800px-Bitcoin.svg.png" alt="BTC" width="24" />}
      />
      <CryptoCard
        amount="2.0435"
        currency="ETH"
        usdValue={9626.80}
        data={ethData}
        color="#06B6D4"
        change={-0.32}
        icon={<img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScMZeNuWDY0IQ9Lcb3er5apIpN7qDhB864sg&s" alt="ETH" width="24" />}
      />
    </Box>
  );
}
