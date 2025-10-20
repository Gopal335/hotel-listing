import React, { useEffect, useMemo, useState } from 'react';
import { createProperty, fetchProperties } from './api';
import { Property, PropertyType } from './types';

const PROPERTY_TYPES: PropertyType[] = ['Plot', 'Shed', 'Retail Store', 'Apartment', 'Villa', 'Other'];

export function App(): JSX.Element {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('');
  const [modalProperty, setModalProperty] = useState<Property | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const list = await fetchProperties();
        setProperties(list);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return properties.filter(p => {
      const matchesType = typeFilter ? p.type === typeFilter : true;
      const matchesSearch = term ? (
        p.name.toLowerCase().includes(term) ||
        p.location.toLowerCase().includes(term)
      ) : true;
      return matchesType && matchesSearch;
    });
  }, [properties, search, typeFilter]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = {
      name: String(form.get('name') || ''),
      type: String(form.get('type') || 'Other') as PropertyType,
      price: Number(String(form.get('price') || '0').replace(/[$,\s]/g, '')),
      location: String(form.get('location') || ''),
      description: String(form.get('description') || ''),
      imageUrl: String(form.get('imageUrl') || '') || undefined
    } as Omit<Property, 'id'>;
    if (!payload.name || !payload.location) return;
    const created = await createProperty(payload);
    setProperties(prev => [...prev, created]);
    (e.currentTarget as HTMLFormElement).reset();
    setShowAddForm(false);
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">Mini Property Listing Dashboard</h1>
          <button className="btn-primary" onClick={() => setShowAddForm(true)}>
            <span className="btn-icon">+</span>
            Add Property
          </button>
        </div>
      </header>

      <main className="main-content">
        <div className="content-header">
          <h2 className="section-title">Property Listings</h2>
          <div className="filters">
            <div className="filter-group">
              <label className="filter-label">Filter by Type:</label>
              <select 
                className="filter-select" 
                value={typeFilter} 
                onChange={e => setTypeFilter(e.target.value)}
              >
                <option value="">All Types</option>
                {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="search-group">
              <input 
                className="search-input" 
                placeholder="Search by name or location..." 
                value={search} 
                onChange={e => setSearch(e.target.value)} 
              />
            </div>
          </div>
        </div>

        {loading && <div className="loading">Loading properties...</div>}
        {error && <div className="error">{error}</div>}

        <div className="properties-grid">
          {filtered.map(p => (
            <div className="property-card" key={p.id}>
              <div className="card-image">
                {p.imageUrl ? (
                  <img src={p.imageUrl} alt={p.name} />
                ) : (
                  <div className="placeholder-image">
                    <span className="placeholder-icon">🏠</span>
                  </div>
                )}
                <div className="card-badge">{p.type}</div>
              </div>
              <div className="card-content">
                <h3 className="card-title">{p.name}</h3>
                <p className="card-location">📍 {p.location}</p>
                <p className="card-description">{p.description}</p>
                <div className="card-footer">
                <div className="price">
  {p.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
</div>
 <button className="btn-view" onClick={() => setModalProperty(p)}>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {showAddForm && (
        <div className="modal-overlay" onClick={() => setShowAddForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Add New Property</h3>
              <button className="modal-close" onClick={() => setShowAddForm(false)}>×</button>
            </div>
            <form className="add-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Property Name *</label>
                  <input className="form-input" name="name" required placeholder="Enter property name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Type</label>
                  <select className="form-select" name="type" defaultValue="Plot">
                    {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Price</label>
                  <input className="form-input" name="price" placeholder="₹200,000" />
                </div>
                <div className="form-group">
                  <label className="form-label">Location *</label>
                  <input className="form-input" name="location" required placeholder="Enter location" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="form-textarea" name="description" rows={3} placeholder="Enter property description" />
              </div>
              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input className="form-input" name="imageUrl" placeholder="https://example.com/image.jpg" />
              </div>
              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowAddForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Add Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalProperty && (
        <div className="modal-overlay" onClick={() => setModalProperty(null)}>
          <div className="modal-content modal-large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Property Details</h3>
              <button className="modal-close" onClick={() => setModalProperty(null)}>×</button>
            </div>
            <div className="property-details">
              <div className="details-image">
                {modalProperty.imageUrl ? (
                  <img src={modalProperty.imageUrl} alt={modalProperty.name} />
                ) : (
                  <div className="placeholder-image">
                    <span className="placeholder-icon">🏠</span>
                  </div>
                )}
              </div>
              <div className="details-content">
                <h2 className="details-title">{modalProperty.name}</h2>
                <div className="details-info">
                  <div className="info-item">
                    <span className="info-label">📍 Location:</span>
                    <span className="info-value">{modalProperty.location}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">💰 Price:</span>
                    <span className="info-value">
  {modalProperty.price.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}
</span>
 </div>
                  <div className="info-item">
                    <span className="info-label">🏷️ Type:</span>
                    <span className="info-value">{modalProperty.type}</span>
                  </div>
                </div>
                <div className="details-description">
                  <h4>Description</h4>
                  <p>{modalProperty.description}</p>
                </div>
                {modalProperty.coordinates && (
                  <div className="details-map">
                    <h4>Location Map</h4>
                    <iframe
                      title="map"
                      className="map-embed"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://www.google.com/maps?q=${modalProperty.coordinates.lat},${modalProperty.coordinates.lng}&hl=en&z=14&output=embed`}
                    />
                  </div>
                )}
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => setModalProperty(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}