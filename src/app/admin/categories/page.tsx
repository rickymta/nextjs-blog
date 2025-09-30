'use client'

import { DashboardLayout } from '@/components/layout/DashboardLayout'
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Chip,
} from '@mui/material'
import {
  Add as AddIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Category as CategoryIcon,
} from '@mui/icons-material'
import { useState, useEffect } from 'react'
import { formatDate } from '@/lib/utils'

interface Category {
  id: string
  name: string
  slug: string
  description?: string
  color?: string
  createdAt: string
  _count: {
    posts: number
    followers: number
  }
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [menuAnchor, setMenuAnchor] = useState<{ [key: string]: HTMLElement | null }>({})
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '',
  })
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
    } catch (fetchError) {
      console.error('Failed to fetch categories:', fetchError)
    } finally {
      setLoading(false)
    }
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, categoryId: string) => {
    setMenuAnchor({ ...menuAnchor, [categoryId]: event.currentTarget })
  }

  const handleMenuClose = (categoryId: string) => {
    setMenuAnchor({ ...menuAnchor, [categoryId]: null })
  }

  const handleCreateNew = () => {
    setEditingCategory(null)
    setFormData({ name: '', description: '', color: '' })
    setDialogOpen(true)
  }

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setFormData({
      name: category.name,
      description: category.description || '',
      color: category.color || '',
    })
    setDialogOpen(true)
    handleMenuClose(category.id)
  }

  const handleDelete = async (categoryId: string) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        const token = localStorage.getItem('accessToken')
        const response = await fetch(`/api/categories/${categoryId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        })

        if (response.ok) {
          setSuccess('Category deleted successfully')
          fetchCategories()
        } else {
          const data = await response.json()
          setError(data.error || 'Failed to delete category')
        }
      } catch (error) {
        setError('Network error. Please try again.')
      }
    }
    handleMenuClose(categoryId)
  }

  const handleSubmit = async () => {
    if (!formData.name) {
      setError('Category name is required')
      return
    }

    try {
      const token = localStorage.getItem('accessToken')
      const url = editingCategory 
        ? `/api/categories/${editingCategory.id}`
        : '/api/categories'
      
      const method = editingCategory ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setSuccess(data.message)
        setDialogOpen(false)
        fetchCategories()
      } else {
        setError(data.error || 'Failed to save category')
      }
    } catch (submitError) {
      setError('Network error. Please try again.')
    }
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingCategory(null)
    setFormData({ name: '', description: '', color: '' })
    setError('')
  }

  if (loading) {
    return (
      <DashboardLayout isAdmin>
        <Typography>Loading...</Typography>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout isAdmin>
      <Box>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h4" component="h1">
            Categories
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreateNew}
          >
            Create Category
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {success && (
          <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
            {success}
          </Alert>
        )}

        <Card>
          <CardContent>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Posts</TableCell>
                    <TableCell>Followers</TableCell>
                    <TableCell>Created</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={2}>
                          <CategoryIcon 
                            sx={{ 
                              color: category.color || 'text.secondary',
                              fontSize: 20 
                            }} 
                          />
                          <Box>
                            <Typography variant="body1" fontWeight="medium">
                              {category.name}
                            </Typography>
                            <Typography variant="caption" color="textSecondary">
                              /{category.slug}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="textSecondary">
                          {category.description || 'No description'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={category._count.posts} 
                          size="small" 
                          color="primary" 
                          variant="outlined" 
                        />
                      </TableCell>
                      <TableCell>
                        <Chip 
                          label={category._count.followers} 
                          size="small" 
                          color="secondary" 
                          variant="outlined" 
                        />
                      </TableCell>
                      <TableCell>{formatDate(category.createdAt)}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={(e) => handleMenuOpen(e, category.id)}
                        >
                          <MoreVertIcon />
                        </IconButton>
                        <Menu
                          anchorEl={menuAnchor[category.id]}
                          open={Boolean(menuAnchor[category.id])}
                          onClose={() => handleMenuClose(category.id)}
                        >
                          <MenuItem onClick={() => handleEdit(category)}>
                            <EditIcon sx={{ mr: 1 }} />
                            Edit
                          </MenuItem>
                          <MenuItem onClick={() => handleDelete(category.id)}>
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

            {categories.length === 0 && (
              <Box textAlign="center" py={4}>
                <CategoryIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                <Typography variant="h6" color="textSecondary" gutterBottom>
                  No categories found
                </Typography>
                <Typography variant="body2" color="textSecondary" paragraph>
                  Create your first category to organize your blog posts.
                </Typography>
                <Button variant="contained" onClick={handleCreateNew}>
                  Create Category
                </Button>
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Create/Edit Dialog */}
        <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingCategory ? 'Edit Category' : 'Create New Category'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
              <TextField
                fullWidth
                label="Category Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              
              <TextField
                fullWidth
                label="Color (Hex Code)"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                placeholder="#FF5722"
                helperText="Optional hex color code for the category"
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingCategory ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </DashboardLayout>
  )
}