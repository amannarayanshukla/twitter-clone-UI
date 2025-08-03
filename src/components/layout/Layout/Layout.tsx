// src/components/layout/Layout/Layout.tsx
import React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';

const LayoutContainer = styled(Box)`
  display: grid;
  grid-template-columns: 275px minmax(600px, 1fr) 350px;
  max-width: 1265px;
  margin: 0 auto;
  min-height: 100vh;

  @media (max-width: 1200px) {
    grid-template-columns: 275px minmax(600px, 1fr);
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return <LayoutContainer>{children}</LayoutContainer>;
};

export default Layout;
