import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Save, CheckCircle } from 'lucide-react';
import CategorySelector from './CategorySelector';
import ImageUploader from './ImageUploader';
import { propertyApi } from '../../services/api';

const initialForm = {
  title: '', description: '', category: '', address: '', city: '',
  state: '', pincode: '', price: '', area_sqft: '', status: 'available',
  land_type: '', soil_type: '', road_access: '', zoning: '',
  bedrooms: '', bathrooms: '', floors: '', furnishing: '', parking: '', amenities: '',
  commercial_type: '', floor_number: '', carpet_area: '', pantry: false, power_backup: false,
};

export default function PropertyForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [step, setStep] = useState(isEdit ? 2 : 1);
  const [form, setForm] = useState(initialForm);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit) {
      propertyApi.get(id).then((res) => {
        const data = res.data;
        setForm({
          ...initialForm,
          ...Object.fromEntries(
            Object.entries(data).filter(([k]) => k in initialForm).map(([k, v]) => [k, v ?? ''])
          ),
          pantry: data.pantry || false,
          power_backup: data.power_backup || false,
        });
      });
    }
  }, [id, isEdit]);

  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price) || 0,
        area_sqft: form.area_sqft ? parseFloat(form.area_sqft) : null,
        bedrooms: form.bedrooms ? parseInt(form.bedrooms) : null,
        bathrooms: form.bathrooms ? parseInt(form.bathrooms) : null,
        floors: form.floors ? parseInt(form.floors) : null,
        floor_number: form.floor_number ? parseInt(form.floor_number) : null,
        carpet_area: form.carpet_area ? parseFloat(form.carpet_area) : null,
      };

      // Clean empty strings to null
      Object.keys(payload).forEach((key) => {
        if (payload[key] === '') payload[key] = null;
      });

      let propertyId;
      if (isEdit) {
        await propertyApi.update(id, payload);
        propertyId = id;
      } else {
        const res = await propertyApi.create(payload);
        propertyId = res.data.id;
      }

      if (files.length > 0) {
        await propertyApi.uploadImages(propertyId, files);
      }

      navigate('/admin/list');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save property');
    } finally {
      setLoading(false);
    }
  };

  const steps = ['Category', 'Details', 'Images', 'Submit'];

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">{isEdit ? 'Edit Property' : 'Add Property'}</h1>
          <p className="admin-page-subtitle">
            {isEdit ? 'Update property details' : 'Create a new property listing'}
          </p>
        </div>
        <button className="admin-btn admin-btn-secondary" onClick={() => navigate('/admin/list')}>
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      {/* Step Indicator */}
      <div className="step-indicator">
        {steps.map((label, i) => (
          <div key={label} style={{ display: 'contents' }}>
            <div
              className={`step-dot ${step > i + 1 ? 'completed' : step === i + 1 ? 'active' : ''}`}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                if (isEdit && i + 1 >= 2) setStep(i + 1);
                else if (form.category || i + 1 === 1) setStep(i + 1);
              }}
            >
              {step > i + 1 ? <CheckCircle size={16} /> : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={`step-line ${step > i + 1 ? 'active' : ''}`} />
            )}
          </div>
        ))}
      </div>

      {error && (
        <div style={{ background: '#fee2e2', color: '#dc2626', padding: '12px 16px', borderRadius: 8, marginBottom: 16 }}>
          {error}
        </div>
      )}

      {/* Step 1: Category */}
      {step === 1 && (
        <div className="admin-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
            Select Property Category
          </h2>
          <CategorySelector
            selected={form.category}
            onSelect={(cat) => {
              set('category', cat);
              setTimeout(() => setStep(2), 300);
            }}
          />
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="admin-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
            Property Details
          </h2>
          <div className="admin-form-grid">
            <div className="full-width">
              <label className="admin-label">Title *</label>
              <input className="admin-input" value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Property title" />
            </div>
            <div className="full-width">
              <label className="admin-label">Description</label>
              <textarea className="admin-textarea" value={form.description} onChange={(e) => set('description', e.target.value)} placeholder="Property description" />
            </div>
            <div>
              <label className="admin-label">Price (INR) *</label>
              <input className="admin-input" type="number" value={form.price} onChange={(e) => set('price', e.target.value)} placeholder="0" />
            </div>
            <div>
              <label className="admin-label">Area (sq.ft)</label>
              <input className="admin-input" type="number" value={form.area_sqft} onChange={(e) => set('area_sqft', e.target.value)} placeholder="0" />
            </div>
            <div className="full-width">
              <label className="admin-label">Address</label>
              <input className="admin-input" value={form.address} onChange={(e) => set('address', e.target.value)} placeholder="Street address" />
            </div>
            <div>
              <label className="admin-label">City</label>
              <input className="admin-input" value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="City" />
            </div>
            <div>
              <label className="admin-label">State</label>
              <input className="admin-input" value={form.state} onChange={(e) => set('state', e.target.value)} placeholder="State" />
            </div>
            <div>
              <label className="admin-label">Pincode</label>
              <input className="admin-input" value={form.pincode} onChange={(e) => set('pincode', e.target.value)} placeholder="000000" />
            </div>
            <div>
              <label className="admin-label">Status</label>
              <select className="admin-select" value={form.status} onChange={(e) => set('status', e.target.value)}>
                <option value="available">Available</option>
                <option value="sold">Sold</option>
                <option value="rented">Rented</option>
              </select>
            </div>

            {/* Land-specific */}
            {form.category === 'land' && (
              <>
                <div>
                  <label className="admin-label">Land Type</label>
                  <select className="admin-select" value={form.land_type} onChange={(e) => set('land_type', e.target.value)}>
                    <option value="">Select</option>
                    <option value="agricultural">Agricultural</option>
                    <option value="residential_plot">Residential Plot</option>
                    <option value="commercial_plot">Commercial Plot</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>
                <div>
                  <label className="admin-label">Soil Type</label>
                  <input className="admin-input" value={form.soil_type} onChange={(e) => set('soil_type', e.target.value)} placeholder="e.g. Red, Black, Loamy" />
                </div>
                <div>
                  <label className="admin-label">Road Access</label>
                  <input className="admin-input" value={form.road_access} onChange={(e) => set('road_access', e.target.value)} placeholder="e.g. 30ft road" />
                </div>
                <div>
                  <label className="admin-label">Zoning</label>
                  <input className="admin-input" value={form.zoning} onChange={(e) => set('zoning', e.target.value)} placeholder="Zoning info" />
                </div>
              </>
            )}

            {/* Residential-specific */}
            {form.category === 'residential' && (
              <>
                <div>
                  <label className="admin-label">Bedrooms</label>
                  <input className="admin-input" type="number" value={form.bedrooms} onChange={(e) => set('bedrooms', e.target.value)} placeholder="0" />
                </div>
                <div>
                  <label className="admin-label">Bathrooms</label>
                  <input className="admin-input" type="number" value={form.bathrooms} onChange={(e) => set('bathrooms', e.target.value)} placeholder="0" />
                </div>
                <div>
                  <label className="admin-label">Floors</label>
                  <input className="admin-input" type="number" value={form.floors} onChange={(e) => set('floors', e.target.value)} placeholder="0" />
                </div>
                <div>
                  <label className="admin-label">Furnishing</label>
                  <select className="admin-select" value={form.furnishing} onChange={(e) => set('furnishing', e.target.value)}>
                    <option value="">Select</option>
                    <option value="furnished">Furnished</option>
                    <option value="semi">Semi-Furnished</option>
                    <option value="unfurnished">Unfurnished</option>
                  </select>
                </div>
                <div>
                  <label className="admin-label">Parking</label>
                  <input className="admin-input" value={form.parking} onChange={(e) => set('parking', e.target.value)} placeholder="e.g. 2 Car Garage" />
                </div>
                <div className="full-width">
                  <label className="admin-label">Amenities</label>
                  <textarea className="admin-textarea" value={form.amenities} onChange={(e) => set('amenities', e.target.value)} placeholder="Pool, Gym, Garden..." />
                </div>
              </>
            )}

            {/* Commercial-specific */}
            {form.category === 'commercial' && (
              <>
                <div>
                  <label className="admin-label">Commercial Type</label>
                  <select className="admin-select" value={form.commercial_type} onChange={(e) => set('commercial_type', e.target.value)}>
                    <option value="">Select</option>
                    <option value="office">Office</option>
                    <option value="shop">Shop</option>
                    <option value="warehouse">Warehouse</option>
                    <option value="showroom">Showroom</option>
                  </select>
                </div>
                <div>
                  <label className="admin-label">Floor Number</label>
                  <input className="admin-input" type="number" value={form.floor_number} onChange={(e) => set('floor_number', e.target.value)} placeholder="0" />
                </div>
                <div>
                  <label className="admin-label">Carpet Area (sq.ft)</label>
                  <input className="admin-input" type="number" value={form.carpet_area} onChange={(e) => set('carpet_area', e.target.value)} placeholder="0" />
                </div>
                <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
                  <div>
                    <label className="admin-label">Pantry</label>
                    <div
                      className={`admin-toggle ${form.pantry ? 'active' : ''}`}
                      onClick={() => set('pantry', !form.pantry)}
                    />
                  </div>
                  <div>
                    <label className="admin-label">Power Backup</label>
                    <div
                      className={`admin-toggle ${form.power_backup ? 'active' : ''}`}
                      onClick={() => set('power_backup', !form.power_backup)}
                    />
                  </div>
                </div>
              </>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
            {!isEdit && (
              <button className="admin-btn admin-btn-secondary" onClick={() => setStep(1)}>
                <ArrowLeft size={18} /> Back
              </button>
            )}
            <button
              className="admin-btn admin-btn-primary"
              onClick={() => setStep(3)}
              disabled={!form.title || !form.price}
              style={{ marginLeft: 'auto' }}
            >
              Next <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Images */}
      {step === 3 && (
        <div className="admin-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
            Upload Images
          </h2>
          <ImageUploader files={files} onChange={setFiles} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
            <button className="admin-btn admin-btn-secondary" onClick={() => setStep(2)}>
              <ArrowLeft size={18} /> Back
            </button>
            <button className="admin-btn admin-btn-primary" onClick={() => setStep(4)}>
              Next <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Review & Submit */}
      {step === 4 && (
        <div className="admin-card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 20, color: '#1a1a2e' }}>
            Review & Submit
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 24 }}>
            <SummaryRow label="Title" value={form.title} />
            <SummaryRow label="Category" value={form.category} />
            <SummaryRow label="Price" value={`INR ${Number(form.price).toLocaleString()}`} />
            <SummaryRow label="Area" value={form.area_sqft ? `${form.area_sqft} sq.ft` : '-'} />
            <SummaryRow label="City" value={form.city || '-'} />
            <SummaryRow label="Status" value={form.status} />
            <SummaryRow label="Images" value={`${files.length} file(s)`} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="admin-btn admin-btn-secondary" onClick={() => setStep(3)}>
              <ArrowLeft size={18} /> Back
            </button>
            <button
              className="admin-btn admin-btn-success"
              onClick={handleSubmit}
              disabled={loading}
            >
              <Save size={18} />
              {loading ? 'Saving...' : isEdit ? 'Update Property' : 'Create Property'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div style={{ padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
      <div style={{ fontSize: '0.75rem', color: '#6b7280', textTransform: 'uppercase', fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: '0.95rem', color: '#1a1a2e', fontWeight: 500, marginTop: 2, textTransform: 'capitalize' }}>{value}</div>
    </div>
  );
}
