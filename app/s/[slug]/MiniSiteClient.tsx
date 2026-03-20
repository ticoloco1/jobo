'use client';
import ProfilePage from '@/components/ProfilePage';
export default function MiniSiteClient({ profile }: { profile: any }) {
  return <ProfilePage profile={profile} isOwner={false} />;
}
