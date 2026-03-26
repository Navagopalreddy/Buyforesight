import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, SortAsc, SortDesc, Building2, Users, Rocket, Plus, X, Mail, Phone, UserPlus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUsers } from '../context/UserContext'

const CompanyDirectory = () => {
  const { users, loading, addUser } = useUsers()
  const [searchTerm, setSearchTerm] = useState('')
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' })
  const [isModalOpen, setIsModalOpen] = useState(false)
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: { name: '', catchPhrase: '', bs: '' }
  })

  const navigate = useNavigate()

  // Process unique companies from users
  const companies = useMemo(() => {
    const compMap = new Map()
    users.forEach(u => {
      const c = u.company
      const companyKey = c.name.trim()
      if (!compMap.has(companyKey)) {
        compMap.set(companyKey, {
          ...c,
          memberCount: 1,
          members: [u]
        })
      } else {
        const existing = compMap.get(companyKey)
        existing.memberCount += 1
        existing.members.push(u)
      }
    })
    return Array.from(compMap.values())
  }, [users])

  const handleSort = (key) => {
    let direction = 'asc'
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc'
    }
    setSortConfig({ key, direction })
  }

  const filteredAndSortedCompanies = useMemo(() => {
    let result = [...companies]

    // Filtering logic for "Company Level" search for users
    // If search term matches a user name, we show that company
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase()
      result = result.filter(c => 
        c.name.toLowerCase().includes(lowerSearch) || 
        c.bs.toLowerCase().includes(lowerSearch) ||
        c.members.some(m => m.name.toLowerCase().includes(lowerSearch) || m.email.toLowerCase().includes(lowerSearch))
      )
    }

    // Sorting
    result.sort((a, b) => {
      const isAsc = sortConfig.direction === 'asc';
      
      let aVal = a[sortConfig.key];
      let bVal = b[sortConfig.key];

      // Handle numerical sort
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        if (aVal !== bVal) {
          return isAsc ? aVal - bVal : bVal - aVal;
        }
      } else {
        // Handle string sort
        const strA = String(aVal).toLowerCase();
        const strB = String(bVal).toLowerCase();
        if (strA !== strB) {
          return isAsc ? strA.localeCompare(strB) : strB.localeCompare(strA);
        }
      }

      // Secondary sort by Name (stable)
      return a.name.localeCompare(b.name);
    });

    return result
  }, [companies, searchTerm, sortConfig])

  const handleSubmit = (e) => {
    e.preventDefault()
    addUser(formData)
    setIsModalOpen(false)
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: { name: '', catchPhrase: '', bs: '' }
    })
  }

  if (loading) return (
    <div className="flex items-center justify-center" style={{ height: '80vh' }}>
      <div className="dashboard-title">Loading Hub...</div>
    </div>
  )

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 className="dashboard-title" style={{ margin: 0 }}>
          <Building2 size={32} /> Company Hub
        </h1>
        <button 
          className="btn-primary" 
          style={{ width: 'auto', display: 'flex', gap: '8px', alignItems: 'center' }}
          onClick={() => setIsModalOpen(true)}
        >
          <UserPlus size={18} /> Add New User
        </button>
      </div>

      <div className="search-container">
        <div style={{ position: 'relative', flex: 1 }}>
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: 'var(--text-muted)' 
            }} 
          />
          <input
            type="text"
            className="search-input"
            placeholder="Search users or companies..."
            style={{ paddingLeft: '40px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <button 
          className={`sort-button ${sortConfig.key === 'name' ? 'active' : ''}`}
          onClick={() => handleSort('name')}
        >
          Company {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? <SortAsc size={16}/> : <SortDesc size={16}/>)}
        </button>
        
        <button 
          className={`sort-button ${sortConfig.key === 'memberCount' ? 'active' : ''}`}
          onClick={() => handleSort('memberCount')}
        >
          Size {sortConfig.key === 'memberCount' && (sortConfig.direction === 'asc' ? <SortAsc size={16}/> : <SortDesc size={16}/>)}
        </button>
      </div>

      <motion.div className="user-grid" layout>
        <AnimatePresence>
          {filteredAndSortedCompanies.map((company) => (
            <motion.div
              layout
              key={company.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-panel user-card"
              onClick={() => navigate(`/company/${encodeURIComponent(company.name)}`)}
            >
              <h3>{company.name}</h3>
              <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>"{company.catchPhrase}"</p>
              
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '0.75rem' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>STRATEGY</p>
                <p style={{ fontSize: '0.9rem', color: 'white' }}>{company.bs}</p>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {company.members.slice(0, 3).map((m, i) => (
                    <div key={i} style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'linear-gradient(45deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 700, border: '2px solid #0f172a' }}>
                      {m.name.charAt(0)}
                    </div>
                  ))}
                  {company.memberCount > 3 && <div style={{ fontSize: '12px', color: 'var(--text-muted)', alignSelf: 'center', marginLeft: '4px' }}>+{company.memberCount - 3}</div>}
                </div>
                <p style={{ margin: 0 }}><Users size={14} /> {company.memberCount}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Add User Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="modal-content"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <h2>Add New Employee</h2>
                <X style={{ cursor: 'pointer' }} onClick={() => setIsModalOpen(false)} />
              </div>
              
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input 
                    required 
                    className="form-input" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input 
                    required 
                    type="email" 
                    className="form-input" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Company Name</label>
                  <input 
                    required 
                    className="form-input" 
                    value={formData.company.name}
                    onChange={(e) => setFormData({
                      ...formData, 
                      company: { ...formData.company, name: e.target.value, catchPhrase: 'Growing with excellence', bs: 'Innovation' }
                    })}
                  />
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                  <button type="button" className="btn-ghost" style={{ flex: 1 }} onClick={() => setIsModalOpen(false)}>Cancel</button>
                  <button type="submit" className="btn-primary" style={{ flex: 2 }}>Create User</button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CompanyDirectory
