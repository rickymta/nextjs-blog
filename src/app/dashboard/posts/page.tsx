'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Menu,
  MenuItem,
} from '@mui/material'
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
} from '@mui/icons-material'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { formatDate } from '@/lib/utils'

interface Post {
  id: string
  title: string
  status: 'DRAFT' | 'PENDING' | 'PUBLISHED' | 'REJECTED'
  createdAt: string
  publishedAt?: string
  category: {
    name: string
  }
  _count: {
    comments: number
  }
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [menuAnchor, setMenuAnchor] = useState<{ [key: string]: HTMLElement | null }>({})

  useEffect(() => {
    fetchPosts()
  }, [])

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem('accessToken')
      const response = await fetch('/api/posts', {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      })
      const data = await response.json()
      setPosts(data.posts || [])
    } catch (error) {
      console.error('Failed to fetch posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, postId: string) => {
    setMenuAnchor({ ...menuAnchor, [postId]: event.currentTarget })
  }

  const handleMenuClose = (postId: string) => {
    setMenuAnchor({ ...menuAnchor, [postId]: null })
  }

  const handleDeletePost = async (postId: string) => {
    if (confirm('Are you sure you want to delete this post?')) {
      try {
        const token = localStorage.getItem('accessToken')
        await fetch(`/api/posts/${postId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })
        fetchPosts()
      } catch (error) {
        console.error('Failed to delete post:', error)
      }
    }
    handleMenuClose(postId)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PUBLISHED':
        return 'success'
      case 'PENDING':
        return 'warning'
      case 'DRAFT':
        return 'info'
      case 'REJECTED':
        return 'error'
      default:
        return 'default'
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <Typography>Loading...</Typography>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1">
            My Posts
          </Typography>
          <Button
            component={Link}
            href="/dashboard/posts/new"
            variant="contained"
            startIcon={<AddIcon />}
          >
            Create New Post
          </Button>
        </Box>

        <Card>
          <CardContent>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Title</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Comments</TableCell>
                    <TableCell>Created</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {posts.map((post) => (
                    <TableRow key={post.id}>
                      <TableCell>
                        <Typography variant="body1" fontWeight="medium">
                          {post.title}
                        </Typography>
                      </TableCell>
                      <TableCell>{post.category.name}</TableCell>
                      <TableCell>
                        <Chip
                          label={post.status}
                          color={getStatusColor(post.status) as 'success' | 'warning' | 'info' | 'error' | 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>{post._count.comments}</TableCell>
                      <TableCell>{formatDate(post.createdAt)}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={(e) => handleMenuOpen(e, post.id)}
                        >
                          <MoreVertIcon />
                        </IconButton>
                        <Menu
                          anchorEl={menuAnchor[post.id]}
                          open={Boolean(menuAnchor[post.id])}
                          onClose={() => handleMenuClose(post.id)}
                        >
                          <MenuItem component={Link} href={`/posts/${post.id}`}>
                            <VisibilityIcon sx={{ mr: 1 }} />
                            View
                          </MenuItem>
                          <MenuItem component={Link} href={`/dashboard/posts/${post.id}/edit`}>
                            <EditIcon sx={{ mr: 1 }} />
                            Edit
                          </MenuItem>
                          <MenuItem onClick={() => handleDeletePost(post.id)}>
                            <DeleteIcon sx={{ mr: 1 }} />
                            Delete
                          </MenuItem>
                        </Menu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            {posts.length === 0 && (
              <Box textAlign="center" py={4}>
                <Typography variant="body1" color="textSecondary">
                  No posts found. Create your first post to get started!
                </Typography>
                <Button
                  component={Link}
                  href="/dashboard/posts/new"
                  variant="contained"
                  sx={{ mt: 2 }}
                >
                  Create Post
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </DashboardLayout>
  )
}