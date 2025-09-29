import { useRef } from 'react'

export default function AvatarUpload({ value, onChange, onClear }) {
  const fileRef = useRef(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onChange?.(reader.result) // dataURL
    reader.readAsDataURL(file)
  }

  return (
    <div className="avatar-upload">
      <div className="avatar-preview">
        {value ? (
          <img src={value} alt="Avatar preview" />
        ) : (
          <div className="avatar-fallback">No Avatar</div>
        )}
      </div>

      <div className="avatar-actions">
        <button
          type="button"
          className="btn"
          onClick={() => fileRef.current?.click()}
        >
          Upload Avatar
        </button>
        {value && (
          <button type="button" className="btn btn-secondary" onClick={onClear}>
            Remove
          </button>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          hidden
        />
      </div>
    </div>
  )
}
