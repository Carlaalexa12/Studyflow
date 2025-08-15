import React, { useState, useEffect } from 'react';

function Profile() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('profile');
    return saved
      ? JSON.parse(saved)
      : {
          name: '',
          school: '',
          activities: '',
          photo: ''
        };
  });

  const [editing, setEditing] = useState(true);

  useEffect(() => {
    localStorage.setItem('profile', JSON.stringify(profile));
  }, [profile]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, photo: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="card" style={{ backgroundColor: 'var(--card-bg)' }}>
      <div className="card-body">
        <h4 className="card-title">Student Profile</h4>

        {editing ? (
          <form>
            <div className="mb-2">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="Name"
              />
            </div>
            <div className="mb-2">
              <label className="form-label">School</label>
              <input
                type="text"
                className="form-control"
                name="school"
                value={profile.school}
                onChange={handleChange}
                placeholder="School"
              />
            </div>
            <div className="mb-2">
              <label className="form-label">Other Activities</label>
              <textarea
                className="form-control"
                name="activities"
                value={profile.activities}
                onChange={handleChange}
                placeholder="Clubs, sports, hobbies..."
              ></textarea>
            </div>
            <div className="mb-2">
              <label className="form-label">Profile Photo</label>
              <input
                type="file"
                accept="image/*"
                className="form-control"
                onChange={handlePhotoChange}
              />
            </div>
            <button
              type="button"
              className="btn btn-success"
              onClick={() => setEditing(false)}
            >
              Save
            </button>
          </form>
        ) : (
          <div className="text-center">
            {profile.photo && (
              <img
                src={profile.photo}
                alt="Profile"
                className="img-fluid rounded-circle mb-3"
                style={{ width: '150px', height: '150px', objectFit: 'cover' }}
              />
            )}
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>School:</strong> {profile.school}</p>
            <p><strong>Activities:</strong> {profile.activities}</p>
            <button className="btn btn-secondary" onClick={() => setEditing(true)}>
              Edit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;

