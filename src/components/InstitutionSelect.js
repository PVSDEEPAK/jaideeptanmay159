import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  Grid,
  Fade,
  Grow,
  Zoom,
  Slide,
} from '@mui/material';
import {
  School as SchoolIcon,
  NavigateNext as NextIcon,
  Business as BusinessIcon,
  Security as SecurityIcon,
  Analytics as AnalyticsIcon,
  Support as SupportIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const InstitutionSelect = () => {
  const navigate = useNavigate();
  const { state, selectInstitution } = useAppContext();
  const { institutions } = state;
  
  const [selectedInstitutionId, setSelectedInstitutionId] = useState('');
  const [error, setError] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [typingIndex, setTypingIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const containerRef = useRef(null);

  const steps = ['Select Institution', 'Select Role', 'Login'];
  const taglines = [
    'Building trust through transparency',
    'Your voice, amplified by technology',
    'Where grievances find resolution'
  ];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      const interval = setInterval(() => {
        setTypingIndex((prev) => (prev + 1) % taglines.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isLoaded]);

  useEffect(() => {
    if (isLoaded) {
      let currentText = '';
      const targetText = taglines[typingIndex];
      let charIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (charIndex < targetText.length) {
          currentText += targetText[charIndex];
          setTypingText(currentText);
          charIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, 80);

      return () => clearInterval(typeInterval);
    }
  }, [typingIndex, isLoaded]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInstitutionChange = (event) => {
    setSelectedInstitutionId(event.target.value);
    setError('');
  };

  const handleNext = () => {
    if (!selectedInstitutionId) {
      setError('Please select an institution to continue');
      return;
    }

    const selectedInst = institutions.find(inst => inst.id === selectedInstitutionId);
    selectInstitution(selectedInst);
    navigate('/role-select');
  };

  return (
    <Box
      ref={containerRef}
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
              activeStep={0} 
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
              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(56, 189, 248, 0.1) 0%, transparent 50%)`,
                pointerEvents: 'none',
                transition: 'all 0.1s ease',
              }
            }}
          >
            {/* Hero Section with Osmo-style typography */}
            <Box textAlign="center" mb={8}>
              <Zoom in={isLoaded} timeout={1800}>
                <Box sx={{ 
                  position: 'relative',
                  display: 'inline-block',
                  mb: 4,
                }}>
                  <SchoolIcon sx={{ 
                    fontSize: 100, 
                    color: '#38bdf8', 
                    filter: 'drop-shadow(0 0 30px rgba(56, 189, 248, 0.5))',
                    animation: 'pulse 2s ease-in-out infinite',
                    '@keyframes pulse': {
                      '0%, 100%': { transform: 'scale(1)', filter: 'drop-shadow(0 0 30px rgba(56, 189, 248, 0.5))' },
                      '50%': { transform: 'scale(1.05)', filter: 'drop-shadow(0 0 40px rgba(56, 189, 248, 0.7))' },
                    }
                  }} />
                  <Box
                    sx={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 70%)',
                      animation: 'ripple 3s ease-in-out infinite',
                      '@keyframes ripple': {
                        '0%': { transform: 'translate(-50%, -50%) scale(0.8)', opacity: 0.8 },
                        '100%': { transform: 'translate(-50%, -50%) scale(1.5)', opacity: 0 },
                      },
                    }}
                  />
                </Box>
              </Zoom>
              
              <Fade in={isLoaded} timeout={2000}>
                <Typography 
                  variant="h1" 
                  gutterBottom 
                  sx={{ 
                    fontWeight: 900,
                    background: 'linear-gradient(135deg, #38bdf8 0%, #8b5cf6 50%, #ec4899 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '3rem', md: '4.5rem' },
                    mb: 4,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  Grievance Redressal
                  <br />
                  <span style={{ fontSize: '0.8em', opacity: 0.9 }}>System</span>
                </Typography>
              </Fade>
              
              <Fade in={isLoaded} timeout={2200}>
                <Box sx={{ 
                  position: 'relative',
                  minHeight: '3em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      maxWidth: 900, 
                      mx: 'auto', 
                      lineHeight: 1.4,
                      color: 'rgba(255, 255, 255, 0.9)',
                      fontWeight: 400,
                      letterSpacing: '0.01em',
                    }}
                  >
                    {typingText}
                    <Box
                      component="span"
                      sx={{
                        width: '3px',
                        height: '1.5em',
                        bgcolor: '#38bdf8',
                        ml: 1,
                        animation: 'blink 1.2s infinite',
                        '@keyframes blink': {
                          '0%, 50%': { opacity: 1 },
                          '51%, 100%': { opacity: 0 },
                        },
                      }}
                    />
                  </Typography>
                </Box>
              </Fade>
            </Box>

            {/* Institution Selection with Osmo-style form */}
            <Fade in={isLoaded} timeout={2400}>
              <Card 
                elevation={0}
                sx={{ 
                  mb: 6, 
                  borderRadius: '24px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(20px)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                    borderColor: 'rgba(56, 189, 248, 0.3)',
                  }
                }}
              >
                <CardContent sx={{ p: 5 }}>
                  <Box display="flex" alignItems="center" gap={3} mb={4}>
                    <Box sx={{
                      p: 2,
                      borderRadius: '16px',
                      background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                      border: '1px solid rgba(56, 189, 248, 0.2)',
                    }}>
                      <BusinessIcon sx={{ fontSize: 36, color: '#38bdf8' }} />
                    </Box>
                    <Box>
                      <Typography variant="h3" sx={{ 
                        fontWeight: 800, 
                        color: 'rgba(255, 255, 255, 0.95)',
                        mb: 1,
                      }}>
                        Select Your Institution
                      </Typography>
                      <Typography variant="body1" sx={{ 
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontSize: '1.1rem',
                      }}>
                        Choose your institution to access the grievance system
                      </Typography>
                    </Box>
                  </Box>
                  
                  <FormControl fullWidth sx={{ mb: 4 }}>
                    <InputLabel id="institution-select-label" sx={{ 
                      color: 'rgba(255, 255, 255, 0.7)',
                      fontSize: '1.1rem',
                    }}>
                      Institution
                    </InputLabel>
                    <Select
                      labelId="institution-select-label"
                      id="institution-select"
                      value={selectedInstitutionId}
                      label="Institution"
                      onChange={handleInstitutionChange}
                      error={!!error}
                      sx={{
                        borderRadius: '16px',
                        background: 'rgba(255, 255, 255, 0.95)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        '& .MuiOutlinedInput-notchedOutline': {
                          border: 'none',
                        },
                        '& .MuiSelect-select': {
                          color: '#000000',
                          fontSize: '1.1rem',
                          py: 2,
                          fontWeight: 500,
                        },
                        '&:hover': {
                          background: 'rgba(255, 255, 255, 0.98)',
                          borderColor: 'rgba(56, 189, 248, 0.5)',
                        },
                        '&.Mui-focused': {
                          background: 'rgba(255, 255, 255, 0.98)',
                          borderColor: '#38bdf8',
                          boxShadow: '0 0 0 4px rgba(56, 189, 248, 0.1)',
                        },
                        '& .MuiSvgIcon-root': {
                          color: '#000000',
                        },
                      }}
                    >
                      <MenuItem value="">
                        <em style={{ color: '#666666' }}>
                          Please select an institution
                        </em>
                      </MenuItem>
                      {institutions.map((institution) => (
                        <MenuItem key={institution.id} value={institution.id} sx={{
                          '&:hover': {
                            background: 'rgba(56, 189, 248, 0.1)',
                          },
                          color: '#000000',
                        }}>
                          <Box>
                            <Typography variant="body1" sx={{ 
                              fontWeight: 600,
                              color: '#000000',
                            }}>
                              {institution.name}
                            </Typography>
                            <Typography variant="caption" sx={{ 
                              color: '#666666',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}>
                              {institution.type}
                            </Typography>
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>

                  {error && (
                    <Box sx={{
                      p: 2,
                      mb: 3,
                      borderRadius: '12px',
                      background: 'rgba(239, 68, 68, 0.1)',
                      border: '1px solid rgba(239, 68, 68, 0.3)',
                    }}>
                      <Typography variant="body2" sx={{ color: '#fca5a5' }}>
                        {error}
                      </Typography>
                    </Box>
                  )}

                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" sx={{ 
                      color: 'rgba(255, 255, 255, 0.6)',
                      fontSize: '0.95rem',
                    }}>
                      Don't see your institution? Contact your system administrator.
                    </Typography>
                    <Button
                      variant="contained"
                      endIcon={<NextIcon />}
                      onClick={handleNext}
                      size="large"
                      disabled={!selectedInstitutionId}
                      sx={{
                        minWidth: 160,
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
                      Continue
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Fade>

            {/* Feature Cards with Osmo-style interactions */}
            <Fade in={isLoaded} timeout={2600}>
              <Grid container spacing={4}>
                {[
                  {
                    icon: <SecurityIcon />,
                    title: 'Secure & Anonymous',
                    description: 'Your privacy is protected with end-to-end encryption and anonymous submission options.',
                    color: '#38bdf8',
                  },
                  {
                    icon: <AnalyticsIcon />,
                    title: 'Track Progress',
                    description: 'Monitor your complaints with real-time updates, notifications, and detailed progress tracking.',
                    color: '#8b5cf6',
                  },
                  {
                    icon: <SupportIcon />,
                    title: 'Get Help',
                    description: 'Access our intelligent chatbot for instant guidance and frequently asked questions.',
                    color: '#ec4899',
                  },
                ].map((feature, index) => (
                  <Grid item xs={12} md={4} key={feature.title}>
                    <Card 
                      elevation={0}
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                      sx={{ 
                        height: '100%',
                        borderRadius: '24px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.05)',
                        backdropFilter: 'blur(20px)',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        cursor: 'pointer',
                        position: 'relative',
                        overflow: 'hidden',
                        '&:hover': {
                          transform: 'translateY(-8px) scale(1.02)',
                          boxShadow: `0 25px 50px rgba(0,0,0,0.3), 0 0 0 1px ${feature.color}40`,
                          borderColor: `${feature.color}60`,
                        },
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `radial-gradient(circle at center, ${feature.color}10 0%, transparent 70%)`,
                          opacity: hoveredCard === index ? 1 : 0,
                          transition: 'opacity 0.4s ease',
                        }
                      }}
                    >
                      <CardContent sx={{ p: 4, textAlign: 'center', position: 'relative', zIndex: 1 }}>
                        <Box sx={{
                          p: 2,
                          borderRadius: '20px',
                          background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}10 100%)`,
                          border: `1px solid ${feature.color}30`,
                          display: 'inline-block',
                          mb: 3,
                          transition: 'all 0.3s ease',
                          transform: hoveredCard === index ? 'scale(1.1)' : 'scale(1)',
                        }}>
                          <Box sx={{ 
                            color: feature.color, 
                            fontSize: 48,
                            filter: hoveredCard === index ? `drop-shadow(0 0 20px ${feature.color}60)` : 'none',
                          }}>
                            {feature.icon}
                          </Box>
                        </Box>
                        
                        <Typography variant="h5" sx={{ 
                          fontWeight: 800, 
                          color: 'rgba(255, 255, 255, 0.95)',
                          mb: 2,
                          transition: 'color 0.3s ease',
                        }}>
                          {feature.title}
                        </Typography>
                        
                        <Typography variant="body2" sx={{ 
                          color: 'rgba(255, 255, 255, 0.7)',
                          lineHeight: 1.7,
                          fontSize: '1rem',
                        }}>
                          {feature.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Fade>

            {/* Floating Action Buttons with Osmo-style */}
            <Fade in={isLoaded} timeout={2800}>
              <Box sx={{ 
                position: 'fixed', 
                bottom: 40, 
                right: 40, 
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
              }}>
                <Button
                  variant="contained"
                  sx={{
                    borderRadius: '50px',
                    px: 4,
                    py: 2,
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    '&:hover': {
                      transform: 'scale(1.05) translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderColor: 'rgba(56, 189, 248, 0.5)',
                    }
                  }}
                  onClick={() => navigate('/anonymous-feedback')}
                >
                  Anonymous Feedback
                </Button>
                
                <Button
                  variant="contained"
                  sx={{
                    borderRadius: '50px',
                    px: 4,
                    py: 2,
                    background: 'rgba(255, 255, 255, 0.05)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    fontWeight: 600,
                    fontSize: '0.95rem',
                    '&:hover': {
                      transform: 'scale(1.05) translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
                      background: 'rgba(255, 255, 255, 0.1)',
                      borderColor: 'rgba(139, 92, 246, 0.5)',
                    }
                  }}
                  onClick={() => navigate('/status-tracking')}
                >
                  Track Status
                </Button>
              </Box>
            </Fade>
          </Paper>
        </Grow>
      </Container>
    </Box>
  );
};

export default InstitutionSelect;