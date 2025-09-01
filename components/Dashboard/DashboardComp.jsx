import React, { useState, useEffect } from "react";
import { Box, Button, Grid, Paper, Typography } from "@mui/material";
import {
    FilterList as FilterListIcon,
    CorporateFare as CorporateFareIcon,
    PersonOutline as PersonOutlineIcon,
    ReceiptOutlined as ReceiptOutlinedIcon,
    GroupsOutlined as GroupsOutlinedIcon,
    DescriptionOutlined as DescriptionOutlinedIcon,
} from "@mui/icons-material";

import FiltersPopover from "./FiltersPopover";
import { GetAPI } from "../../apiservices/ApiServices";

const MetricCard = ({ icon, value, title, color, children, ...rest }) => (
    <Paper
        variant="outlined"
        sx={{
            p: 2.5,
            minHeight: "120px",
            borderRadius: 3,
            borderColor: "#e0e0e0",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            textAlign: "left",
            bgcolor: "#FBFBFB",
            cursor: rest.onClick ? "pointer" : "default",
            transition: "all 0.2s ease-in-out",
            "&:hover": rest.onClick ? { borderColor: "#F04F2A", boxShadow: "0 4px 12px rgba(0,0,0,0.08)" } : {},
        }}
        {...rest}
    >
        {children ? (
            children
        ) : (
            <>
                <Box sx={{ color, display: "flex", justifyContent: "flex-start", mb: 2 }}>
                    {React.cloneElement(icon, { sx: { fontSize: "28px" } })}
                </Box>
                <Box>
                    <Typography variant="h4" component="p" fontWeight="600">{value}</Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>{title}</Typography>
                </Box>
            </>
        )}
    </Paper>
);

const DashboardPage = () => {
    const ORANGE_ACCENT = "#F04F2A";
    const [filterAnchorEl, setFilterAnchorEl] = useState(null);
    const [dashboardData, setDashboardData] = useState(null);

    useEffect(() => {
        GetAPI('/dashboard', (response) => {
            console.log("Dashboard API response:", response);
            if (response.success) {
                setDashboardData(response.data);
            } else {
                console.error("Failed to fetch dashboard data:", response.message);
            }
        });
    }, []);

    const handleFilterClick = (event) => setFilterAnchorEl(event.currentTarget);
    const handleFilterClose = () => setFilterAnchorEl(null);
    const isFilterOpen = Boolean(filterAnchorEl);

    const metricsData = [
        { id: 1, icon: <CorporateFareIcon />, value: dashboardData?.totalInstitutions ?? '-', title: "Total Institutions" },
        { id: 2, icon: <PersonOutlineIcon />, value: dashboardData?.totalRegistered ?? '-', title: "Total Registered"},
        { id: 3, icon: <ReceiptOutlinedIcon />, value: `${dashboardData?.totalPaymentReceived ?? '0.00'}`, title: "Payment Received" },
        { id: 4, custom: true },
        { id: 5, icon: <GroupsOutlinedIcon />, value: dashboardData?.todayRegistrations || 0, title: "Total Registrations Today" },
        { id: 6, icon: <DescriptionOutlinedIcon />, value: dashboardData?.yesterdayRegistrations || 0, title: "Total Registrations Yesterday" },
    ];

    return (
        <Paper
            elevation={0}
            variant="outlined"
            sx={{ borderColor: "#e0e0e0", borderRadius: 4, backgroundColor: "#F4F4F4", mt: 2 }}
        >
            <Box sx={{ p: 3 }}>
                <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
                    {/* <Button
                        variant="contained"
                        startIcon={<FilterListIcon />}
                        onClick={handleFilterClick}
                        sx={{ textTransform: "none", borderRadius: 2, px: 2, bgcolor: ORANGE_ACCENT, color: "#fff" }}
                    >
                        Filters
                    </Button> */}
                </Box>

                <Grid container spacing={2.5} sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 2.5 }}>
                    {metricsData.map((metric) => (
                        <Grid item key={metric.id}>
                            {metric.custom ? (
                                <MetricCard>
                                    <Typography variant="body1" fontWeight="600" sx={{ mb: 1.5, textAlign: "left" }}>
                                        Registered Candidates Through:
                                    </Typography>
                                    <Box sx={{ textAlign: "left" }}>
                                        <Typography variant="body1">
                                            Partners:{" "}
                                            <Typography component="span" sx={{ color: ORANGE_ACCENT, fontWeight: "bold" }}>
                                                {dashboardData?.partnerRegistrations ?? '-'}
                                            </Typography>
                                        </Typography>
                                    </Box>
                                </MetricCard>
                            ) : (
                                <MetricCard
                                    icon={metric.icon}
                                    value={metric.value}
                                    title={metric.title}
                                    color={ORANGE_ACCENT}
                                    onClick={metric.onClick || undefined}
                                />
                            )}
                        </Grid>
                    ))}
                </Grid>
            </Box>
            <FiltersPopover open={isFilterOpen} anchorEl={filterAnchorEl} onClose={handleFilterClose} />
        </Paper>
    );
};

export default DashboardPage;
