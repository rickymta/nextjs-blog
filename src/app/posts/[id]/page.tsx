'use client'

import {
  Container,
  Typography,
  Box,
  Chip,
  IconButton,
  AppBar,
  Toolbar,
  Fab,
  Divider,
  Button,
  Card,
  CardContent,
  Avatar,
} from '@mui/material'
import {
  ArrowBack as ArrowBackIcon,
  Home as HomeIcon,
  DarkMode as DarkModeIcon,
  LightMode as LightModeIcon,
  MenuBook as ReadingModeIcon,
  Share as ShareIcon,
} from '@mui/icons-material'
import Comments from '@/components/comments/Comments'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { formatDateTime, getReadingTime } from '@/lib/utils'
import { useTheme } from 'next-themes'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import { toggleReadingMode } from '@/store/slices/themeSlice'

interface Post {
  id: string
  title: string
  content: string
  excerpt: string
  coverImage?: string
  createdAt: string
  publishedAt?: string
  author: {
    id: string
    username: string
    firstName?: string
    lastName?: string
    avatar?: string
  }
  category: {
    id: string
    name: string
    slug: string
  }
  comments: Array<{
    id: string
    content: string
    createdAt: string
    user: {
      username: string
      firstName?: string
      lastName?: string
      avatar?: string
    }
    replies: Array<{
      id: string
      content: string
      createdAt: string
      user: {
        username: string
        firstName?: string
        lastName?: string
        avatar?: string
      }
    }>
  }>
}

export default function PostDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const { theme, setTheme } = useTheme()
  const readingMode = useSelector((state: RootState) => state.theme.readingMode)
  const dispatch = useDispatch()

  useEffect(() => {
    if (params.id) {
      fetchPost(params.id as string)
    }
  }, [params.id])

  const fetchPost = async (postId: string) => {
    try {
      const response = await fetch(`/api/posts/${postId}`)
      const data = await response.json()
      if (response.ok) {
        setPost(data.post)
      } else {
        console.error('Failed to fetch post:', data.error)
      }
    } catch (error) {
      console.error('Failed to fetch post:', error)
    } finally {
      setLoading(false)
    }
  }

  const getAuthorName = (author: Post['author']) => {
    if (author.firstName) {
      return `${author.firstName} ${author.lastName || ''}`.trim()
    }
    return author.username
  }

  const handleShare = async () => {
    if (navigator.share && post) {
      try {
        await navigator.share({
          title: post.title,
          text: post.excerpt,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      // Fallback to copying URL
      navigator.clipboard.writeText(window.location.href)
      // You could show a toast notification here
    }
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>Loading post...</Typography>
      </Container>
    )
  }

  if (!post) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography>Post not found</Typography>
        <Button component={Link} href="/posts" sx={{ mt: 2 }}>
          Back to Posts
        </Button>
      </Container>
    )
  }

  return (
    <>
      {!readingMode && (
        <AppBar position="static">
          <Toolbar>
            <IconButton color="inherit" onClick={() => router.back()}>
              <ArrowBackIcon />
            </IconButton>
            
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              {post.title}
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
      )}

      <Container 
        maxWidth={readingMode ? false : "lg"} 
        className={readingMode ? 'reading-mode' : ''}
        sx={{ py: readingMode ? 0 : 4 }}
      >
        {readingMode && (
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Button
              onClick={() => dispatch(toggleReadingMode())}
              variant="outlined"
              size="small"
            >
              Exit Reading Mode
            </Button>
            <IconButton onClick={handleShare}>
              <ShareIcon />
            </IconButton>
          </Box>
        )}

        {/* Post Header */}
        <Box mb={4}>
          <Box display="flex" alignItems="center" gap={1} mb={2}>
            <Chip
              label={post.category.name}
              color="primary"
              variant="outlined"
            />
            <Typography variant="caption" color="textSecondary">
              {getReadingTime(post.content)} min read
            </Typography>
          </Box>
          
          <Typography variant="h3" component="h1" gutterBottom>
            {post.title}
          </Typography>
          
          <Box display="flex" alignItems="center" gap={2} mb={3}>
            <Avatar src={post.author.avatar} sx={{ width: 40, height: 40 }}>
              {getAuthorName(post.author).charAt(0).toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body1" fontWeight="medium">
                {getAuthorName(post.author)}
              </Typography>
              <Typography variant="caption" color="textSecondary">
                Published {formatDateTime(post.publishedAt || post.createdAt)}
              </Typography>
            </Box>
          </Box>

          {post.coverImage && (
            <Box mb={3}>
              <img
                src={post.coverImage}
                alt={post.title}
                style={{
                  width: '100%',
                  height: 'auto',
                  borderRadius: '8px',
                  maxHeight: '400px',
                  objectFit: 'cover'
                }}
              />
            </Box>
          )}
        </Box>

        {/* Post Content */}
        <Box
          mb={4}
          sx={{
            '& h1, & h2, & h3, & h4, & h5, & h6': {
              mt: 3,
              mb: 2,
            },
            '& p': {
              mb: 2,
              lineHeight: 1.7,
            },
            '& blockquote': {
              borderLeft: '4px solid',
              borderColor: 'primary.main',
              pl: 2,
              py: 1,
              my: 2,
              fontStyle: 'italic',
              bgcolor: 'action.hover',
            },
            '& pre': {
              bgcolor: 'grey.100',
              p: 2,
              borderRadius: 1,
              overflow: 'auto',
            },
            '& code': {
              bgcolor: 'grey.100',
              px: 0.5,
              py: 0.25,
              borderRadius: 0.5,
              fontSize: '0.875em',
            },
            '& img': {
              maxWidth: '100%',
              height: 'auto',
              borderRadius: 1,
            },
          }}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {!readingMode && (
          <Comments postId={post.id} />
        )}
      </Container>

      {/* Floating Action Buttons */}
      {!readingMode && (
        <>
          <Fab
            color="primary"
            sx={{ position: 'fixed', bottom: 80, right: 16 }}
            onClick={() => dispatch(toggleReadingMode())}
          >
            <ReadingModeIcon />
          </Fab>
          
          <Fab
            color="secondary"
            sx={{ position: 'fixed', bottom: 16, right: 16 }}
            onClick={handleShare}
          >
            <ShareIcon />
          </Fab>
        </>
      )}
    </>
  )
}