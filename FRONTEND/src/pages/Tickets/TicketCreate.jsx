import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  AlertCircle, 
  Paperclip, 
  X, 
  Send,
  Building2,
  Phone,
  MessageSquare
} from 'lucide-react';
import { createTicket } from '../../services/ticketService';
import { getResources } from '../../services/resourceService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './TicketCreate.css';

const TicketCreate = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  
  const [loading, setLoading] = useState(false);
  const [resources, setResources] = useState([]);
  const [attachments, setAttachments] = useState([]);
  const [formData, setFormData] = useState({
    resourceId: '',
    category: 'FACILITY',
    priority: 'MEDIUM',
    description: '',
    preferredContact: user?.email || '',
  });

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    const data = await getResources();
    setResources(data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (attachments.length + files.length > 3) {
      addNotification('Limit Reached', 'You can only attach up to 3 images.', 'warning');
      return;
    }

    const newAttachments = files.map(file => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name
    }));

    setAttachments(prev => [...prev, ...newAttachments]);
  };

  const removeAttachment = (index) => {
    setAttachments(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const selectedResource = resources.find(r => r.resourceId === formData.resourceId);
      const ticketData = {
        ...formData,
        resourceName: selectedResource ? selectedResource.resourceName : 'General Location',
        createdBy: user.id,
        attachments: attachments.map(a => a.name) // Mocked
      };

      await createTicket(ticketData);
      addNotification('Ticket Created', 'Your maintenance ticket has been submitted.', 'success');
      navigate('/tickets');
    } catch (error) {
      addNotification('Error', 'Failed to create ticket.', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ticket-create-page">
      <div className="ticket-form-card">
        <div className="form-header">
          <AlertCircle size={32} className="text-primary" />
          <h1>Report an Issue</h1>
          <p>Provide details about the incident or maintenance required.</p>
        </div>

        <form onSubmit={handleSubmit} className="ticket-form">
          <div className="form-grid">
            <div className="form-group full-width">
              <label><Building2 size={16} /> Affected Resource / Location*</label>
              <select 
                name="resourceId" 
                required 
                value={formData.resourceId} 
                onChange={handleChange}
              >
                <option value="">Select a resource or location</option>
                {resources.map(res => (
                  <option key={res.resourceId} value={res.resourceId}>
                    {res.resourceName} ({res.location})
                  </option>
                ))}
                <option value="other">Other / General Area</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category*</label>
              <select name="category" value={formData.category} onChange={handleChange}>
                <option value="FACILITY">Facility / Room</option>
                <option value="HARDWARE">Hardware / Equipment</option>
                <option value="NETWORK">Network / Connectivity</option>
                <option value="ELECTRICAL">Electrical / Lighting</option>
                <option value="PLUMBING">Plumbing</option>
                <option value="OTHER">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority*</label>
              <select name="priority" value={formData.priority} onChange={handleChange}>
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="URGENT">Urgent / Critical</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label><MessageSquare size={16} /> Description*</label>
              <textarea 
                name="description" 
                required 
                placeholder="Describe the issue in detail..."
                rows="5"
                value={formData.description}
                onChange={handleChange}
              ></textarea>
            </div>

            <div className="form-group full-width">
              <label><Phone size={16} /> Preferred Contact Details*</label>
              <input 
                type="text" 
                name="preferredContact" 
                required 
                value={formData.preferredContact}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="attachments-section">
            <label className="file-input-label">
              <Paperclip size={18} /> Attach Images (Max 3)
              <input 
                type="file" 
                multiple 
                accept="image/*" 
                onChange={handleFileChange} 
                style={{ display: 'none' }}
              />
            </label>
            
            <div className="attachment-previews">
              {attachments.map((file, index) => (
                <div key={index} className="preview-item">
                  <img src={file.url} alt="preview" />
                  <button type="button" onClick={() => removeAttachment(index)}>
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="form-actions">
            <Button variant="ghost" onClick={() => navigate('/tickets')}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={loading}>
              <Send size={18} /> {loading ? 'Submitting...' : 'Submit Ticket'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketCreate;
