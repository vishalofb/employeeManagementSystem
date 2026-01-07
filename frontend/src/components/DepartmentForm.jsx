import React, { useState } from 'react';
import { departmentApi } from '../api';
import { PlusCircle, Loader2 } from 'lucide-react';

const DepartmentForm = ({ onDepartmentCreated }) => {
    const [dname, setDname] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!dname.trim()) return;

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await departmentApi.create({ dname });
            setMessage({ type: 'success', text: `Department "${response.data.dname}" created successfully!` });
            setDname('');
            if (onDepartmentCreated) onDepartmentCreated(response.data);
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to create department. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card">
            <h2 className="btn-icon" style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                <PlusCircle size={20} className="text-primary" />
                Create Department
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="dname">Department Name</label>
                    <input
                        id="dname"
                        type="text"
                        value={dname}
                        onChange={(e) => setDname(e.target.value)}
                        placeholder="e.g. Engineering, Marketing..."
                        required
                    />
                </div>
                <button type="submit" disabled={loading} className="btn-icon">
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <PlusCircle size={18} />}
                    {loading ? 'Creating...' : 'Create Department'}
                </button>
            </form>
            {message.text && (
                <div style={{
                    marginTop: '1rem',
                    padding: '0.75rem',
                    borderRadius: '0.5rem',
                    backgroundColor: message.type === 'success' ? 'rgba(52, 211, 153, 0.1)' : 'rgba(248, 113, 113, 0.1)',
                    border: `1px solid ${message.type === 'success' ? 'rgba(52, 211, 153, 0.3)' : 'rgba(248, 113, 113, 0.3)'}`,
                    color: message.type === 'success' ? '#059669' : '#dc2626',
                    fontSize: '0.875rem'
                }}>
                    {message.text}
                </div>
            )}
        </div>
    );
};

export default DepartmentForm;
