import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Fade,
  Grow,
  Zoom,
} from '@mui/material';
import {
  Search as SearchIcon,
  Timeline as TimelineIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Error as ErrorIcon,
  Info as InfoIcon,
} from '@mui/icons-material';
import Timeline from '@mui/lab/Timeline';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import { useAppContext } from '../context/AppContext';

const StatusTracking = () => {
  const { state } = useAppContext();
  const { grievances } = state;

  const [referenceId, setReferenceId] = useState('');
  const [searchResult, setSearchResult] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleSearch = () => {
    if (!referenceId.trim()) return;
    
    // Find grievance by reference ID
    const found = grievances.find(g => g.referenceId === referenceId.trim());
    setSearchResult(found || null);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted':
        return '#38bdf8';
      case 'Under Review':
        return '#f59e0b';
      case 'In Progress':
        return '#8b5cf6';
      case 'Resolved':
        return '#10b981';
      case 'Rejected':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Submitted':
        return <InfoIcon />;
      case 'Under Review':
        return <ScheduleIcon />;
      case 'In Progress':
        return <TimelineIcon />;
      case 'Resolved':
        return <CheckCircleIcon />;
      case 'Rejected':
        return <ErrorIcon />;
      default:
        return <InfoIcon />;
    }
  };

  const getTimelineSteps = (grievance) => {
    const steps = [
      {
        status: 'Submitted',
        date: grievance.submittedAt || '2024-01-15',
        description: 'Your grievance has been submitted and is under review',
        completed: true,
      },
      {
        status: 'Under Review',
        date: grievance.reviewedAt || '2024-01-16',
        description: 'Grievance is being reviewed by the appropriate department',
        completed: grievance.status !== 'Submitted',
      },
      {
        status: 'In Progress',
        date: grievance.inProgressAt || '2024-01-17',
        description: 'Action is being taken to resolve your grievance',
        completed: ['In Progress', 'Resolved', 'Rejected'].includes(grievance.status),
      },
      {
        status: 'Resolved',
        date: grievance.resolvedAt || '2024-01-20',
        description: 'Your grievance has been successfully resolved',
        completed: grievance.status === 'Resolved',
      },
    ];

    if (grievance.status === 'Rejected') {
      steps[3] = {
        status: 'Rejected',
        date: grievance.rejectedAt || '2024-01-20',
        description: 'Your grievance was not approved',
        completed: true,
      };
    }

    return steps;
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
        {/* Main Content with Osmo-style glassmorphism */}
        <Grow in={isLoaded} timeout={1000}>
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
              <Fade in={isLoaded} timeout={1200}>
                <Box sx={{ 
                  position: 'relative',
                  display: 'inline-block',
                  mb: 4,
                }}>
                  <Box sx={{
                    p: 3,
                    borderRadius: '24px',
                    background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(56, 189, 248, 0.1) 100%)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    display: 'inline-block',
                  }}>
                    <TimelineIcon sx={{ fontSize: 48, color: '#38bdf8' }} />
                  </Box>
                </Box>
              </Fade>
              
              <Fade in={isLoaded} timeout={1400}>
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
                  Track Your Grievance
          </Typography>
              </Fade>
              
              <Fade in={isLoaded} timeout={1600}>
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
                  Enter your reference ID to track the status and progress of your grievance
          </Typography>
              </Fade>
        </Box>

        {/* Search Section */}
            <Fade in={isLoaded} timeout={1800}>
              <Box sx={{ mb: 6 }}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: '24px',
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    backdropFilter: 'blur(20px)',
                  }}
                >
                  <CardContent sx={{ p: 4 }}>
                    <Grid container spacing={3} alignItems="center">
                      <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              label="Reference ID"
                          placeholder="Enter your grievance reference ID (e.g., GRV123456)"
              value={referenceId}
              onChange={(e) => setReferenceId(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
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
                                borderColor: '#38bdf8',
                                boxShadow: '0 0 0 4px rgba(56, 189, 248, 0.1)',
                              },
                            },
                            '& .MuiInputLabel-root': {
                              color: 'rgba(255, 255, 255, 0.7)',
                              '&.Mui-focused': {
                                color: '#38bdf8',
                              },
                            },
                          }}
                        />
                      </Grid>
                      <Grid item xs={12} md={4}>
            <Button
                          fullWidth
              variant="contained"
              onClick={handleSearch}
                          disabled={!referenceId.trim()}
              startIcon={<SearchIcon />}
                          sx={{
                            height: 56,
                            borderRadius: '16px',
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
                          Track Status
            </Button>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
          </Box>
            </Fade>

        {/* Search Results */}
            {searchResult && (
              <Fade in={!!searchResult} timeout={500}>
                    <Box>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700,
                      color: 'rgba(255, 255, 255, 0.95)',
                      mb: 4,
                      textAlign: 'center',
                    }}
                  >
                        Grievance Details
                      </Typography>
                  
                  {/* Grievance Info Card */}
                  <Card
                    elevation={0}
                    sx={{
                      mb: 4,
                      borderRadius: '24px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(20px)',
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                            Reference ID
                          </Typography>
                          <Typography variant="h5" sx={{ color: 'rgba(255, 255, 255, 0.95)', fontWeight: 600 }}>
                            {searchResult.referenceId}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                            Status
                      </Typography>
                          <Chip
                            label={searchResult.status}
                            icon={getStatusIcon(searchResult.status)}
                            sx={{
                              bgcolor: `rgba(${getStatusColor(searchResult.status).replace('#', '')}, 0.2)`,
                              color: getStatusColor(searchResult.status),
                              border: `1px solid ${getStatusColor(searchResult.status)}`,
                              fontSize: '1rem',
                              fontWeight: 600,
                              height: 40,
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                            Category
                          </Typography>
                          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {searchResult.category}
                          </Typography>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                            Submitted On
                          </Typography>
                          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {searchResult.submittedAt || '2024-01-15'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                    Description
                  </Typography>
                          <Typography variant="body1" sx={{ color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.6 }}>
                            {searchResult.description}
                  </Typography>
                        </Grid>
                      </Grid>
                </CardContent>
              </Card>

                  {/* Timeline */}
                  <Card
                    elevation={0}
                              sx={{
                      borderRadius: '24px',
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      backdropFilter: 'blur(20px)',
                    }}
                  >
                    <CardContent sx={{ p: 4 }}>
                      <Typography variant="h5" sx={{ 
                        color: 'rgba(255, 255, 255, 0.95)', 
                        mb: 3, 
                        fontWeight: 600,
                        textAlign: 'center',
                      }}>
                        Progress Timeline
                  </Typography>

                      <Timeline position="alternate">
                        {getTimelineSteps(searchResult).map((step, index) => (
                          <TimelineItem key={step.status}>
                            <TimelineOppositeContent sx={{ m: 'auto 0' }}>
                              <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                                {step.date}
                            </Typography>
                          </TimelineOppositeContent>
                          <TimelineSeparator>
                              <TimelineDot 
                                sx={{ 
                                  bgcolor: step.completed ? getStatusColor(step.status) : 'rgba(255, 255, 255, 0.2)',
                                  color: step.completed ? 'white' : 'rgba(255, 255, 255, 0.5)',
                                }}
                              />
                              {index < getTimelineSteps(searchResult).length - 1 && (
                                <TimelineConnector sx={{ 
                                  bgcolor: step.completed ? getStatusColor(step.status) : 'rgba(255, 255, 255, 0.1)' 
                                }} />
                            )}
                          </TimelineSeparator>
                            <TimelineContent sx={{ py: '12px', px: 2 }}>
                              <Card
                                elevation={0}
                                sx={{
                                  borderRadius: '16px',
                                  background: step.completed ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.02)',
                                  border: step.completed ? `1px solid ${getStatusColor(step.status)}40` : '1px solid rgba(255, 255, 255, 0.05)',
                                }}
                              >
                                <CardContent sx={{ p: 3 }}>
                                  <Typography variant="h6" sx={{ 
                                    color: step.completed ? getStatusColor(step.status) : 'rgba(255, 255, 255, 0.7)',
                                    fontWeight: 600,
                                    mb: 1,
                                  }}>
                                    {step.status}
                                  </Typography>
                                  <Typography variant="body2" sx={{ 
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    lineHeight: 1.5,
                                  }}>
                                    {step.description}
                                </Typography>
                                </CardContent>
                            </Card>
                          </TimelineContent>
                        </TimelineItem>
                      ))}
                  </Timeline>
                </CardContent>
              </Card>
                </Box>
              </Fade>
            )}

            {/* No Results Message */}
            {searchResult === null && referenceId && (
              <Fade in={searchResult === null && referenceId} timeout={500}>
                <Box sx={{ textAlign: 'center', py: 4 }}>
                  <Typography variant="h6" sx={{ color: '#fca5a5', mb: 2 }}>
                    No grievance found
            </Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    Please check your reference ID and try again
            </Typography>
            </Box>
              </Fade>
            )}
      </Paper>
        </Grow>
    </Container>
    </Box>
  );
};

export default StatusTracking;