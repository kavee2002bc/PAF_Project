import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Save } from 'lucide-react';
import { createResource } from '../../services/resourceService';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './ResourceForm.css';

const ResourceForm = () => {
  const navigate = useNavigate();
  const { addNotification } = useNotifications();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    resourceName: '',
    resourceCode: '',
    type: 'LECTURE_HALL',
    description: '',
    capacity: 0,
    location: '',
    floor: '',
    availabilityStart: '08:00',
    availabilityEnd: '18:00',
    status: 'ACTIVE'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (formData.capacity < 0) {
        throw new Error('Capacity must be 0 or greater');
      }
      await createResource(formData);
      addNotification('Success', 'Resource created successfully', 'success');
      navigate('/resources');
    } catch (error) {
      addNotification('Error', error.message || 'Failed to create resource', 'danger');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="resource-form-container">
      <div className="form-header">
        <h1>Add New Resource</h1>
        <button className="close-btn" onClick={() => navigate('/resources')}><X size={24} /></button>
      </div>

      <form onSubmit={handleSubmit} className="resource-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Resource Name*</label>
            <input 
              name="resourceName" 
              required 
              value={formData.resourceName} 
              onChange={handleChange}
              placeholder="e.g. Main Hall"
            />
          </div>

          <div className="form-group">
            <label>Resource Code*</label>
            <input 
              name="resourceCode" 
              required 
              value={formData.resourceCode} 
              onChange={handleChange}
              placeholder="e.g. LH-01"
            />
          </div>

          <div className="form-group">
            <label>Type*</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="LECTURE_HALL">Lecture Hall</option>
              <option value="LAB">Laboratory</option>
              <option value="MEETING_ROOM">Meeting Room</option>
              <option value="EQUIPMENT">Equipment</option>
            </select>
          </div>

          <div className="form-group">
            <label>Capacity</label>
            <input 
              name="capacity" 
              type="number" 
              value={formData.capacity} 
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Location*</label>
            <input 
              name="location" 
              required 
              value={formData.location} 
              onChange={handleChange}
              placeholder="Building Name"
            />
          </div>

          <div className="form-group">
            <label>Floor*</label>
            <input 
              name="floor" 
              required 
              value={formData.floor} 
              onChange={handleChange}
              placeholder="G, 1, 2..."
            />
          </div>

          <div className="form-group">
            <label>Start Time</label>
            <input 
              name="availabilityStart" 
              type="time" 
              value={formData.availabilityStart} 
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>End Time</label>
            <input 
              name="availabilityEnd" 
              type="time" 
              value={formData.availabilityEnd} 
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Description*</label>
          <textarea 
            name="description" 
            required 
            rows="4" 
            value={formData.description} 
            onChange={handleChange}
            placeholder="Provide a brief description of the resource..."
          ></textarea>
        </div>

        <div className="form-actions">
          <Button variant="secondary" onClick={() => navigate('/resources')}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={loading}>
            <Save size={18} /> {loading ? 'Saving...' : 'Save Resource'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ResourceForm;
