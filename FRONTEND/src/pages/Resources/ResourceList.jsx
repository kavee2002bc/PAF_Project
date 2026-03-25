import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Plus, MapPin, Users, Clock, Edit2, Trash2 } from 'lucide-react';
import { getResources, deleteResource } from '../../services/resourceService';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import './Resources.css';

const ResourceList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addNotification } = useNotifications();
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  useEffect(() => {
    fetchResources();
  }, []);

  const fetchResources = async () => {
    setLoading(true);
    try {
      const data = await getResources();
      setResources(data);
    } catch (error) {
      addNotification('Error', 'Failed to load resources', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      const success = await deleteResource(id);
      if (success) {
        addNotification('Success', 'Resource deleted successfully', 'success');
        fetchResources();
      }
    }
  };

  const filteredResources = resources.filter(res => {
    const matchesSearch = res.resourceName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         res.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'ALL' || res.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <div className="resources-page">
      <div className="page-header">
        <div>
          <h1>Facilities & Assets</h1>
          <p>Explore and book campus resources.</p>
        </div>
        {user?.role === 'ADMIN' && (
          <Button variant="primary" onClick={() => navigate('/resources/new')}>
            <Plus size={18} /> Add Resource
          </Button>
        )}
      </div>

      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />
          <input 
            type="text" 
            placeholder="Search by name or location..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-select">
          <Filter size={18} />
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="ALL">All Types</option>
            <option value="LECTURE_HALL">Lecture Halls</option>
            <option value="LAB">Laboratories</option>
            <option value="MEETING_ROOM">Meeting Rooms</option>
            <option value="EQUIPMENT">Equipment</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">Loading resources...</div>
      ) : (
        <div className="resource-grid">
          {filteredResources.map(resource => (
            <div key={resource.resourceId} className="resource-card">
              <div className="resource-status-badge">
                <span className={`badge ${resource.status === 'ACTIVE' ? 'badge-success' : 'badge-danger'}`}>
                  {resource.status.replace('_', ' ')}
                </span>
              </div>
              <div className="resource-info">
                <span className="resource-type">{resource.type.replace('_', ' ')}</span>
                <h3>{resource.resourceName}</h3>
                <p className="resource-desc">{resource.description}</p>
                
                <div className="resource-meta">
                  <div className="meta-item">
                    <MapPin size={14} />
                    <span>{resource.location} (Floor {resource.floor})</span>
                  </div>
                  {resource.capacity > 0 && (
                    <div className="meta-item">
                      <Users size={14} />
                      <span>Capacity: {resource.capacity}</span>
                    </div>
                  )}
                  <div className="meta-item">
                    <Clock size={14} />
                    <span>{resource.availabilityStart} - {resource.availabilityEnd}</span>
                  </div>
                </div>
              </div>

              <div className="resource-actions">
                <Button variant="secondary" size="sm" onClick={() => navigate(`/resources/${resource.resourceId}`)}>View Details</Button>
                {user?.role === 'ADMIN' ? (
                  <div className="admin-actions">
                    <button className="icon-btn edit" title="Edit"><Edit2 size={16} /></button>
                    <button className="icon-btn delete" onClick={() => handleDelete(resource.resourceId)} title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ) : (
                  resource.status === 'ACTIVE' && <Button variant="primary" size="sm" onClick={() => navigate(`/resources/${resource.resourceId}`)}>Book Now</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResourceList;
