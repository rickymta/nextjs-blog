'use client'

import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Box,
  Button,
  Pagination,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  AppBar,
  Toolbar,
  IconButton,
} from '@mui/material'
import {
  Search as SearchIcon,
  Home as HomeIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
} from '@mui/icons-material'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { formatDate, getReadingTime } from '@/lib/utils'
import { useTheme } from 'next-themes'

interface Post {
  id: string
  title: string
  excerpt: string
  coverImage?: string
  createdAt: string
  author: {
    username: string
    firstName?: string
    lastName?: string
  }
  category: {
    name: string
    slug: string
  }
  _count: {
    comments: number
  }
}

interface Category {
  id: string
  name: string
  slug: string
}

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    fetchPosts()
  }, [currentPage, selectedCategory])

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchPosts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: '9',
        status: 'PUBLISHED',
      })
      
      if (selectedCategory) {
        params.append('category', selectedCategory)
      }

      const response = await fetch(`/api/posts?${params}`)
      const data = await response.json()
      setPosts(data.posts || [])
      setTotalPages(data.pagination?.totalPages || 1)
    } catch (error) {
      console.error('Failed to fetch posts:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories')
      const data = await response.json()
      setCategories(data.categories || [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const handlePageChange = (_event: React.ChangeEvent<unknown>, page: number) => {
    setCurrentPage(page)
  }

  const getAuthorName = (author: Post['author']) => {
    if (author.firstName) {
      return `${author.firstName} ${author.lastName || ''}`.trim()
    }
    return author.username
  }

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Blog Posts
          </Typography>
          
          <IconButton color="inherit" component={Link} href="/">
            <HomeIcon />
          </IconButton>
          
          <IconButton
            color="inherit"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {theme === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom textAlign="center">
          Latest Blog Posts
        </Typography>
        
        <Typography variant="h6" color="textSecondary" textAlign="center" paragraph>
          Discover insights, tutorials, and stories from our community
        </Typography>

        {/* Filters */}
        <Box mb={4}>
          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, md: 4 }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
                }}
              />
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <FormControl fullWidth>
                <InputLabel>Category</InputLabel>
                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  label="Category"
                >
                  <MenuItem value="">All Categories</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.slug}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, md: 4 }}>
              <Button
                variant="outlined"
                onClick={() => {
                  setSelectedCategory('')
                  setSearchTerm('')
                  setCurrentPage(1)
                }}
                fullWidth
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </Box>

        {/* Posts Grid */}
        {loading ? (
          <Typography textAlign="center">Loading posts...</Typography>
        ) : (
          <>
            <Grid container spacing={3}>
              {filteredPosts.map((post) => (
                <Grid size={{ xs: 12, md: 6, lg: 4 }} key={post.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {post.coverImage && (
                      <CardMedia
                        component="img"
                        height="200"
                        image={post.coverImage}
                        alt={post.title}
                      />
                    )}
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Box mb={1}>
                        <Chip
                          label={post.category.name}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      </Box>
                      
                      <Typography variant="h6" component="h2" gutterBottom>
                        <Link 
                          href={`/posts/${post.id}`}
                          style={{ textDecoration: 'none', color: 'inherit' }}
                        >
                          {post.title}
                        </Link>
                      </Typography>
                      
                      <Typography variant="body2" color="textSecondary" paragraph>
                        {post.excerpt}
                      </Typography>
                      
                      <Box display="flex" justifyContent="space-between" alignItems="center" mt={2}>
                        <Typography variant="caption" color="textSecondary">
                          By {getAuthorName(post.author)}
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {formatDate(post.createdAt)}
                        </Typography>
                      </Box>
                      
                      <Box display="flex" justifyContent="space-between" alignItems="center" mt={1}>
                        <Typography variant="caption" color="textSecondary">
                          {post._count.comments} comments
                        </Typography>
                        <Typography variant="caption" color="textSecondary">
                          {getReadingTime(post.excerpt)} min read
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {filteredPosts.length === 0 && !loading && (
              <Box textAlign="center" py={4}>
                <Typography variant="h6" color="textSecondary">
                  No posts found
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  Try adjusting your search terms or filters
                </Typography>
              </Box>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Box display="flex" justifyContent="center" mt={4}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </>
  )
}