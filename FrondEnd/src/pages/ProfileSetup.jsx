import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AvatarUpload from '../components/AvatarUpload.jsx'
import { saveProfile, getProfile } from '../services/profileStorage.js'
import '../styles/form.css'    // external CSS for forms

const CUISINES = ['Indian', 'Italian', 'Chinese', 'Mexican', 'Mediterranean', 'Japanese']
const DIET_OPTIONS = [
  { key: 'vegetarian', label: 'Vegetarian' },
  { key: 'vegan', label: 'Vegan' },
  { key: 'glutenFree', label: 'Gluten-free' },
]

export default function ProfileSetup() {
  const navigate = useNavigate()

  // state
  const [avatar, setAvatar] = useState('')
  const [dietary, setDietary] = useState({
    vegetarian: false,
    vegan: false,
    glutenFree: false,
  })
  const [fitnessGoal, setFitnessGoal] = useState('weight_loss')
  const [cuisines, setCuisines] = useState([])

  // अगर profile पहले से है तो prefill कर दो
  useEffect(() => {
    const existing = getProfile()
    if (existing) {
      setAvatar(existing.avatar || '')
      setDietary({
        vegetarian: !!existing?.dietary?.vegetarian,
        vegan: !!existing?.dietary?.vegan,
        glutenFree: !!existing?.dietary?.glutenFree,
      })
      setFitnessGoal(existing.fitnessGoal || 'weight_loss')
      setCuisines(existing.cuisines || [])
    }
  }, [])

  const toggleDiet = (key) => {
    setDietary((d) => ({ ...d, [key]: !d[key] }))
  }

  const toggleCuisine = (c) => {
    setCuisines((prev) =>
      prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]
    )
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const payload = {
      avatar,
      dietary,
      fitnessGoal,
      cuisines,
    }

    // Basic validation (कम से कम एक cuisine optional है; आप चाहो तो required कर सकते हो)
    saveProfile(payload)
    navigate('/profile')
  }

  return (
    <div className="card form-card">
      <h2>Profile Setup</h2>
      <p className="muted">Avatar, Dietary Restrictions, Fitness Goal, Cuisine Preferences</p>

      <form onSubmit={handleSubmit} className="form">
        {/* Avatar */}
        <div className="form-row">
          <label>Avatar/Profile Picture</label>
          <AvatarUpload
            value={avatar}
            onChange={setAvatar}
            onClear={() => setAvatar('')}
          />
        </div>

        {/* Dietary Restrictions */}
        <div className="form-row">
          <label>Dietary Restrictions</label>
          <div className="checkbox-group">
            {DIET_OPTIONS.map((opt) => (
              <label key={opt.key} className="checkbox">
                <input
                  type="checkbox"
                  checked={dietary[opt.key]}
                  onChange={() => toggleDiet(opt.key)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Fitness Goal */}
        <div className="form-row">
          <label>Fitness Goal</label>
          <select
            value={fitnessGoal}
            onChange={(e) => setFitnessGoal(e.target.value)}
          >
            <option value="weight_loss">Weight Loss</option>
            <option value="muscle_gain">Muscle Gain</option>
            <option value="maintenance">Maintenance</option>
          </select>
        </div>

        {/* Cuisine Preferences */}
        <div className="form-row">
          <label>Cuisine Preferences</label>
          <div className="chip-group">
            {CUISINES.map((c) => (
              <button
                type="button"
                key={c}
                className={`chip ${cuisines.includes(c) ? 'chip-active' : ''}`}
                onClick={() => toggleCuisine(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn primary">Save Profile</button>
          <button type="button" className="btn" onClick={() => navigate('/profile')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
