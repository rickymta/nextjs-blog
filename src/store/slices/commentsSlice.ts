import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

export interface Comment {
  id: string
  content: string
  userId: string
  postId: string
  parentId?: string
  createdAt: string
  updatedAt: string
  user: {
    id: string
    username: string
    firstName: string
    lastName: string
    avatar?: string
  }
  parent?: {
    user: {
      username: string
    }
  }
  replies?: Comment[]
}

interface CommentsState {
  comments: Comment[]
  loading: boolean
  error: string | null
}

const initialState: CommentsState = {
  comments: [],
  loading: false,
  error: null,
}

// Async thunks
export const fetchComments = createAsyncThunk(
  'comments/fetchComments',
  async (postId: string, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/comments?postId=${postId}`)
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch comments')
      }
      
      return data.comments
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch comments')
    }
  }
)

export const createComment = createAsyncThunk(
  'comments/createComment',
  async ({ 
    content, 
    postId, 
    parentId, 
    token 
  }: { 
    content: string
    postId: string
    parentId?: string
    token: string 
  }, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/comments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content, postId, parentId }),
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to create comment')
      }
      
      return data.comment
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to create comment')
    }
  }
)

export const updateComment = createAsyncThunk(
  'comments/updateComment',
  async ({ 
    id, 
    content, 
    token 
  }: { 
    id: string
    content: string
    token: string 
  }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/comments/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content }),
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to update comment')
      }
      
      return data.comment
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to update comment')
    }
  }
)

export const deleteComment = createAsyncThunk(
  'comments/deleteComment',
  async ({ 
    id, 
    token 
  }: { 
    id: string
    token: string 
  }, { rejectWithValue }) => {
    try {
      const response = await fetch(`/api/comments/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      
      const data = await response.json()
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to delete comment')
      }
      
      return id
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete comment')
    }
  }
)

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {
    clearComments: (state) => {
      state.comments = []
      state.error = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch comments
      .addCase(fetchComments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false
        state.comments = action.payload
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      
      // Create comment
      .addCase(createComment.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createComment.fulfilled, (state, action) => {
        state.loading = false
        const newComment = action.payload
        
        if (newComment.parentId) {
          // Find parent comment and add reply
          const findAndAddReply = (comments: Comment[]): boolean => {
            for (const comment of comments) {
              if (comment.id === newComment.parentId) {
                if (!comment.replies) comment.replies = []
                comment.replies.push(newComment)
                return true
              }
              if (comment.replies && findAndAddReply(comment.replies)) {
                return true
              }
            }
            return false
          }
          findAndAddReply(state.comments)
        } else {
          // Add as top-level comment
          state.comments.unshift(newComment)
        }
      })
      .addCase(createComment.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      
      // Update comment
      .addCase(updateComment.fulfilled, (state, action) => {
        const updatedComment = action.payload
        
        const updateCommentInList = (comments: Comment[]) => {
          for (let i = 0; i < comments.length; i++) {
            if (comments[i].id === updatedComment.id) {
              comments[i] = updatedComment
              return true
            }
            if (comments[i].replies && updateCommentInList(comments[i].replies!)) {
              return true
            }
          }
          return false
        }
        
        updateCommentInList(state.comments)
      })
      
      // Delete comment
      .addCase(deleteComment.fulfilled, (state, action) => {
        const deletedId = action.payload
        
        const removeCommentFromList = (comments: Comment[]): Comment[] => {
          return comments.filter(comment => {
            if (comment.id === deletedId) {
              return false
            }
            if (comment.replies) {
              comment.replies = removeCommentFromList(comment.replies)
            }
            return true
          })
        }
        
        state.comments = removeCommentFromList(state.comments)
      })
  },
})

export const { clearComments, clearError } = commentsSlice.actions
export default commentsSlice.reducer