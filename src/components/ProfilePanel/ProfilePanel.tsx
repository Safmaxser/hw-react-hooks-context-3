import type { MouseEventHandler } from 'react';
import type { ProfileModel } from '../../models';

export type ProfilePanelProps = {
  profile: ProfileModel,
  onLogout: MouseEventHandler<HTMLButtonElement>
}

export function ProfilePanel({ profile, onLogout }: ProfilePanelProps) {
  return (
    <div className="auth-system__profile">
      <h3>
        {`Hello, ${profile.name}`}
      </h3>
      <img src={profile.avatar} alt="Profile avatar" />
      <button type="button" onClick={onLogout}>Logout</button>
    </div>
  );
}
