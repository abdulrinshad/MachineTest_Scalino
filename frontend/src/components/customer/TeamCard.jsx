import Avatar from '../common/Avatar';

export default function TeamCard({ member }) {
  return (
    <article className="team-card">
      <div className="team-card__avatar-wrap">
        <Avatar
          name={member.Name}
          path={member.ImagePath || member.ExistingImagePath}
          fallbackText="SC"
          imgClassName="team-card__avatar"
          fallbackClassName="team-card__fallback"
          alt={`${member.Name}${member.Designation ? ` — ${member.Designation}` : ''}`}
        />
      </div>

      <div className="team-card__body">
        {member.Designation && (
          <span className="team-card__role">{member.Designation}</span>
        )}
        <h3 className="team-card__name">{member.Name}</h3>
        {member.SubText && <p className="team-card__bio">{member.SubText}</p>}
      </div>
    </article>
  );
}
