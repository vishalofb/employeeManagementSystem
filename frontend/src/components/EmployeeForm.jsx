import React, { useState, useEffect, useRef } from 'react';
import { employeeApi, departmentApi } from '../api';
import { UserPlus, Loader2, Search } from 'lucide-react';

const EmployeeForm = () => {
    const [formData, setFormData] = useState({ ename: '', email: '', did: '' });
    const [deptSearch, setDeptSearch] = useState('');
    const [deptResults, setDeptResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [loading, setLoading] = useState(false);
    const [searchLoading, setSearchLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowResults(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (deptSearch.length > 1) {
                handleDeptSearch();
            } else {
                setDeptResults([]);
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [deptSearch]);

    const handleDeptSearch = async () => {
        setSearchLoading(true);
        try {
            const response = await departmentApi.searchByName(deptSearch);
            setDeptResults(response.data);
            setShowResults(true);
        } catch (error) {
            console.error('Dept search failed', error);
        } finally {
            setSearchLoading(false);
        }
    };

    const selectDepartment = (dept) => {
        setFormData({ ...formData, did: dept.did });
        setDeptSearch(dept.dname);
        setShowResults(false);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.did) {
            setMessage({ type: 'error', text: 'Please select a department from the search results.' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await employeeApi.create(formData);
            setMessage({ type: 'success', text: `Employee "${response.data.ename}" registered successfully with ID: ${response.data.eid}` });
            setFormData({ ename: '', email: '', did: '' });
            setDeptSearch('');
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to register employee. Check if email/department is valid.' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card">
            <h2 className="btn-icon" style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                <UserPlus size={20} className="text-primary" />
                Register Employee
            </h2>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="ename">Employee Name</label>
                    <input
                        id="ename"
                        type="text"
                        value={formData.ename}
                        onChange={(e) => setFormData({ ...formData, ename: e.target.value })}
                        placeholder=""
                        required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder=""
                        required
                    />
                </div>
                <div className="input-group" style={{ position: 'relative' }} ref={dropdownRef}>
                    <label htmlFor="dept">Department</label>
                    <div style={{ position: 'relative' }}>
                        <input
                            id="dept"
                            type="text"
                            value={deptSearch}
                            onChange={(e) => setDeptSearch(e.target.value)}
                            onFocus={() => deptResults.length > 0 && setShowResults(true)}
                            placeholder="Find department..."
                            required
                        />
                        <div style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }}>
                            {searchLoading ? <Loader2 className="animate-spin text-muted" size={16} /> : <Search className="text-muted" size={16} />}
                        </div>
                    </div>
                    {showResults && deptResults.length > 0 && (
                        <div className="dropdown-results">
                            {deptResults.map((dept) => (
                                <div
                                    key={dept.did}
                                    className="dropdown-item"
                                    onClick={() => selectDepartment(dept)}
                                >
                                    {dept.dname} <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>(ID: {dept.did})</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
                <button type="submit" disabled={loading} className="btn-icon">
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <UserPlus size={18} />}
                    {loading ? 'Registering...' : 'Register Employee'}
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

export default EmployeeForm;
