import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  TextField,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  Chip,
} from '@mui/material'
import {
  Reply as ReplyIcon,
  MoreVert as MoreVertIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material'
import { formatDistanceToNow } from 'date-fns'
import { Comment } from '@/store/slices/commentsSlice'

interface CommentItemProps {
  comment: Comment
  currentUserId?: string
  currentUserRole?: string
  onReply: (parentId: string, content: string) => void
  onEdit: (id: string, content: string) => void
  onDelete: (id: string) => void
  depth?: number
}

export default function CommentItem({
  comment,
  currentUserId,
  currentUserRole,
  onReply,
  onEdit,
  onDelete,
  depth = 0,
}: CommentItemProps) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const [replyContent, setReplyContent] = useState('')
  const [editMode, setEditMode] = useState(false)
  const [editContent, setEditContent] = useState(comment.content)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [deleteDialog, setDeleteDialog] = useState(false)

  const isAuthor = currentUserId === comment.userId
  const isAdmin = currentUserRole === 'ADMIN'
  const canEdit = isAuthor || isAdmin
  const canDelete = isAuthor || isAdmin

  const handleReply = () => {
    if (replyContent.trim()) {
      onReply(comment.id, replyContent.trim())
      setReplyContent('')
      setShowReplyForm(false)
    }
  }

  const handleEdit = () => {
    if (editContent.trim() !== comment.content) {
      onEdit(comment.id, editContent.trim())
    }
    setEditMode(false)
    setAnchorEl(null)
  }

  const handleDelete = () => {
    onDelete(comment.id)
    setDeleteDialog(false)
    setAnchorEl(null)
  }

  const maxDepth = 3

  return (
    <Box sx={{ mb: 2 }}>
      <Card 
        variant="outlined" 
        sx={{ 
          ml: depth * 2,
          backgroundColor: depth > 0 ? 'action.hover' : 'background.paper'
        }}
      >
        <CardContent sx={{ pb: 1, '&:last-child': { pb: 1 } }}>
          {/* Comment Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <Avatar
              src={comment.user.avatar}
              sx={{ width: 32, height: 32, mr: 1 }}
            >
              {comment.user.firstName?.[0] || comment.user.username[0]}
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle2" fontWeight="bold">
                {comment.user.firstName && comment.user.lastName
                  ? `${comment.user.firstName} ${comment.user.lastName}`
                  : comment.user.username}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                {comment.updatedAt !== comment.createdAt && ' (edited)'}
              </Typography>
            </Box>
            {canEdit && (
              <IconButton
                size="small"
                onClick={(e) => setAnchorEl(e.currentTarget)}
              >
                <MoreVertIcon fontSize="small" />
              </IconButton>
            )}
          </Box>

          {/* Reply indicator */}
          {comment.parent && (
            <Box sx={{ mb: 1 }}>
              <Chip
                size="small"
                label={`Reply to @${comment.parent.user.username}`}
                variant="outlined"
                sx={{ fontSize: '0.7rem' }}
              />
            </Box>
          )}

          {/* Comment Content */}
          {editMode ? (
            <Box sx={{ mb: 1 }}>
              <TextField
                fullWidth
                multiline
                minRows={2}
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                variant="outlined"
                size="small"
              />
              <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                <Button size="small" variant="contained" onClick={handleEdit}>
                  Save
                </Button>
                <Button 
                  size="small" 
                  onClick={() => {
                    setEditMode(false)
                    setEditContent(comment.content)
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          ) : (
            <Typography variant="body2" sx={{ mb: 1, whiteSpace: 'pre-wrap' }}>
              {comment.content}
            </Typography>
          )}

          {/* Comment Actions */}
          {!editMode && depth < maxDepth && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <Button
                size="small"
                startIcon={<ReplyIcon />}
                onClick={() => setShowReplyForm(!showReplyForm)}
                sx={{ textTransform: 'none' }}
              >
                Reply
              </Button>
            </Box>
          )}

          {/* Reply Form */}
          {showReplyForm && (
            <Box sx={{ mt: 2 }}>
              <TextField
                fullWidth
                multiline
                minRows={2}
                placeholder={`Reply to ${comment.user.username}...`}
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                variant="outlined"
                size="small"
              />
              <Box sx={{ mt: 1, display: 'flex', gap: 1 }}>
                <Button 
                  size="small" 
                  variant="contained" 
                  onClick={handleReply}
                  disabled={!replyContent.trim()}
                >
                  Reply
                </Button>
                <Button 
                  size="small" 
                  onClick={() => {
                    setShowReplyForm(false)
                    setReplyContent('')
                  }}
                >
                  Cancel
                </Button>
              </Box>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <Box sx={{ mt: 1 }}>
          {comment.replies.map((reply) => (
            <CommentItem
              key={reply.id}
              comment={reply}
              currentUserId={currentUserId}
              currentUserRole={currentUserRole}
              onReply={onReply}
              onEdit={onEdit}
              onDelete={onDelete}
              depth={depth + 1}
            />
          ))}
        </Box>
      )}

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        {canEdit && (
          <MenuItem
            onClick={() => {
              setEditMode(true)
              setAnchorEl(null)
            }}
          >
            <EditIcon fontSize="small" sx={{ mr: 1 }} />
            Edit
          </MenuItem>
        )}
        {canDelete && (
          <MenuItem
            onClick={() => {
              setDeleteDialog(true)
              setAnchorEl(null)
            }}
            sx={{ color: 'error.main' }}
          >
            <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
            Delete
          </MenuItem>
        )}
      </Menu>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>Delete Comment</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this comment? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}