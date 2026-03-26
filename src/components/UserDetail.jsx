import React, { useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, Mail, Globe, Phone, MapPin, Building, Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'
import { useUsers } from '../context/UserContext'

const UserDetail = () => {
  const { id } = useParams()
  const { users, loading } = useUsers()

  const user = useMemo(() => {
    return users.find(u => String(u.id) === String(id))
  }, [users, id])

  if (loading) return (
    <div className="container" style={{ display: 'flex', justifyContent: 'center', paddingTop: '100px', height: '80vh' }}>
      <div className="dashboard-title">Loading User Detail...</div>
    </div>
  )

  if (!user) return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '100px' }}>
       <h1 className="dashboard-title">User Not Found</h1>
       <Link to="/" className="back-link"><ArrowLeft size={18}/> Back to Hub</Link>
    </div>
  )

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.05 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel detail-view animate-fade-in"
    >
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to Hub
      </Link>

      <div className="detail-header">
        <h1 style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'white', fontSize: '3rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '1.5rem', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 700 }}>
             {user.name.charAt(0)}
          </div>
          {user.name}
        </h1>
        {user.username && <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginTop: '0.5rem' }}>@{user.username}</p>}
      </div>

      <div className="detail-grid">
        <div className="detail-section">
          <h4><Briefcase size={16} /> Company</h4>
          <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'white' }}>{user.company.name}</p>
          <p style={{ fontStyle: 'italic', margin: '4px 0', opacity: 0.8 }}>"{user.company.catchPhrase}"</p>
          <p style={{ fontSize: '0.8rem', color: 'var(--accent)', fontWeight: 700 }}>{user.company.bs.toUpperCase()}</p>
        </div>

        <div className="detail-section">
          <h4><Mail size={16} /> Contact Information</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
             <p style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Mail size={14} color="var(--primary)" /> {user.email}</p>
             {user.phone && <p style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Phone size={14} color="var(--primary)" /> {user.phone}</p>}
             {user.website && <p style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Globe size={14} color="var(--primary)" /> <a href={`https://${user.website}`} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)', textDecoration: 'none' }}>{user.website}</a></p>}
          </div>
        </div>

        {user.address && (
          <div className="detail-section" style={{ gridColumn: 'span 2' }}>
            <h4><MapPin size={16} /> Primary Address</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                 <p style={{ fontSize: '1.1rem', color: 'white' }}>{user.address.suite}</p>
                 <p>{user.address.street}</p>
                 <p>{user.address.city}, {user.address.zipcode}</p>
              </div>
              {user.address.geo && (
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '1rem', border: '1px solid var(--card-border)', alignSelf: 'center' }}>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>COORDINATES</p>
                  <p style={{ fontSize: '0.9rem' }}>{user.address.geo.lat}, {user.address.geo.lng}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

export default UserDetail
