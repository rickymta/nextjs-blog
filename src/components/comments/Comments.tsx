import React, { useState, useEffect } from 'react'
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material'
import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@/store'
import {
  fetchComments,
  createComment,
  updateComment,
  deleteComment,
  clearError,
} from '@/store/slices/commentsSlice'
import CommentItem from './CommentItem'

interface CommentsProps {
  postId: string
}

export default function Comments({ postId }: CommentsProps) {
  const dispatch = useDispatch<AppDispatch>()
  const { comments, loading, error } = useSelector((state: RootState) => state.comments)
  const { user, token } = useSelector((state: RootState) => state.auth)
  
  const [newComment, setNewComment] = useState('')

  useEffect(() => {
    dispatch(fetchComments(postId))
  }, [dispatch, postId])

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => {
        dispatch(clearError())
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [error, dispatch])

  const handleSubmitComment = async () => {
    if (!newComment.trim() || !token) return

    try {
      await dispatch(createComment({
        content: newComment.trim(),
        postId,
        token,
      })).unwrap()
      setNewComment('')
    } catch (error) {
      console.error('Failed to create comment:', error)
    }
  }

  const handleReply = async (parentId: string, content: string) => {
    if (!token) return

    try {
      await dispatch(createComment({
        content,
        postId,
        parentId,
        token,
      })).unwrap()
    } catch (error) {
      console.error('Failed to create reply:', error)
    }
  }

  const handleEdit = async (id: string, content: string) => {
    if (!token) return

    try {
      await dispatch(updateComment({
        id,
        content,
        token,
      })).unwrap()
    } catch (error) {
      console.error('Failed to update comment:', error)
    }
  }

  const handleDelete = async (id: string) => {
    if (!token) return

    try {
      await dispatch(deleteComment({
        id,
        token,
      })).unwrap()
    } catch (error) {
      console.error('Failed to delete comment:', error)
    }
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Comments ({comments.length})
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Comment Form */}
      {user ? (
        <Paper sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Leave a comment
          </Typography>
          <TextField
            fullWidth
            multiline
            minRows={3}
            placeholder="Share your thoughts..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            variant="outlined"
            sx={{ mb: 2 }}
          />
          <Button
            variant="contained"
            onClick={handleSubmitComment}
            disabled={!newComment.trim() || loading}
            startIcon={loading ? <CircularProgress size={16} /> : undefined}
          >
            {loading ? 'Posting...' : 'Post Comment'}
          </Button>
        </Paper>
      ) : (
        <Paper sx={{ p: 3, mb: 3, textAlign: 'center' }}>
          <Typography color="text.secondary">
            Please log in to leave a comment.
          </Typography>
        </Paper>
      )}

      <Divider sx={{ mb: 3 }} />

      {/* Comments List */}
      {loading && comments.length === 0 ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : comments.length > 0 ? (
        <Box>
          {comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              currentUserId={user?.id}
              currentUserRole={user?.role}
              onReply={handleReply}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </Box>
      ) : (
        <Box sx={{ textAlign: 'center', py: 4 }}>
          <Typography color="text.secondary">
            No comments yet. Be the first to share your thoughts!
          </Typography>
        </Box>
      )}
    </Box>
  )
}