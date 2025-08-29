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
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  Fade,
  Grow,
  Zoom,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Add as AddIcon,
  Search as SearchIcon,
  TrendingUp as TrendingUpIcon,
  People as PeopleIcon,
  Assessment as AssessmentIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Person as PersonIcon,
  School as SchoolIcon,
  AdminPanelSettings as AdminIcon,
  Security as SecurityIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const Dashboard = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { user, grievances } = state;

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const roleSpecificActions = {
    Student: [
      { title: 'Submit New Grievance', description: 'File a new complaint or feedback', icon: <AddIcon />, action: () => navigate('/anonymous-feedback'), color: 'primary' },
      { title: 'Track Status', description: 'Check the status of your grievances', icon: <SearchIcon />, action: () => navigate('/status-tracking'), color: 'secondary' },
    ],
    Faculty: [
      { title: 'Submit New Grievance', description: 'File a new complaint or feedback', icon: <AddIcon />, action: () => navigate('/anonymous-feedback'), color: 'primary' },
      { title: 'View Department Issues', description: 'See issues reported for your department', icon: <TrendingUpIcon />, action: () => navigate('/faculty-dashboard'), color: 'info' },
    ],
    Admin: [
      { title: 'View All Grievances', description: 'Monitor and manage all system grievances', icon: <AssessmentIcon />, action: () => navigate('/admin-dashboard'), color: 'primary' },
      { title: 'Manage Users', description: 'Add, edit, or remove system users', icon: <PeopleIcon />, action: () => navigate('/admin-dashboard'), color: 'secondary' },
      { title: 'Generate Reports', description: 'Create comprehensive system reports', icon: <TrendingUpIcon />, action: () => navigate('/admin-dashboard'), color: 'info' },
      { title: 'Update Statuses', description: 'Modify grievance resolution statuses', icon: <SettingsIcon />, action: () => navigate('/admin-dashboard'), color: 'warning' },
    ],
    'Grievance Officer': [
      { title: 'Process Grievances', description: 'Review and process incoming grievances', icon: <AssessmentIcon />, action: () => navigate('/admin-dashboard'), color: 'primary' },
      { title: 'Update Statuses', description: 'Update grievance resolution progress', icon: <SettingsIcon />, action: () => navigate('/admin-dashboard'), color: 'secondary' },
      { title: 'Communicate with Users', description: 'Send updates and request information', icon: <NotificationsIcon />, action: () => navigate('/admin-dashboard'), color: 'info' },
      { title: 'Generate Reports', description: 'Create grievance processing reports', icon: <TrendingUpIcon />, action: () => navigate('/admin-dashboard'), color: 'warning' },
    ],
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
        return <SecurityIcon sx={{ fontSize: 48, color: '#10b981' }} />;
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

  const getRecentGrievances = () => {
    if (!user.selectedRole || !grievances) return [];
    
    // Filter grievances based on user role
    if (user.selectedRole.name === 'Student') {
      return grievances.filter(g => g.submitterId === user.idNumber).slice(0, 3);
    } else if (user.selectedRole.name === 'Faculty') {
      return grievances.filter(g => g.department === user.department).slice(0, 3);
    } else {
      return grievances.slice(0, 3);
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
      {/* Welcome Section */}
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
                    background: `linear-gradient(135deg, ${getRoleColor()}20 0%, ${getRoleColor()}10 100%)`,
                    border: `1px solid ${getRoleColor()}30`,
                    display: 'inline-block',
                  }}>
                    {getRoleIcon()}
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
                  Welcome Back!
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
                  Welcome to your {user.selectedRole?.name} dashboard at {user.selectedInstitution?.name}
          </Typography>
              </Fade>
                  </Box>

        {/* Quick Actions */}
            {user.selectedRole && roleSpecificActions[user.selectedRole.name] && (
              <Fade in={isLoaded} timeout={1800}>
                <Box sx={{ mb: 6 }}>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      fontWeight: 700,
                      color: 'rgba(255, 255, 255, 0.95)',
                      mb: 4,
                      textAlign: 'center',
                    }}
                  >
                Quick Actions
              </Typography>
                  
                  <Grid container spacing={3}>
                    {roleSpecificActions[user.selectedRole.name].map((action, index) => (
                      <Grid item xs={12} sm={6} md={4} key={action.title}>
                        <Card
                          elevation={0}
                          onClick={action.action}
                          sx={{
                            height: '100%',
                            borderRadius: '24px',
                            background: 'rgba(255, 255, 255, 0.02)',
                            border: '1px solid rgba(255, 255, 255, 0.05)',
                            backdropFilter: 'blur(20px)',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                            cursor: 'pointer',
                            '&:hover': {
                              transform: 'translateY(-8px) scale(1.02)',
                              boxShadow: '0 25px 50px rgba(0,0,0,0.3)',
                              borderColor: `${getRoleColor()}60`,
                              background: 'rgba(255, 255, 255, 0.08)',
                            },
                          }}
                        >
                          <CardContent sx={{ p: 4, textAlign: 'center' }}>
                            <Box sx={{
                              p: 2,
                              borderRadius: '20px',
                              background: `linear-gradient(135deg, ${getRoleColor()}20 0%, ${getRoleColor()}10 100%)`,
                              border: `1px solid ${getRoleColor()}30`,
                              display: 'inline-block',
                              mb: 3,
                            }}>
                              <Box sx={{ color: getRoleColor(), fontSize: 48 }}>
                            {action.icon}
                              </Box>
                            </Box>
                            
                            <Typography variant="h6" sx={{ 
                              fontWeight: 700, 
                              color: 'rgba(255, 255, 255, 0.95)',
                              mb: 2,
                            }}>
                              {action.title}
                            </Typography>
                            
                            <Typography variant="body2" sx={{ 
                              color: 'rgba(255, 255, 255, 0.7)',
                              lineHeight: 1.6,
                            }}>
                              {action.description}
                            </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
                </Box>
              </Fade>
            )}

            {/* Recent Activity */}
            <Fade in={isLoaded} timeout={2000}>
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
                  Recent Activity
              </Typography>
                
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
                    {getRecentGrievances().length > 0 ? (
                      <List>
                        {getRecentGrievances().map((grievance, index) => (
                          <React.Fragment key={grievance.id}>
                            <ListItem sx={{ px: 0 }}>
                      <ListItemIcon>
                                <Avatar sx={{ 
                                  bgcolor: grievance.status === 'Resolved' ? '#10b981' : 
                                           grievance.status === 'In Progress' ? '#f59e0b' : '#ef4444',
                                  width: 40,
                                  height: 40,
                                }}>
                                  {grievance.status === 'Resolved' ? '✓' : 
                                   grievance.status === 'In Progress' ? '⟳' : '!'}
                                </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                                  <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.95)' }}>
                                    {grievance.title || grievance.description?.substring(0, 50) + '...'}
                                  </Typography>
                                }
                                secondary={
                                  <Box sx={{ mt: 1 }}>
                                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 1 }}>
                                      {grievance.description}
                            </Typography>
                                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                            <Chip
                              label={grievance.status}
                              size="small"
                                        sx={{
                                          bgcolor: grievance.status === 'Resolved' ? 'rgba(16, 185, 129, 0.2)' : 
                                                   grievance.status === 'In Progress' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                          color: grievance.status === 'Resolved' ? '#10b981' : 
                                                 grievance.status === 'In Progress' ? '#f59e0b' : '#ef4444',
                                          border: `1px solid ${grievance.status === 'Resolved' ? '#10b981' : 
                                                              grievance.status === 'In Progress' ? '#f59e0b' : '#ef4444'}`,
                                        }}
                                      />
                                      <Chip 
                                        label={grievance.category} 
                                        size="small"
                                        sx={{
                                          bgcolor: 'rgba(56, 189, 248, 0.2)',
                                          color: '#38bdf8',
                                          border: '1px solid #38bdf8',
                                        }}
                            />
                          </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                            {index < getRecentGrievances().length - 1 && (
                              <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.1)' }} />
                            )}
                          </React.Fragment>
                  ))}
                </List>
              ) : (
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Typography variant="h6" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 2 }}>
                          No recent activity
                  </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.5)' }}>
                          Your recent grievances and activities will appear here
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
              </Box>
            </Fade>
          </Paper>
        </Grow>
    </Container>
    </Box>
  );
};

export default Dashboard;