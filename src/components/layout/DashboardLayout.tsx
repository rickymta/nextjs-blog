'use client'

import * as React from 'react'
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material'
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Article as ArticleIcon,
  Person as PersonIcon,
  Category as CategoryIcon,
  Comment as CommentIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from '@mui/icons-material'
import { useTheme } from 'next-themes'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

const drawerWidth = 240

interface DashboardLayoutProps {
  children: React.ReactNode
  isAdmin?: boolean
}

interface MenuItem {
  text: string
  icon: React.ReactElement
  href: string
}

export function DashboardLayout({ children, isAdmin = false }: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const [userMenuAnchor, setUserMenuAnchor] = React.useState<null | HTMLElement>(null)
  const { theme, setTheme } = useTheme()
  const router = useRouter()

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget)
  }

  const handleCloseUserMenu = () => {
    setUserMenuAnchor(null)
  }

  const handleLogout = () => {
    // Implement logout logic
    handleCloseUserMenu()
    router.push('/auth/login')
  }

  const menuItems: MenuItem[] = isAdmin
    ? [
        { text: 'Dashboard', icon: <DashboardIcon />, href: '/admin' },
        { text: 'Posts', icon: <ArticleIcon />, href: '/admin/posts' },
        { text: 'Users', icon: <PersonIcon />, href: '/admin/users' },
        { text: 'Categories', icon: <CategoryIcon />, href: '/admin/categories' },
        { text: 'Comments', icon: <CommentIcon />, href: '/admin/comments' },
        { text: 'Settings', icon: <SettingsIcon />, href: '/admin/settings' },
      ]
    : [
        { text: 'Dashboard', icon: <DashboardIcon />, href: '/dashboard' },
        { text: 'My Posts', icon: <ArticleIcon />, href: '/dashboard/posts' },
        { text: 'New Post', icon: <ArticleIcon />, href: '/dashboard/posts/new' },
        { text: 'Profile', icon: <PersonIcon />, href: '/dashboard/profile' },
        { text: 'Settings', icon: <SettingsIcon />, href: '/dashboard/settings' },
      ]

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          {isAdmin ? 'Admin Panel' : 'Dashboard'}
        </Typography>
      </Toolbar>
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={Link} href={item.href}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  )

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Next.js Blog
          </Typography>
          
          <IconButton
            color="inherit"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          
          <IconButton color="inherit" onClick={handleUserMenu}>
            <Avatar sx={{ width: 32, height: 32 }}>U</Avatar>
          </IconButton>
          
          <Menu
            anchorEl={userMenuAnchor}
            open={Boolean(userMenuAnchor)}
            onClose={handleCloseUserMenu}
          >
            <MenuItem onClick={handleCloseUserMenu}>Profile</MenuItem>
            <MenuItem onClick={handleCloseUserMenu}>Settings</MenuItem>
            <MenuItem onClick={handleLogout}>
              <LogoutIcon sx={{ mr: 1 }} />
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>
      
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  )
}