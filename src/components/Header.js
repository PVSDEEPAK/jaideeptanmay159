import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Chip,
  Fade,
  Grow,
} from '@mui/material';
import {
  Menu as MenuIcon,
  AccountCircle as AccountIcon,
  Notifications as NotificationsIcon,
  School as SchoolIcon,
  Logout as LogoutIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Header = () => {
  const navigate = useNavigate();
  const { state, logoutUser } = useAppContext();
  const { user } = state;
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setMobileMenuAnchor(null);
  };

  const handleLogout = () => {
    logoutUser();
    handleMenuClose();
    navigate('/institution-select');
  };

  const handleProfileClick = () => {
    handleMenuClose();
    // TODO: Navigate to profile page
  };

  const isMenuOpen = Boolean(anchorEl);
  const isMobileMenuOpen = Boolean(mobileMenuAnchor);

  const menuId = 'primary-search-account-menu';
  const mobileMenuId = 'primary-search-account-menu-mobile';

  const renderProfileMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      id={menuId}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '16px',
          background: 'rgba(30, 41, 59, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
          mt: 1,
        },
      }}
    >
      <MenuItem onClick={handleProfileClick} sx={{ 
        color: 'rgba(255, 255, 255, 0.9)',
        '&:hover': {
          background: 'rgba(56, 189, 248, 0.1)',
        },
      }}>
        <AccountIcon sx={{ mr: 2, color: '#38bdf8' }} />
        Profile
      </MenuItem>
      <MenuItem onClick={handleLogout} sx={{ 
        color: 'rgba(255, 255, 255, 0.9)',
        '&:hover': {
          background: 'rgba(239, 68, 68, 0.1)',
        },
      }}>
        <LogoutIcon sx={{ mr: 2, color: '#ef4444' }} />
        Logout
      </MenuItem>
    </Menu>
  );

  const renderMobileMenu = (
    <Menu
      anchorEl={mobileMenuAnchor}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      id={mobileMenuId}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMobileMenuOpen}
      onClose={handleMenuClose}
      sx={{
        '& .MuiPaper-root': {
          borderRadius: '16px',
          background: 'rgba(30, 41, 59, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
          mt: 1,
        },
      }}
    >
      <MenuItem onClick={handleProfileClick} sx={{ 
        color: 'rgba(255, 255, 255, 0.9)',
        '&:hover': {
          background: 'rgba(56, 189, 248, 0.1)',
        },
      }}>
        <AccountIcon sx={{ mr: 2, color: '#38bdf8' }} />
        Profile
      </MenuItem>
      <MenuItem onClick={handleLogout} sx={{ 
        color: 'rgba(255, 255, 255, 0.9)',
        '&:hover': {
          background: 'rgba(239, 68, 68, 0.1)',
        },
      }}>
        <LogoutIcon sx={{ mr: 2, color: '#ef4444' }} />
        Logout
      </MenuItem>
    </Menu>
  );

  return (
    <AppBar 
      position="static" 
      elevation={0}
      sx={{
        background: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.5), transparent)',
        },
      }}
    >
      <Toolbar sx={{ minHeight: '70px' }}>
        {/* Logo and Title */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            cursor: 'pointer',
            mr: 3,
          }}
          onClick={() => navigate('/dashboard')}
        >
          <Grow in timeout={800}>
            <Box sx={{
              p: 1,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              mr: 2,
            }}>
              <SchoolIcon sx={{ fontSize: 28, color: '#38bdf8' }} />
            </Box>
          </Grow>
          
          <Fade in timeout={1000}>
            <Typography 
              variant="h5" 
              sx={{ 
                fontWeight: 700,
                background: 'linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.02em',
              }}
            >
              GRS
            </Typography>
          </Fade>
        </Box>

        {/* Institution and Role Info */}
        {user.selectedInstitution && (
          <Fade in timeout={1200}>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2, ml: 2 }}>
              <Chip
                label={user.selectedInstitution.name}
                size="small"
                sx={{
                  bgcolor: 'rgba(56, 189, 248, 0.2)',
                  color: '#38bdf8',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  fontWeight: 600,
                }}
              />
              {user.selectedRole && (
                <Chip
                  label={user.selectedRole.name}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(139, 92, 246, 0.2)',
                    color: '#8b5cf6',
                    border: '1px solid rgba(139, 92, 246, 0.3)',
                    fontWeight: 600,
                  }}
                />
              )}
            </Box>
          </Fade>
        )}

        {/* Spacer */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Navigation Buttons */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, mr: 3 }}>
          <Fade in timeout={1400}>
            <Button
              color="inherit"
              onClick={() => navigate('/dashboard')}
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontWeight: 500,
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                },
              }}
            >
              Dashboard
            </Button>
          </Fade>
          
          <Fade in timeout={1600}>
            <Button
              color="inherit"
              onClick={() => navigate('/anonymous-feedback')}
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontWeight: 500,
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                },
              }}
            >
              Submit Feedback
            </Button>
          </Fade>
          
          <Fade in timeout={1800}>
            <Button
              color="inherit"
              onClick={() => navigate('/status-tracking')}
              sx={{
                color: 'rgba(255, 255, 255, 0.9)',
                fontWeight: 500,
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                },
              }}
            >
              Track Status
            </Button>
          </Fade>
        </Box>

        {/* Right Side Icons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Notifications */}
          <Fade in timeout={2000}>
            <IconButton
              size="large"
              color="inherit"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                },
              }}
            >
              <NotificationsIcon />
            </IconButton>
          </Fade>

          {/* Profile Menu */}
          <Fade in timeout={2200}>
            <IconButton
              size="large"
              edge="end"
              onClick={handleProfileMenuOpen}
              color="inherit"
              sx={{
                color: 'rgba(255, 255, 255, 0.8)',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                },
              }}
            >
              <Avatar 
                sx={{ 
                  width: 32, 
                  height: 32,
                  bgcolor: 'rgba(56, 189, 248, 0.2)',
                  color: '#38bdf8',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                }}
              >
                {user.selectedRole?.name?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
          </Fade>

          {/* Mobile Menu */}
          <Fade in timeout={2400}>
            <IconButton
              size="large"
              edge="end"
              onClick={handleMobileMenuOpen}
              color="inherit"
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: 'rgba(255, 255, 255, 0.8)',
                '&:hover': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#38bdf8',
                },
              }}
            >
              <MenuIcon />
            </IconButton>
          </Fade>
        </Box>
      </Toolbar>

      {renderProfileMenu}
      {renderMobileMenu}
    </AppBar>
  );
};

export default Header;