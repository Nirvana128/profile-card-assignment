import "./ProfileCard.css";

interface ProfileCardProps {
  name: string;
  role: string;
  bio?: string;
}

function ProfileCard({ name, role, bio }: ProfileCardProps) {
  return (
    <div className="profile-card">
      <span className="profile-card__badge">{role}</span>
      <h2 className="profile-card__name">{name}</h2>
      {bio && <p className="profile-card__bio">{bio}</p>}
    </div>
  );
}

export default ProfileCard;