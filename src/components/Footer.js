import React from 'react';
import { Box, Typography, Container, Link, Fade, Grow } from '@mui/material';
import { School as SchoolIcon } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box 
      sx={{ 
        bgcolor: 'rgba(15, 23, 42, 0.95)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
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
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grow in timeout={1000}>
          <Box sx={{ textAlign: 'center' }}>
            {/* Logo and Title */}
            <Fade in timeout={1200}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                mb: 3,
              }}>
                <Box sx={{
                  p: 1,
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.2) 0%, rgba(139, 92, 246, 0.2) 100%)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  mr: 2,
                }}>
                  <SchoolIcon sx={{ fontSize: 24, color: '#38bdf8' }} />
                </Box>
                
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #38bdf8 0%, #8b5cf6 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.02em',
                  }}
                >
                  Grievance Redressal System
                </Typography>
              </Box>
            </Fade>

            {/* Copyright */}
            <Fade in timeout={1400}>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.7)',
                  mb: 2,
                  fontSize: '0.95rem',
                }}
              >
                © {new Date().getFullYear()} Grievance Redressal System. All rights reserved.
              </Typography>
            </Fade>

            {/* Links */}
            <Fade in timeout={1600}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                gap: 3, 
                flexWrap: 'wrap',
                mb: 2,
              }}>
                <Link 
                  href="#" 
                  color="inherit" 
                  underline="hover"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: '#38bdf8',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Privacy Policy
                </Link>
                <Link 
                  href="#" 
                  color="inherit" 
                  underline="hover"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: '#38bdf8',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Terms of Service
                </Link>
                <Link 
                  href="#" 
                  color="inherit" 
                  underline="hover"
                  sx={{
                    color: 'rgba(255, 255, 255, 0.7)',
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      color: '#38bdf8',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Contact Support
                </Link>
              </Box>
            </Fade>

            {/* Tagline */}
            <Fade in timeout={1800}>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: 'rgba(255, 255, 255, 0.5)',
                  fontSize: '0.8rem',
                  fontStyle: 'italic',
                }}
              >
                Building trust through transparency and technology
              </Typography>
            </Fade>
          </Box>
        </Grow>
      </Container>
    </Box>
  );
};

export default Footer;


