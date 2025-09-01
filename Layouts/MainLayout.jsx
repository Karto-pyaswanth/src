// src/Layouts/MainLayout.js (UPDATED)

import { Box } from "@mui/material";
import { Outlet } from "react-router-dom"; // 1. Import Outlet
import HeaderLayout from "../components/HeaderComp/Header";

// 2. Remove `children` from the props
const MainLayout = () => {
  return (
    <Box
      sx={{
        bgcolor: "#f5f5f5",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <HeaderLayout />
      <Box
        sx={{
          p: 3,
          flexGrow: 1,
          overflow: "auto",
        }}
      >
        {/* 3. Render <Outlet /> here instead of children */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;