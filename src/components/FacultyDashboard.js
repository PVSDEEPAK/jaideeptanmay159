import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Box,
  Avatar,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Assignment as AssignmentIcon,
  Schedule as ScheduleIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  FilterList as FilterIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { user, grievances } = state;

  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [filteredGrievances, setFilteredGrievances] = useState([]);

  const departments = [
    'Computer Science',
    'Electrical Engineering',
    'Mechanical Engineering',
    'Civil Engineering',
    'Information Technology',
    'Business Administration',
    'Humanities',
    'Sciences',
  ];

  // Filter grievances based on department and user's institution
  useEffect(() => {
    let filtered = grievances.filter(grievance => 
      grievance.institutionId === user.selectedInstitution?.id
    );

    if (selectedDepartment !== 'all') {
      filtered = filtered.filter(grievance => 
        grievance.category.toLowerCase().includes(selectedDepartment.toLowerCase()) ||
        grievance.description.toLowerCase().includes(selectedDepartment.toLowerCase())
      );
    }

    setFilteredGrievances(filtered);
  }, [grievances, user.selectedInstitution, selectedDepartment]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted':
        return 'info';
      case 'Under Review':
        return 'warning';
      case 'In Progress':
        return 'primary';
      case 'Resolved':
        return 'success';
      case 'Rejected':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Submitted':
        return <AssignmentIcon />;
      case 'Under Review':
        return <ScheduleIcon />;
      case 'In Progress':
        return <TrendingUpIcon />;
      case 'Resolved':
        return <CheckCircleIcon />;
      default:
        return <ErrorIcon />;
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const departmentStats = {
    total: filteredGrievances.length,
    submitted: filteredGrievances.filter(g => g.status === 'Submitted').length,
    inProgress: filteredGrievances.filter(g => g.status === 'In Progress' || g.status === 'Under Review').length,
    resolved: filteredGrievances.filter(g => g.status === 'Resolved').length,
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Box display="flex" alignItems="center" gap={2} mb={4}>
          <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
            <DashboardIcon />
          </Avatar>
          <Box>
            <Typography variant="h4" color="primary" gutterBottom>
              Faculty Dashboard
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Department Issues Overview - {user.selectedInstitution?.name}
            </Typography>
          </Box>
        </Box>

        {/* Department Filter */}
        <Card elevation={1} sx={{ mb: 4 }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={2} mb={2}>
              <FilterIcon color="primary" />
              <Typography variant="h6" color="primary">
                Filter by Department
              </Typography>
            </Box>
            <FormControl sx={{ minWidth: 300 }}>
              <InputLabel>Department</InputLabel>
              <Select
                value={selectedDepartment}
                label="Department"
                onChange={(e) => setSelectedDepartment(e.target.value)}
              >
                <MenuItem value="all">All Departments</MenuItem>
                {departments.map((dept) => (
                  <MenuItem key={dept} value={dept}>
                    {dept}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </CardContent>
        </Card>

        {/* Statistics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h4" color="primary">
                      {departmentStats.total}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Total Issues
                    </Typography>
                  </Box>
                  <AssignmentIcon color="primary" sx={{ fontSize: 40 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h4" color="info.main">
                      {departmentStats.submitted}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      New Submissions
                    </Typography>
                  </Box>
                  <ScheduleIcon color="info" sx={{ fontSize: 40 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h4" color="warning.main">
                      {departmentStats.inProgress}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      In Progress
                    </Typography>
                  </Box>
                  <TrendingUpIcon color="warning" sx={{ fontSize: 40 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={2}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h4" color="success.main">
                      {departmentStats.resolved}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Resolved
                    </Typography>
                  </Box>
                  <CheckCircleIcon color="success" sx={{ fontSize: 40 }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Department Issues List */}
        <Card elevation={2}>
          <CardContent>
            <Typography variant="h5" gutterBottom color="primary">
              Department Issues
            </Typography>
            {filteredGrievances.length > 0 ? (
              <List sx={{ maxHeight: 500, overflow: 'auto' }}>
                {filteredGrievances.map((grievance, index) => (
                  <React.Fragment key={grievance.id}>
                    <ListItem
                      sx={{
                        border: '1px solid',
                        borderColor: 'divider',
                        borderRadius: 2,
                        mb: 1,
                        cursor: 'pointer',
                      }}
                      onClick={() => navigate('/status-tracking')}
                    >
                      <ListItemIcon>
                        {getStatusIcon(grievance.status)}
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                              {grievance.referenceId}
                            </Typography>
                            <Chip
                              label={grievance.status}
                              size="small"
                              color={getStatusColor(grievance.status)}
                              variant="outlined"
                            />
                          </Box>
                        }
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.secondary" noWrap>
                              {grievance.description}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {formatDate(grievance.submittedAt)}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < filteredGrievances.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            ) : (
              <Box textAlign="center" py={4}>
                <Typography variant="body1" color="text.secondary">
                  No issues found for the selected department
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="outlined"
            onClick={() => navigate('/dashboard')}
            sx={{ mr: 2 }}
          >
            Back to Dashboard
          </Button>
          <Button
            variant="contained"
            onClick={() => navigate('/anonymous-feedback')}
          >
            Submit New Issue
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default FacultyDashboard;
