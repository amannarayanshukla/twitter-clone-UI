// src/App.tsx
import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { theme } from './styles/theme';
import Layout from './components/layout/Layout/Layout';
import Sidebar from './components/layout/Sidebar/Sidebar';
import { TweetBox } from './components/features/tweet/TweetBox/TweetBox';
import Box from '@mui/material/Box';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <Layout>
                <Sidebar />
                <Box component="main" sx={{ borderRight: '1px solid #e6ecf0' }}>
                    <TweetBox />
                </Box>
                <Box component="aside" sx={{ display: { xs: 'none', lg: 'block' } }}>
                    Trending Section
                </Box>
            </Layout>
        </ThemeProvider>
    );
}

export default App;
