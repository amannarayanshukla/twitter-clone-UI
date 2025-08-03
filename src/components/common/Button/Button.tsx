// src/components/common/Button/Button.tsx
import React from 'react';
import { Button as MuiButton, ButtonProps } from '@mui/material';
import { styled } from '@mui/material/styles';

const StyledButton = styled(MuiButton)`
  border-radius: 50px;
  text-transform: none;
  padding: 8px 20px;
  font-weight: bold;
`;

export const Button: React.FC<ButtonProps> = (props) => {
    return <StyledButton {...props} />;
};
