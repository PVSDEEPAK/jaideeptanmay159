import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Box,
  Stepper,
  Step,
  StepLabel,
  Fade,
  Grow,
  Zoom,
  Slide,
} from '@mui/material';
import {
  School as SchoolIcon,
  Person as PersonIcon,
  AdminPanelSettings as AdminIcon,
  Security as SecurityIcon,
  NavigateNext as NextIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const RoleSelect = () => {
  const navigate = useNavigate();
  const { state, selectRole } = useAppContext();
  const { user, roles } = state;
  
  const [selectedRoleId, setSelectedRoleId] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  const steps = ['Select Institution', 'Select Role', 'Login'];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleRoleSelect = (roleId) => {
    setSelectedRoleId(roleId);
  };

  const handleNext = () => {
    if (!selectedRoleId) {
      return;
    }
    const selectedRoleObj = roles.find(role => role.id === selectedRoleId);
    selectRole(selectedRoleObj);
    navigate('/login');
  };

  const getRoleIcon = (roleName) => {
    switch (roleName) {
      case 'Student':
        return <SchoolIcon sx={{ fontSize: 48, color: '#38bdf8' }} />;
      case 'Faculty':
        return <PersonIcon sx={{ fontSize: 48, color: '#8b5cf6' }} />;
      case 'Admin':
        return <AdminIcon sx={{ fontSize: 48, color: '#ec4899' }} />;
      case 'Grievance Officer':
        return <SecurityIcon sx={{ fontSize: 48, color: '#10b981' }} />;
      default:
        return <PersonIcon sx={{ fontSize: 48, color: '#38bdf8' }} />;
    }
  };

  const getRoleColor = (roleName) => {
    switch (roleName) {
      case 'Student':
        return '#38bdf8';
      case 'Faculty':
        return '#8b5cf6';
      case 'Admin':
        return '#ec4899';
      case 'Grievance Officer':
        return '#10b981';
      default:
        return '#38bdf8';
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(236, 72, 153, 0.08) 0%, transparent 50%)
          `,
          zIndex: 1,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `
            linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.02) 50%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(255,255,255,0.02) 50%, transparent 52%)
          `,
          backgroundSize: '120px 120px',
          zIndex: 1,
        }
      }}
    >
      {/* Floating Particles Effect */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          '&::before, &::after': {
            content: '""',
            position: 'absolute',
            width: '4px',
            height: '4px',
            background: 'rgba(255, 255, 255, 0.3)',
            borderRadius: '50%',
            animation: 'float 6s ease-in-out infinite',
          },
          '&::before': {
            top: '20%',
            left: '10%',
            animationDelay: '0s',
          },
          '&::after': {
            top: '60%',
            right: '15%',
            animationDelay: '3s',
          },
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px) scale(1)', opacity: 0.3 },
            '50%': { transform: 'translateY(-20px) scale(1.2)', opacity: 0.8 },
          },
        }}
      />

      <Container maxWidth="lg" sx={{ py: 6, position: 'relative', zIndex: 2 }}>
        {/* Enhanced Stepper with Osmo-style */}
        <Fade in={isLoaded} timeout={1000}>
          <Box sx={{ mb: 8 }}>
            <Stepper 
              activeStep={1} 
              alternativeLabel
              sx={{
                '& .MuiStepLabel-root': {
                  '& .MuiStepLabel-label': {
                    color: 'rgba(255,255,255,0.9)',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    letterSpacing: '0.5px',
                  },
                  '& .MuiStepLabel-iconContainer': {
                    '& .MuiStepIcon-root': {
                      color: 'rgba(255,255,255,0.2)',
                      fontSize: '2rem',
                      '&.Mui-active': {
                        color: '#38bdf8',
                        transform: 'scale(1.1)',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        filter: 'drop-shadow(0 0 20px rgba(56, 189, 248, 0.5))',
                      },
                      '&.Mui-completed': {
                        color: '#10b981',
                        filter: 'drop-shadow(0 0 15px rgba(16, 185, 129, 0.5))',
                      },
                    },
                  },
                },
                '& .MuiStepConnector-root': {
                  '& .MuiStepConnector-line': {
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderWidth: '2px',
                  },
                },
              }}
            >
              {steps.map((label, index) => (
                <Step key={label}>
                  <StepLabel>
                    <Slide direction="up" in={isLoaded} timeout={1200 + index * 300}>
                      <Box sx={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center',
                        gap: 1,
                      }}>
                        <Typography variant="body2" sx={{ 
                          color: 'rgba(255,255,255,0.6)', 
                          fontSize: '0.875rem',
                          fontWeight: 400,
                        }}>
                          Step {index + 1}
                        </Typography>
                        <Typography variant="body1" sx={{ fontWeight: 600 }}>
                          {label}
                        </Typography>
                      </Box>
                    </Slide>
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        </Fade>

        {/* Main Content with Osmo-style glassmorphism */}
        <Grow in={isLoaded} timeout={1500}>
          <Paper 
            elevation={0}
            sx={{ 
              p: { xs: 4, md: 8 }, 
              borderRadius: '32px',
              background: 'rgba(255, 255, 255, 0.03)',
              backdropFilter: 'blur(40px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 32px 64px -12px rgba(0, 0, 0, 0.4)',
              position: 'relative',
              overflow: 'hidden',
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
            {/* Hero Section */}
            <Box textAlign="center" mb={6}>
              <Fade in={isLoaded} timeout={1800}>
                <Typography 
                  variant="h2" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 800,
                    background: 'linear-gradient(135deg, #38bdf8 0%, #8b5cf6 50%, #ec4899 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    mb: 3,
                    letterSpacing: '-0.02em',
                  }}
                >
                  Choose Your Role
                </Typography>
              </Fade>
              
              <Fade in={isLoaded} timeout={2000}>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    maxWidth: 800, 
                    mx: 'auto', 
                    lineHeight: 1.7,
                    color: 'rgba(255, 255, 255, 0.8)',
                    fontWeight: 400,
                  }}
                >
                  Select your role to access the appropriate features and permissions.
                </Typography>
              </Fade>
            </Box>

            {/* Role Selection Cards */}
            <Fade in={isLoaded} timeout={2200}>
              <Grid container spacing={4}>
                {roles.map((role, index) => (
                  <Grid item xs={12} sm={6} md={3} key={role.id}>
                    <Card
                      elevation={0}
                      onClick={() => handleRoleSelect(role.id)}
                      sx={{
                        height: '100%',
                        borderRadius: '24px',
                        background: selectedRoleId === role.id 
                          ? 'rgba(255, 255, 255, 0.08)' 
                          : 'rgba(255, 255, 255, 0.02)',
                        border: selectedRoleId === role.id 
                          ? `2px solid ${getRoleColor(role.name)}` 
                          : '1px solid rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        '&:hover': {
                          transform: 'translateY(-8px) scale(1.02)',
                          boxShadow: `0 25px 50px rgba(0,0,0,0.3), 0 0 0 1px ${getRoleColor(role.name)}40`,
                          borderColor: getRoleColor(role.name),
                          background: 'rgba(255, 255, 255, 0.08)',
                        },
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `radial-gradient(circle at center, ${getRoleColor(role.name)}10 0%, transparent 70%)`,
                          opacity: selectedRoleId === role.id ? 1 : 0,
                          transition: 'opacity 0.4s ease',
                        }
                      }}
                    >
                      <CardContent sx={{ p: 4, textAlign: 'center', position: 'relative', zIndex: 1 }}>
                        <Box sx={{
                          p: 2,
                          borderRadius: '20px',
                          background: `linear-gradient(135deg, ${getRoleColor(role.name)}20 0%, ${getRoleColor(role.name)}10 100%)`,
                          border: `1px solid ${getRoleColor(role.name)}30`,
                          display: 'inline-block',
                          mb: 3,
                          transition: 'all 0.3s ease',
                          transform: selectedRoleId === role.id ? 'scale(1.1)' : 'scale(1)',
                        }}>
                          {getRoleIcon(role.name)}
                        </Box>
                        
                        <Typography variant="h5" sx={{ 
                          fontWeight: 800, 
                          color: 'rgba(255, 255, 255, 0.95)',
                          mb: 2,
                        }}>
                          {role.name}
                        </Typography>
                        
                        <Typography variant="body2" sx={{ 
                          color: 'rgba(255, 255, 255, 0.7)',
                          lineHeight: 1.6,
                          fontSize: '1rem',
                        }}>
                          {role.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Fade>

            {/* Continue Button */}
            <Fade in={isLoaded} timeout={2400}>
              <Box sx={{ mt: 6, textAlign: 'center' }}>
                <Button
                  variant="contained"
                  endIcon={<NextIcon />}
                  onClick={handleNext}
                  size="large"
                  disabled={!selectedRoleId}
                  sx={{
                    minWidth: 200,
                    height: 56,
                    borderRadius: '28px',
                    background: 'linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%)',
                    boxShadow: '0 8px 32px rgba(56, 189, 248, 0.3)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    '&:hover': {
                      transform: 'translateY(-2px) scale(1.02)',
                      boxShadow: '0 12px 40px rgba(56, 189, 248, 0.4)',
                    },
                    '&:disabled': {
                      background: 'rgba(255, 255, 255, 0.1)',
                      boxShadow: 'none',
                      color: 'rgba(255, 255, 255, 0.3)',
                    }
                  }}
                >
                  Continue to Login
                </Button>
              </Box>
            </Fade>
          </Paper>
        </Grow>
      </Container>
    </Box>
  );
};

export default RoleSelect;