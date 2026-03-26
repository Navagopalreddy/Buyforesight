import React, { useMemo } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Building2, Users, Target, Mail, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUsers } from '../context/UserContext'

const CompanyDetail = () => {
  const { name } = useParams()
  const { users, loading } = useUsers()
  const navigate = useNavigate()

  const decodedName = decodeURIComponent(name)

  const companyUsers = useMemo(() => {
    return users.filter(u => u.company.name.trim() === decodedName.trim())
  }, [users, decodedName])

  if (loading) return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '100px' }}>
      <div className="dashboard-title">Loading Profile...</div>
    </div>
  )

  if (companyUsers.length === 0) return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
       <h1 className="dashboard-title">Company Not Found</h1>
       <Link to="/" className="back-link"><ArrowLeft size={18}/> Back to Hub</Link>
    </div>
  )

  const company = companyUsers[0].company

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel detail-view animate-fade-in"
      style={{ maxWidth: '1000px' }}
    >
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Hub
      </Link>

      <div className="detail-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'white' }}>
          <Building2 size={42} color="var(--primary)" />
          <div>
             <h1 style={{ fontSize: '2.5rem' }}>{company.name}</h1>
             <p style={{ fontStyle: 'italic', fontSize: '1.2rem', color: 'var(--text-muted)' }}>"{company.catchPhrase}"</p>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '3rem', marginTop: '2rem' }}>
        <div className="detail-section">
          <h4><Target size={16} /> Strategy</h4>
          <p style={{ color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, fontSize: '0.8rem' }}>Business Focus:</p>
          <p style={{ margin: '8px 0', fontSize: '1.1rem' }}>{company.bs}</p>
          
          <div style={{ marginTop: '2.5rem', background: 'rgba(99, 102, 241, 0.05)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--card-border)' }}>
             <h4 style={{ margin: 0 }}>Team Size</h4>
             <p style={{ fontSize: '3rem', fontWeight: 700, margin: '0.5rem 0', color: 'white' }}>{companyUsers.length}</p>
             <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Employees in Directory</p>
          </div>
        </div>

        <div className="detail-section">
          <h4><Users size={16} /> Team Members</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <AnimatePresence>
              {companyUsers.map((u, i) => (
                <motion.div
                  key={u.id || i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ x: 10, background: 'rgba(255,255,255,0.05)' }}
                  className="glass-panel"
                  style={{ 
                    padding: '1.25rem', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'rgba(255,255,255,0.02)'
                  }}
                  onClick={() => navigate(`/user/${u.id}`)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, color: 'white', margin: 0 }}>{u.name}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={12} /> {u.email}</p>
                    </div>
                  </div>
                  <ChevronRight size={18} color="var(--primary)" />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default CompanyDetail
