export default function Profile({ user }) {
  return (
    <section className="profile-section">
      <h1>My Profile</h1>
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">{user.fullName.charAt(0).toUpperCase()}</div>
          <div>
            <h2>{user.fullName}</h2>
            <p>{user.email}</p>
          </div>
        </div>
        <div className="profile-details">
          <div><span>Full Name</span><p>{user.fullName}</p></div>
          <div><span>Email</span><p>{user.email}</p></div>
          <div><span>Phone</span><p>{user.phone}</p></div>
          <div><span>Gender</span><p>{user.gender}</p></div>
          <div className="full-row"><span>Address</span><p>{user.address}</p></div>
        </div>
      </div>
    </section>
  );
}
