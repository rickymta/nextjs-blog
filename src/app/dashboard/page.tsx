'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Button,
} from '@mui/material'
import {
  Article as ArticleIcon,
  TrendingUp as TrendingUpIcon,
  Comment as CommentIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material'
import Link from 'next/link'

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Posts',
      value: '12',
      icon: <ArticleIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      color: 'primary.main',
    },
    {
      title: 'Total Views',
      value: '1,234',
      icon: <VisibilityIcon sx={{ fontSize: 40, color: 'success.main' }} />,
      color: 'success.main',
    },
    {
      title: 'Total Comments',
      value: '56',
      icon: <CommentIcon sx={{ fontSize: 40, color: 'warning.main' }} />,
      color: 'warning.main',
    },
    {
      title: 'Engagement',
      value: '78%',
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: 'error.main' }} />,
      color: 'error.main',
    },
  ]

  return (
    <DashboardLayout>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Dashboard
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
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" component="h2" gutterBottom>
                    Quick Actions
                  </Typography>
                  <Box display="flex" flexDirection="column" gap={2}>
                    <Button
                      component={Link}
                      href="/dashboard/posts/new"
                      variant="contained"
                      color="primary"
                      startIcon={<ArticleIcon />}
                      fullWidth
                    >
                      Create New Post
                    </Button>
                    <Button
                      component={Link}
                      href="/dashboard/posts"
                      variant="outlined"
                      color="primary"
                      fullWidth
                    >
                      Manage Posts
                    </Button>
                    <Button
                      component={Link}
                      href="/dashboard/profile"
                      variant="outlined"
                      color="secondary"
                      fullWidth
                    >
                      Edit Profile
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
            
            <Grid size={{ xs: 12, md: 6 }}>
              <Card>
                <CardContent>
                  <Typography variant="h6" component="h2" gutterBottom>
                    Recent Activity
                  </Typography>
                  <Box>
                    <Typography variant="body2" color="textSecondary" paragraph>
                      • Post &ldquo;Next.js Best Practices&rdquo; published 2 days ago
                    </Typography>
                    <Typography variant="body2" color="textSecondary" paragraph>
                      • 3 new comments on &ldquo;React Hooks Guide&rdquo;
                    </Typography>
                    <Typography variant="body2" color="textSecondary" paragraph>
                      • Post &ldquo;TypeScript Tips&rdquo; is pending approval
                    </Typography>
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