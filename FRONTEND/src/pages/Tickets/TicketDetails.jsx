import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MessageSquare, 
  Send, 
  User, 
  Clock, 
  Shield, 
  CheckCircle2,
  AlertTriangle,
  FileText
} from 'lucide-react';
import { getTicketById, addComment, updateTicketStatus } from '../../services/ticketService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './TicketDetails.css';

const TicketDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [resolutionNotes, setResolutionNotes] = useState('');

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const fetchTicket = async () => {
    setLoading(true);
    try {
      const data = await getTicketById(id);
      if (data) {
        setTicket(data);
      } else {
        addNotification('Error', 'Ticket not found', 'danger');
        navigate('/tickets');
      }
    } catch (error) {
      addNotification('Error', 'Failed to load ticket', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmittingComment(true);
    try {
      const comment = {
        userId: user.name,
        text: newComment,
      };
      await addComment(id, comment);
      setNewComment('');
      fetchTicket();
      addNotification('Comment Added', 'Your comment has been posted.', 'success');
    } catch (error) {
      addNotification('Error', 'Failed to add comment', 'danger');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await updateTicketStatus(id, newStatus, resolutionNotes);
      addNotification('Status Updated', `Ticket is now ${newStatus.replace('_', ' ')}`, 'success');
      setResolutionNotes('');
      fetchTicket();
    } catch (error) {
      addNotification('Error', 'Failed to update status', 'danger');
    }
  };

  if (loading) return <div className="loading-state">Loading ticket details...</div>;
  if (!ticket) return null;

  return (
    <div className="ticket-details-page">
      <button className="back-link" onClick={() => navigate('/tickets')}>
        <ArrowLeft size={18} /> Back to Tickets
      </button>

      <div className="ticket-layout">
        <div className="ticket-main-content">
          <div className="ticket-card-header">
            <div className="title-row">
              <span className={`status-badge ${ticket.status.toLowerCase()}`}>
                {ticket.status.replace('_', ' ')}
              </span>
              <h1>{ticket.resourceName}</h1>
            </div>
            <div className="ticket-meta-info">
              <span>#{ticket.ticketId}</span>
              <span className="dot">•</span>
              <span>Category: {ticket.category}</span>
              <span className="dot">•</span>
              <span>Priority: {ticket.priority}</span>
              <span className="dot">•</span>
              <span>Created on {new Date(ticket.createdAt).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="ticket-description-section">
            <h3>Issue Description</h3>
            <p>{ticket.description}</p>
            {ticket.attachments?.length > 0 && (
              <div className="ticket-attachments">
                <h4>Attachments</h4>
                <div className="attachment-list">
                  {ticket.attachments.map((at, index) => (
                    <div key={index} className="attachment-file">
                      <FileText size={16} />
                      <span>{at}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="ticket-comments-section">
            <div className="section-title">
              <MessageSquare size={20} />
              <h3>Comments & Activity</h3>
            </div>

            <div className="comments-list">
              {ticket.comments?.map(comment => (
                <div key={comment.id} className={`comment-item ${comment.userId === 'admin' ? 'admin-comment' : ''}`}>
                  <div className="comment-header">
                    <span className="author-name">{comment.userId}</span>
                    <span className="comment-time">{new Date(comment.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="comment-text">{comment.text}</p>
                </div>
              ))}
              {(!ticket.comments || ticket.comments.length === 0) && (
                <p className="no-comments">No comments yet. Start the conversation!</p>
              )}
            </div>

            <form onSubmit={handleCommentSubmit} className="comment-form">
              <textarea 
                placeholder="Write a comment..." 
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="3"
              ></textarea>
              <div className="comment-form-actions">
                <Button type="submit" variant="primary" size="sm" disabled={submittingComment}>
                  <Send size={14} /> {submittingComment ? 'Posting...' : 'Post Comment'}
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className="ticket-sidebar">
          <div className="sidebar-card">
            <h3>Ticket Control</h3>
            <div className="contact-info">
              <label>Reported By</label>
              <div className="user-badge">
                <User size={16} />
                <span>{ticket.createdBy === user.id ? 'You' : `User ID: ${ticket.createdBy}`}</span>
              </div>
              <label>Preferred Contact</label>
              <p>{ticket.preferredContact}</p>
            </div>

            {user.role === 'ADMIN' && (
              <div className="admin-controls">
                <label>Admin Resolution</label>
                <textarea 
                  placeholder="Notes for resolution..." 
                  value={resolutionNotes}
                  onChange={(e) => setResolutionNotes(e.target.value)}
                  rows="3"
                ></textarea>
                <div className="status-actions">
                  {ticket.status === 'OPEN' && (
                    <Button variant="primary" className="w-full" onClick={() => handleStatusChange('IN_PROGRESS')}>
                      Start Investigating
                    </Button>
                  )}
                  {ticket.status === 'IN_PROGRESS' && (
                    <Button variant="primary" className="w-full btn-success" onClick={() => handleStatusChange('RESOLVED')}>
                      Mark as Resolved
                    </Button>
                  )}
                  {(ticket.status === 'RESOLVED' || ticket.status === 'OPEN') && (
                    <Button variant="ghost" className="w-full" onClick={() => handleStatusChange('CLOSED')}>
                      Close Ticket
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
