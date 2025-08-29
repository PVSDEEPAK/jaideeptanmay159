import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Stepper,
  Step,
  StepLabel,
  Fade,
  Grow,
  Zoom,
  Slide,
  Alert,
} from '@mui/material';
import {
  Lock as LockIcon,
  Person as PersonIcon,
  NavigateNext as NextIcon,
  School as SchoolIcon,
  AdminPanelSettings as AdminIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Login = () => {
  const navigate = useNavigate();
  const { state, loginUser } = useAppContext();
  const { user, roles } = state;
  
  const [formData, setFormData] = useState({
    idNumber: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);

  const steps = ['Select Institution', 'Select Role', 'Login'];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Redirect if no role selected
  useEffect(() => {
    if (!user.selectedRole) {
      navigate('/role-select');
    }
  }, [user.selectedRole, navigate]);

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.idNumber.trim()) {
      newErrors.idNumber = 'This field is required';
    }
    
    if (!formData.password.trim()) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if (validateForm()) {
      // Simulate login
      const credentials = {
        idNumber: formData.idNumber,
        password: formData.password,
      };
      
      loginUser(credentials);
      navigate('/dashboard');
    }
  };

  const getRoleIcon = () => {
    if (!user.selectedRole) return <PersonIcon />;
    
    switch (user.selectedRole.name) {
      case 'Student':
        return <SchoolIcon sx={{ fontSize: 48, color: '#38bdf8' }} />;
      case 'Faculty':
        return <PersonIcon sx={{ fontSize: 48, color: '#8b5cf6' }} />;
      case 'Admin':
        return <AdminIcon sx={{ fontSize: 48, color: '#ec4899' }} />;
      case 'Grievance Officer':
        return <AdminIcon sx={{ fontSize: 48, color: '#10b981' }} />;
      default:
        return <PersonIcon sx={{ fontSize: 48, color: '#38bdf8' }} />;
    }
  };

  const getRoleColor = () => {
    if (!user.selectedRole) return '#38bdf8';
    
    switch (user.selectedRole.name) {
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

  const getFieldLabel = () => {
    if (!user.selectedRole) return 'ID Number';
    
    switch (user.selectedRole.name) {
      case 'Student':
        return 'Roll Number';
      case 'Faculty':
      case 'Admin':
      case 'Grievance Officer':
        return 'ID Number';
      default:
        return 'ID Number';
    }
  };

  const getFieldPlaceholder = () => {
    if (!user.selectedRole) return 'Enter your ID';
    
    switch (user.selectedRole.name) {
      case 'Student':
        return 'e.g., 21XX1A05A1';
      case 'Faculty':
        return 'e.g., FAC1234';
      case 'Admin':
        return 'e.g., ADM001';
      case 'Grievance Officer':
        return 'e.g., GRV001';
      default:
        return 'Enter your ID';
    }
  };

  if (!user.selectedRole) {
    return null; // Will redirect via useEffect
  }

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

      <Container maxWidth="md" sx={{ py: 6, position: 'relative', zIndex: 2 }}>
        {/* Enhanced Stepper with Osmo-style */}
        <Fade in={isLoaded} timeout={1000}>
          <Box sx={{ mb: 8 }}>
            <Stepper 
              activeStep={2} 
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
              <Zoom in={isLoaded} timeout={1800}>
                <Box sx={{ 
                  position: 'relative',
                  display: 'inline-block',
                  mb: 4,
                }}>
                  <Box sx={{
                    p: 3,
                    borderRadius: '24px',
                    background: `linear-gradient(135deg, ${getRoleColor()}20 0%, ${getRoleColor()}10 100%)`,
                    border: `1px solid ${getRoleColor()}30`,
                    display: 'inline-block',
                  }}>
                    {getRoleIcon()}
                  </Box>
                </Box>
              </Zoom>
              
              <Fade in={isLoaded} timeout={2000}>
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
                  Welcome Back
                </Typography>
              </Fade>
              
              <Fade in={isLoaded} timeout={2200}>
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
                  Sign in to your {user.selectedRole?.name} account at {user.selectedInstitution?.name}
                </Typography>
              </Fade>
            </Box>

            {/* Login Form */}
            <Fade in={isLoaded} timeout={2400}>
              <Box component="form" onSubmit={handleSubmit}>
                <Box sx={{ mb: 4 }}>
                  <TextField
                    fullWidth
                    label={getFieldLabel()}
                    placeholder={getFieldPlaceholder()}
                    value={formData.idNumber}
                    onChange={handleInputChange('idNumber')}
                    error={!!errors.idNumber}
                    helperText={errors.idNumber}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '16px',
                        background: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: '#000000',
                        '& fieldset': {
                          border: 'none',
                        },
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.98)',
                          borderColor: 'rgba(56, 189, 248, 0.5)',
                        },
                        '&.Mui-focused': {
                          background: 'rgba(255, 255, 255, 0.98)',
                          borderColor: getRoleColor(),
                          boxShadow: `0 0 0 4px ${getRoleColor()}20`,
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-focused': {
                          color: getRoleColor(),
                        },
                      },
                      '& .MuiFormHelperText-root': {
                        color: '#fca5a5',
                      },
                    }}
                  />
                </Box>

                <Box sx={{ mb: 4 }}>
                  <TextField
                    fullWidth
                    label="Password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange('password')}
                    error={!!errors.password}
                    helperText={errors.password}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '16px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        color: 'rgba(255, 255, 255, 0.9)',
                        '& fieldset': {
                          border: 'none',
                        },
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.08)',
                          borderColor: 'rgba(56, 189, 248, 0.5)',
                        },
                        '&.Mui-focused': {
                          background: 'rgba(255, 255, 255, 0.1)',
                          borderColor: getRoleColor(),
                          boxShadow: `0 0 0 4px ${getRoleColor()}20`,
                        },
                      },
                      '& .MuiInputLabel-root': {
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-focused': {
                          color: getRoleColor(),
                        },
                      },
                      '& .MuiFormHelperText-root': {
                        color: '#fca5a5',
                      },
                    }}
                  />
                </Box>

                <Box sx={{ textAlign: 'center' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<NextIcon />}
                    sx={{
                      minWidth: 200,
                      height: 56,
                      borderRadius: '28px',
                      background: `linear-gradient(135deg, ${getRoleColor()} 0%, ${getRoleColor()}80 100%)`,
                      boxShadow: `0 8px 32px ${getRoleColor()}30`,
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      textTransform: 'none',
                      '&:hover': {
                        transform: 'translateY(-2px) scale(1.02)',
                        boxShadow: `0 12px 40px ${getRoleColor()}40`,
                      },
                    }}
                  >
                    Sign In
                  </Button>
                </Box>
              </Box>
            </Fade>

            {/* Info Alert */}
            <Fade in={isLoaded} timeout={2600}>
              <Box sx={{ mt: 4 }}>
                <Alert 
                  severity="info" 
                  sx={{
                    borderRadius: '16px',
                    background: 'rgba(56, 189, 248, 0.1)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    '& .MuiAlert-icon': {
                      color: '#38bdf8',
                    },
                  }}
                >
                  <Typography variant="body2">
                    <strong>Note:</strong> Your login credentials are secure and encrypted. 
                    If you forget your password, contact your system administrator.
                  </Typography>
                </Alert>
              </Box>
            </Fade>
          </Paper>
        </Grow>
      </Container>
    </Box>
  );
};

export default Login;


