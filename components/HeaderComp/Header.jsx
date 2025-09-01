import React, { useState } from "react";
import {
  Box,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import PersonIcon from "@mui/icons-material/Person";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate, useLocation } from "react-router-dom";
import ariseLogo from "../../assets/images/ariselogo1.svg";

const HeaderLayout = () => {
  const ORANGE = "#F04F2A"; // updated to your requested orange
  const navigate = useNavigate();
  const location = useLocation();

  // ---- Profile menu ----
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const openProfile = Boolean(profileAnchorEl);

  const handleProfileMenuOpen = (event) =>
    setProfileAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setProfileAnchorEl(null);

  const handleProfileClick = () => {
    handleProfileMenuClose();
    navigate("/profile");
  };

  const handleSignOutClick = () => {
    handleProfileMenuClose();
    // logout logic
    navigate("/");
  };

  // ---- Nav dropdown menus ----
  const [navAnchorEl, setNavAnchorEl] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const handleNavMenuOpen = (event, menuName) => {
    setNavAnchorEl(event.currentTarget);
    setActiveMenu(menuName);
  };

  const handleNavMenuClose = () => {
    setNavAnchorEl(null);
    setActiveMenu(null);
  };

  const navLinks = [
    { title: "Dashboard", path: "/dashboard" },
    // {
    //   title: "Project Deck",
    //   path: "/project-deck",
    //   dropdown: true,
    //   children: [
    //     { title: "Programs", path: "/project-deck/all" },
    //     { title: "Evalution", path: "/project-deck/create" },
    //   ],
    // },
    // {
    //   title: "Masters",
    //   path: "/masters",
    //   dropdown: true,
    //   children: [
    //     { title: "Partner", path: "/masters/categories" },
    //     { title: "Institute", path: "/masters/subcategories" },
    //     { title: "Location", path: "/masters/settings" },
    //   ],
    // },
    // {
    //   title: "Participants",
    //   path: "/participants",
    //   dropdown: true,
    //   children: [
    //     { title: "Teams", path: "/participants/all" },
    //     { title: "Individual", path: "/participants/groups" },
    //   ],
    // },
    // {
    //   title: "CMS",
    //   path: "/cms",
    //   dropdown: true,
    //   children: [
    //     { title: "Editor", path: "/cms/pages" },
    //     { title: "Blog", path: "/cms/banners" },
    //   ],
    // },
    // { title: "Users", path: "/users" },
    // { title: "Support", path: "/support" },
  ];

  return (
    <Box sx={{ position: "sticky", top: 0, zIndex: 1100 }}>
      {/* --- Top Bar --- */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          px: 2,
          py: 1,
          bgcolor: "white",
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        {/* Logo */}
        <Box
          sx={{ cursor: "pointer", display: "flex", alignItems: "center" }}
          onClick={() => navigate("/")}
        >
          <img
            src={ariseLogo}
            alt="arise4u logo"
            style={{ height: 80, objectFit: "contain" }}
          />
        </Box>

        {/* Right Side: Notification + Profile */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton>
            <NotificationsNoneIcon />
          </IconButton>
          <IconButton onClick={handleProfileMenuOpen}>
            <Avatar sx={{ color: "green", fontWeight: "bold" }}>TP</Avatar>
            <KeyboardArrowDownIcon fontSize="small" />
          </IconButton>

          {/* Profile Dropdown Menu */}
          <Menu
            anchorEl={profileAnchorEl}
            open={openProfile}
            onClose={handleProfileMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            MenuListProps={{
              sx: {
                "& .MuiMenuItem-root:hover": {
                  color: ORANGE,
                  backgroundColor: "rgba(240, 79, 42, 0.08)",
                },
              },
            }}
          >
            {/* <MenuItem onClick={handleProfileClick} sx={{ color: ORANGE }}>
              <PersonIcon sx={{ mr: 1 }} /> Profile
            </MenuItem> */}
            <MenuItem onClick={handleSignOutClick}>
              <LogoutIcon sx={{ mr: 1 }} /> Sign out
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* --- Nav Bar --- */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
          bgcolor: "#f0f0f0",
          borderBottom: "1px solid #d9d9d9",
          py: 1,
        }}
      >
        {navLinks.map((link) => {
          const isActive = location.pathname.startsWith(link.path);

          if (link.dropdown) {
            return (
              <Box key={link.title}>
                <Button
                  onClick={(e) => handleNavMenuOpen(e, link.title)}
                  variant={isActive ? "contained" : "text"}
                  endIcon={<KeyboardArrowDownIcon />}
                  sx={{
                    color: isActive ? "white" : "text.primary",
                    bgcolor: isActive ? ORANGE : "transparent",
                    textTransform: "none",
                    fontWeight: isActive ? "bold" : "normal",
                    "&:hover": {
                      bgcolor: isActive ? "#d3483e" : "action.hover",
                    },
                  }}
                >
                  {link.title}
                </Button>
                <Menu
                  anchorEl={navAnchorEl}
                  open={activeMenu === link.title}
                  onClose={handleNavMenuClose}
                  MenuListProps={{
                    sx: {
                      "& .MuiMenuItem-root:hover": {
                        color: ORANGE,
                        backgroundColor: "rgba(240, 79, 42, 0.08)",
                      },
                    },
                  }}
                >
                  {link.children.map((child) => (
                    <MenuItem
                      key={child.title}
                      onClick={() => {
                        navigate(child.path);
                        handleNavMenuClose();
                      }}
                    >
                      {child.title}
                    </MenuItem>
                  ))}
                </Menu>
              </Box>
            );
          }

          // non-dropdown link
          return (
            <Button
              key={link.title}
              onClick={() => navigate(link.path)}
              variant={isActive ? "contained" : "text"}
              sx={{
                color: isActive ? "white" : "text.primary",
                bgcolor: isActive ? ORANGE : "transparent",
                textTransform: "none",
                fontWeight: isActive ? "bold" : "normal",
                "&:hover": {
                  bgcolor: isActive ? "#d3483e" : "action.hover",
                },
              }}
            >
              {link.title}
            </Button>
          );
        })}
      </Box>
    </Box>
  );
};

export default HeaderLayout;
