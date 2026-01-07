import React, { useState, useEffect, useRef } from 'react';
import { employeeApi } from '../api';
import { Search, Loader2, User, Building2, Mail, Hash } from 'lucide-react';

const EmployeeSearch = () => {
    const [searchType, setSearchType] = useState('name'); // 'id', 'name', or 'dept'
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const debounceTimerRef = useRef(null);

    // Dynamic search function
    const performSearch = async (searchQuery) => {
        if (!searchQuery.trim()) {
            setResults([]);
            setError('');
            return;
        }

        setLoading(true);
        setError('');

        try {
            let response;
            if (searchType === 'id') {
                response = await employeeApi.getById(searchQuery);
                setResults(response.data ? [response.data] : []);
            } else if (searchType === 'name') {
                response = await employeeApi.searchByNameElastic(searchQuery);
                setResults(response.data || []);
            } else {
                response = await employeeApi.searchByDeptName(searchQuery);
                setResults(response.data || []);
            }
            if (response.data && (!Array.isArray(response.data) || response.data.length === 0) && (searchType === 'dept' || searchType === 'name')) {
                setError(`No employees found for this ${searchType}.`);
            } else if (!response.data && searchType === 'id') {
                setError('Employee not found.');
            }
        } catch (err) {
            setError(searchType === 'id' ? 'Employee not found.' : `Search for ${searchType} failed.`);
        } finally {
            setLoading(false);
        }
    };

    // Handle input change with debouncing for dept search
    const handleInputChange = (e) => {
        const value = e.target.value;
        setQuery(value);

        // Auto-search for both name and department
        if (searchType === 'dept' || searchType === 'name') {
            // Clear previous timer
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }

            // Set new timer for 500ms debounce
            debounceTimerRef.current = setTimeout(() => {
                performSearch(value);
            }, 500);
        }
    };

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (debounceTimerRef.current) {
                clearTimeout(debounceTimerRef.current);
            }
        };
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        // Perform immediate search when button is clicked
        performSearch(query);
    };

    return (
        <div className="glass-card" style={{ marginTop: '2rem' }}>
            <h2 className="btn-icon" style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>
                <Search size={20} className="text-primary" />
                Find Employees
            </h2>

            <div className="tab-nav" style={{ marginBottom: '1.5rem' }}>
                <button
                    className={`tab-btn ${searchType === 'name' ? 'active' : ''}`}
                    onClick={() => { setSearchType('name'); setQuery(''); setResults([]); setError(''); }}
                >
                    By Name
                </button>
                <button
                    className={`tab-btn ${searchType === 'dept' ? 'active' : ''}`}
                    onClick={() => { setSearchType('dept'); setQuery(''); setResults([]); setError(''); }}
                >
                    By Dept
                </button>
                <button
                    className={`tab-btn ${searchType === 'id' ? 'active' : ''}`}
                    onClick={() => { setSearchType('id'); setQuery(''); setResults([]); setError(''); }}
                >
                    By ID
                </button>
            </div>

            <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ flex: 1 }}>
                    <input
                        type="text"
                        value={query}
                        onChange={handleInputChange}
                        placeholder={
                            searchType === 'id' ? "Enter Employee ID..." :
                                searchType === 'name' ? "Enter Employee Name (auto-search)..." :
                                    "Enter Department Name (auto-search)..."
                        }
                        required
                    />
                </div>
                <button type="submit" disabled={loading} className="btn-icon">
                    {loading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
                    Search
                </button>
            </form>

            {error && <p style={{ color: 'var(--error)', marginTop: '1rem', fontSize: '0.875rem' }}>{error}</p>}

            {results.length > 0 && (
                <div className="search-result">
                    <div className="table-container">
                        <table>
                            <thead>
                                <tr>
                                    <th><Hash size={14} style={{ marginRight: '4px' }} />ID</th>
                                    <th><User size={14} style={{ marginRight: '4px' }} />Name</th>
                                    <th><Mail size={14} style={{ marginRight: '4px' }} />Email</th>
                                    <th><Building2 size={14} style={{ marginRight: '4px' }} />Dept ID</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map((emp) => (
                                    <tr key={emp.eid}>
                                        <td>{emp.eid}</td>
                                        <td style={{ fontWeight: 600 }}>{emp.ename}</td>
                                        <td style={{ color: 'var(--text-muted)' }}>{emp.email}</td>
                                        <td><span className="badge">{emp.did}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default EmployeeSearch;
