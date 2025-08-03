// src/components/layout/Sidebar/Sidebar.tsx
import React from 'react';
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import {
    Home,
    Search,
    NotificationsNone,
    MailOutline,
    Person
} from '@mui/icons-material';

const SidebarContainer = styled(Box)`
  padding: 20px;
  border-right: 1px solid #e6ecf0;
  height: 100%;
`;

const SidebarItem = styled(Box)`
  display: flex;
  align-items: center;
  padding: 12px;
  cursor: pointer;
  transition: background-color 0.2s;
  
  &:hover {
    background-color: rgba(29, 161, 242, 0.1);
    border-radius: 30px;
  }
`;

const SidebarText = styled(Typography)`
  margin-left: 20px;
  font-size: 1.1rem;
`;

const Sidebar: React.FC = () => {
    return (
        <SidebarContainer>
            <SidebarItem>
                <Home />
                <SidebarText>Home</SidebarText>
            </SidebarItem>
            <SidebarItem>
                <Search />
                <SidebarText>Explore</SidebarText>
            </SidebarItem>
            <SidebarItem>
                <NotificationsNone />
                <SidebarText>Notifications</SidebarText>
            </SidebarItem>
            <SidebarItem>
                <MailOutline />
                <SidebarText>Messages</SidebarText>
            </SidebarItem>
            <SidebarItem>
                <Person />
                <SidebarText>Profile</SidebarText>
            </SidebarItem>
        </SidebarContainer>
    );
};

export default Sidebar;
