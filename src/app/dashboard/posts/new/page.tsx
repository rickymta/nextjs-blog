'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { TiptapEditor } from '@/components/editor/TiptapEditor'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Alert,
} from '@mui/material'
import {
  Save as SaveIcon,
  Publish as PublishIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface Category {
  id: string
  name: string
  slug: string
}

export default function NewPostPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    excerpt: '',
    coverImage: '',
    categoryId: '',
  })
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      const data = await response.json()
      setCategories(data.categories || [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
    setError('')
  }

  const handleSubmit = async (status: 'DRAFT' | 'PENDING') => {
    if (!formData.title || !formData.content || !formData.categoryId) {
      setError('Title, content, and category are required')
      return
    }

    setLoading(true)
    setError('')

    try {
      const token = localStorage.getItem('accessToken')
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...formData,
          status,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(data.message)
        setTimeout(() => {
          router.push('/dashboard/posts')
        }, 1500)
      } else {
        setError(data.error || 'Failed to create post')
      }
    } catch (submitError) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <Box>
        <Box display="flex" alignItems="center" mb={3}>
          <Button
            component={Link}
            href="/dashboard/posts"
            startIcon={<ArrowBackIcon />}
            sx={{ mr: 2 }}
          >
            Back to Posts
          </Button>
          <Typography variant="h4" component="h1">
            Create New Post
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 3 }}>
            {success}
          </Alert>
        )}

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 8 }}>
            <Card>
              <CardContent>
                <Box mb={3}>
                  <TextField
                    fullWidth
                    label="Post Title"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    disabled={loading}
                    required
                  />
                </Box>

                <Box mb={3}>
                  <Typography variant="h6" gutterBottom>
                    Content
                  </Typography>
                  <TiptapEditor
                    content={formData.content}
                    onChange={(content) => handleChange('content', content)}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Post Settings
                </Typography>

                <Box mb={3}>
                  <FormControl fullWidth required>
                    <InputLabel>Category</InputLabel>
                    <Select
                      value={formData.categoryId}
                      onChange={(e) => handleChange('categoryId', e.target.value)}
                      disabled={loading}
                      label="Category"
                    >
                      {categories.map((category) => (
                        <MenuItem key={category.id} value={category.id}>
                          {category.name}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <Box mb={3}>
                  <TextField
                    fullWidth
                    label="Cover Image URL"
                    value={formData.coverImage}
                    onChange={(e) => handleChange('coverImage', e.target.value)}
                    disabled={loading}
                    placeholder="https://example.com/image.jpg"
                  />
                </Box>

                <Box mb={3}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Excerpt (Optional)"
                    value={formData.excerpt}
                    onChange={(e) => handleChange('excerpt', e.target.value)}
                    disabled={loading}
                    placeholder="Brief description of your post..."
                  />
                </Box>

                <Box display="flex" flexDirection="column" gap={2}>
                  <Button
                    variant="outlined"
                    startIcon={<SaveIcon />}
                    onClick={() => handleSubmit('DRAFT')}
                    disabled={loading}
                    fullWidth
                  >
                    Save as Draft
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<PublishIcon />}
                    onClick={() => handleSubmit('PENDING')}
                    disabled={loading}
                    fullWidth
                  >
                    Submit for Review
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </DashboardLayout>
  )
}