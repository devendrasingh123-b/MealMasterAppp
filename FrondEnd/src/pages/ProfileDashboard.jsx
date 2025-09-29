import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
// import { getProfile, clearProfile } from '../services/profileStorage.js'
import { getProfile, clearProfile } from "../services/profileStorage.js"
import '../styles/profile.css'  // external CSS for dashboard/profile
// import Navbar from '../components/Navbar.jsx';

export default function ProfileDashboard() {
  const [profile, setProfile] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    setProfile(getProfile())
  }, [])

  if (!profile) {
    return (
      <div className="card empty-card">
        <h2>No Profile Found</h2>
        <p className="muted">Setup your preferences to personalize MealMaster.</p>
        <Link className="btn primary" to="/profile/setup">Create Profile</Link>
      </div>
    )
  }

  const { avatar, dietary, fitnessGoal, cuisines } = profile

  return (
    <>
      {/* <Navbar />  */}
 
    <div className="card profile-card">
      <div className="profile-header">
        <div className="profile-avatar">
          {avatar ? <img src={avatar} alt="Avatar" /> : <div className="avatar-fallback">MM</div>}
        </div>
        <div className="profile-actions">
          <button className="btn primary" onClick={() => navigate('/profile/setup')}>Edit</button>
          <button
            className="btn btn-secondary"
            onClick={() => {
              if (confirm('Clear saved profile?')) {
                clearProfile()
                setProfile(null)
              }
            }}
          >
            Clear
          </button>
        </div>
      </div>

      <div className="profile-section">
        <h3>Dietary Restrictions</h3>
        <ul className="tag-list">
          {Object.entries(dietary).filter(([, v]) => v).length === 0
            ? <li className="muted">None</li>
            : Object.entries(dietary)
                .filter(([, v]) => v)
                .map(([k]) => <li key={k} className="tag">{labelFromKey(k)}</li>)
          }
        </ul>
      </div>

      <div className="profile-section">
        <h3>Fitness Goal</h3>
        <p className="pill">{goalLabel(fitnessGoal)}</p>
      </div>

      <div className="profile-section">
        <h3>Cuisine Preferences</h3>
        <ul className="tag-list">
          {(!cuisines || cuisines.length === 0)
            ? <li className="muted">No cuisines selected</li>
            : cuisines.map((c) => <li key={c} className="tag">{c}</li>)
          }
        </ul>
      </div>
    </div>
       </>
  )
}

function labelFromKey(k) {
  if (k === 'vegetarian') return 'Vegetarian'
  if (k === 'vegan') return 'Vegan'
  if (k === 'glutenFree') return 'Gluten-free'
  return k
}

function goalLabel(g) {
  if (g === 'weight_loss') return 'Weight Loss'
  if (g === 'muscle_gain') return 'Muscle Gain'
  if (g === 'maintenance') return 'Maintenance'
  return g
}
