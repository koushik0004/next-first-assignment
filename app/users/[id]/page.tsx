'use client';

import { useParams } from 'next/navigation';
import { useUser } from '../../../context/UserContext';
import { UserDetails } from '../../../components/UserDetails';

export default function UserDetailPage() {
  const { id } = useParams();
  const { users, loading, error } = useUser();

  if (loading) {
    return <div className="text-center p-8 text-lg">Loading user details...</div>;
  }

  if (error) {
    return <div className="text-center p-8 text-lg text-red-600">Error: {error}</div>;
  }

  const userId = Array.isArray(id) ? id[0] : id;
  const user = users.find(u => u.id.toString() === userId);

  if (!user) {
    return <div className="text-center p-8 text-lg">User not found.</div>;
  }

  return <UserDetails user={user} />;
}