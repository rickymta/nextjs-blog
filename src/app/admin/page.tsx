'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
} from '@mui/material'
import {
  People as PeopleIcon,
  Article as ArticleIcon,
  Category as CategoryIcon,
  Comment as CommentIcon,
  Warning as WarningIcon,
} from '@mui/icons-material'

export default function AdminPage() {
  const stats = [
    {
      title: 'Total Users',
      value: '2,340',
      icon: <PeopleIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      change: '+12%',
      changeColor: 'success.main',
    },
    {
      title: 'Total Posts',
      value: '1,567',
      icon: <ArticleIcon sx={{ fontSize: 40, color: 'success.main' }} />,
      change: '+8%',
      changeColor: 'success.main',
    },
    {
      title: 'Categories',
      value: '23',
      icon: <CategoryIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
      change: '+2',
      changeColor: 'info.main',
    },
    {
      title: 'Comments',
      value: '4,892',
      icon: <CommentIcon sx={{ fontSize: 40, color: 'error.main' }} />,
      change: '+15%',
      changeColor: 'success.main',
    },
  ]

  const pendingItems = [
    { type: 'Post', title: 'Introduction to Next.js 13', author: 'john_doe' },
    { type: 'User', title: 'Registration approval needed', author: 'jane_smith' },
    { type: 'Comment', title: 'Comment moderation required', author: 'user123' },
    { type: 'Post', title: 'React Performance Tips', author: 'dev_expert' },
  ]

  return (
    <DashboardLayout isAdmin>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          {stats.map((stat, index) => (
            <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
              <Card>
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Typography variant="h6" component="div" color="textSecondary">
                        {stat.title}
                      </Typography>
                      <Typography variant="h4" component="div" fontWeight="bold">
                        {stat.value}
                      </Typography>
                      <Chip
                        label={stat.change}
                        size="small"
                        sx={{ 
                          mt: 1, 
                          color: 'white',
                          bgcolor: stat.changeColor 
                        }}
                      />
                    </Box>
                    {stat.icon}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box mt={4}>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" component="h2" gutterBottom>
                    Pending Approvals
                  </Typography>
                  <Box>
                    {pendingItems.map((item, index) => (
                      <Box
                        key={index}
                        display="flex"
                        alignItems="center"
                        justifyContent="space-between"
                        py={2}
                        borderBottom="1px solid"
                        borderColor="divider"
                      >
                        <Box display="flex" alignItems="center" gap={2}>
                          <WarningIcon color="warning" />
                          <Box>
                            <Typography variant="body1" fontWeight="medium">
                              {item.title}
                            </Typography>
                            <Typography variant="body2" color="textSecondary">
                              {item.type} by {item.author}
                            </Typography>
                          </Box>
                        </Box>
                        <Chip
                          label={item.type}
                          variant="outlined"
                          size="small"
                          color={
                            item.type === 'Post' ? 'primary' :
                            item.type === 'User' ? 'success' : 'warning'
                          }
                        />
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, md: 4 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" component="h2" gutterBottom>
                    System Status
                  </Typography>
                  <Box display="flex" flexDirection="column" gap={2}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2">Database</Typography>
                      <Chip label="Online" color="success" size="small" />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2">API Server</Typography>
                      <Chip label="Online" color="success" size="small" />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2">Telegram Bot</Typography>
                      <Chip label="Connected" color="success" size="small" />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2">Storage</Typography>
                      <Chip label="78% Used" color="warning" size="small" />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </DashboardLayout>
  )
}