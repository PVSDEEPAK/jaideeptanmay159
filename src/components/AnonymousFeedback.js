import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
  Fade,
  Grow,
  Zoom,
} from '@mui/material';
import {
  Send as SendIcon,
  Add as AddIcon,
  AttachFile as AttachFileIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

const AnonymousFeedback = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { categories } = state;
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    priority: 'Medium',
    location: '',
    dateTime: '',
    attachments: [],
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  React.useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleInputChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value
    }));
    
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    setFormData(prev => ({
      ...prev,
      attachments: [...prev.attachments, ...files]
    }));
  };

  const removeFile = (index) => {
    setFormData(prev => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index)
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (!formData.category) {
      newErrors.category = 'Category is required';
    }
    
    if (!formData.location.trim()) {
      newErrors.location = 'Location of incident is required';
    }
    
    if (!formData.dateTime) {
      newErrors.dateTime = 'Date & time of incident is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    
    if (validateForm()) {
      // Simulate form submission
      setIsSubmitted(true);
      
      // Show success message and redirect after 2 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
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
                  Submit Feedback
                </Typography>
              </Fade>
              
              <Fade in={isLoaded} timeout={1400}>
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
                  Share your concerns, suggestions, or report issues. Your feedback helps us improve.
                </Typography>
              </Fade>
            </Box>

            {/* Success Message */}
            {isSubmitted && (
              <Fade in={isSubmitted} timeout={500}>
                <Alert 
                  severity="success" 
                  sx={{ 
                    mb: 4,
                    borderRadius: '16px',
                    background: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    color: 'rgba(255, 255, 255, 0.9)',
                    '& .MuiAlert-icon': {
                      color: '#10b981',
                    },
                  }}
                >
                  <Typography variant="body1">
                    <strong>Success!</strong> Your feedback has been submitted. Redirecting to dashboard...
                  </Typography>
                </Alert>
              </Fade>
            )}

            {/* Feedback Form */}
            <Fade in={isLoaded} timeout={1600}>
              <Box component="form" onSubmit={handleSubmit}>
                <Grid container spacing={4}>
                  {/* Title */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Title *"
                      placeholder="Brief description of your feedback"
                      value={formData.title}
                      onChange={handleInputChange('title')}
                      error={!!errors.title}
                      helperText={errors.title}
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
                        '& .MuiFormHelperText-root': {
                          color: '#fca5a5',
                        },
                      }}
                    />
                  </Grid>

                  {/* Category */}
                  <Grid item xs={12}>
                    <FormControl fullWidth error={!!errors.category}>
                      <InputLabel id="category-label" sx={{ 
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-focused': {
                          color: '#38bdf8',
                        },
                      }}>
                        Category *
                      </InputLabel>
                      <Select
                        labelId="category-label"
                        value={formData.category}
                        label="Category *"
                        onChange={handleInputChange('category')}
                        sx={{ 
                          minHeight: 56,
                          borderRadius: '16px',
                          background: 'rgba(255, 255, 255, 0.95)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#000000',
                          '& .MuiOutlinedInput-notchedOutline': {
                            border: 'none',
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
                          '& .MuiSelect-select': {
                            color: '#000000',
                            fontWeight: 500,
                          },
                        }}
                      >
                        {categories.map((category) => (
                          <MenuItem key={category.id} value={category.id} sx={{
                            '&:hover': {
                              background: 'rgba(56, 189, 248, 0.1)',
                            },
                            color: '#000000',
                          }}>
                            {category.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Harassment Disclaimer */}
                  {formData.category === 'Harassment/Discrimination' && (
                    <Grid item xs={12}>
                      <Alert severity="error" sx={{ 
                        borderRadius: '16px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.3)',
                        color: '#fca5a5',
                        '& .MuiAlert-icon': {
                          color: '#ef4444',
                        },
                      }}>
                        <Typography variant="body2">
                          <strong>Strong Disclaimer:</strong> Ragging/harassing is a criminal offense.
                          Submitting a false complaint or false accusation will result in severe legal action.
                          Please ensure your report is accurate and truthful.
                        </Typography>
                      </Alert>
                    </Grid>
                  )}

                  {/* Priority */}
                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel id="priority-label" sx={{ 
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-focused': {
                          color: '#38bdf8',
                        },
                      }}>
                        Priority
                      </InputLabel>
                      <Select
                        labelId="priority-label"
                        value={formData.priority}
                        label="Priority"
                        onChange={handleInputChange('priority')}
                        sx={{ 
                          borderRadius: '16px',
                          background: 'rgba(255, 255, 255, 0.95)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                          color: '#000000',
                          '& .MuiOutlinedInput-notchedOutline': {
                            border: 'none',
                          },
                          '&:hover': {
                            background: 'rgba(255, 255, 255, 0.98)',
                            borderColor: 'rgba(56, 189, 248, 0.5)',
                          },
                          '& .MuiSvgIcon-root': {
                            color: '#000000',
                          },
                          '& .MuiSelect-select': {
                            color: '#000000',
                            fontWeight: 500,
                          },
                        }}
                      >
                        <MenuItem value="Low" sx={{ color: '#000000' }}>Low</MenuItem>
                        <MenuItem value="Medium" sx={{ color: '#000000' }}>Medium</MenuItem>
                        <MenuItem value="High" sx={{ color: '#000000' }}>High</MenuItem>
                        <MenuItem value="Critical" sx={{ color: '#000000' }}>Critical</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  {/* Location */}
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Location of Incident *"
                      placeholder="e.g., Room 101, Building A"
                      value={formData.location}
                      onChange={handleInputChange('location')}
                      error={!!errors.location}
                      helperText={errors.location}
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
                        '& .MuiFormHelperText-root': {
                          color: '#fca5a5',
                        },
                      }}
                    />
                  </Grid>

                  {/* Date & Time */}
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Date & Time of Incident *"
                      type="datetime-local"
                      value={formData.dateTime}
                      onChange={handleInputChange('dateTime')}
                      error={!!errors.dateTime}
                      helperText={errors.dateTime}
                      InputLabelProps={{
                        shrink: true,
                      }}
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
                        '& .MuiFormHelperText-root': {
                          color: '#fca5a5',
                        },
                      }}
                    />
                  </Grid>

                  {/* Description */}
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Description *"
                      placeholder="Detailed description of your feedback or issue"
                      value={formData.description}
                      onChange={handleInputChange('description')}
                      error={!!errors.description}
                      helperText={errors.description}
                      multiline
                      rows={4}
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
                        '& .MuiFormHelperText-root': {
                          color: '#fca5a5',
                        },
                      }}
                    />
                  </Grid>

                  {/* File Upload */}
                  <Grid item xs={12}>
                    <Box sx={{ mb: 2 }}>
                  <input
                    accept="image/*,.pdf,.doc,.docx"
                    style={{ display: 'none' }}
                    id="file-upload"
                    multiple
                    type="file"
                    onChange={handleFileChange}
                  />
                  <label htmlFor="file-upload">
                    <Button
                      variant="outlined"
                      component="span"
                      startIcon={<AttachFileIcon />}
                      sx={{
                        borderRadius: '16px',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        color: 'rgba(255, 255, 255, 0.9)',
                        '&:hover': {
                          borderColor: '#38bdf8',
                          background: 'rgba(56, 189, 248, 0.1)',
                        },
                      }}
                    >
                      Attach Files
                    </Button>
                  </label>
                </Box>

                {/* File List */}
                {formData.attachments.length > 0 && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 2 }}>
                      Attached Files:
                    </Typography>
                    {formData.attachments.map((file, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          p: 2,
                          mb: 1,
                          borderRadius: '12px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}
                      >
                        <Box>
                          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.9)' }}>
                            {file.name}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.6)' }}>
                            {formatFileSize(file.size)}
                          </Typography>
                        </Box>
                        <Button
                          size="small"
                          onClick={() => removeFile(index)}
                          sx={{
                            color: '#ef4444',
                            '&:hover': {
                              background: 'rgba(239, 68, 68, 0.1)',
                            },
                          }}
                        >
                          Remove
                        </Button>
                      </Box>
                    ))}
                  </Box>
                )}
                  </Grid>
                </Grid>

                {/* Submit Button */}
                <Box sx={{ mt: 6, textAlign: 'center' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    endIcon={<SendIcon />}
                    disabled={isSubmitted}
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
                    {isSubmitted ? 'Submitted!' : 'Submit Feedback'}
                  </Button>
                </Box>
              </Box>
            </Fade>
          </Paper>
        </Grow>
      </Container>
    </Box>
  );
};

export default AnonymousFeedback;