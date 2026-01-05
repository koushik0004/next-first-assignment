'use client';

import { useUser } from '../context/UserContext';
import { UserCard } from './UserCard';
import styles from './components.module.scss'; // Import SCSS module

export function UserList() {
  const { users, loading, error, searchQuery } = useUser();

  if (loading) {
    return <div className={styles.loading}>Loading users...</div>;
  }

  if (error) {
    return <div className={styles.error}>Error: {error}</div>;
  }

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filteredUsers.length === 0) {
    return <div className={styles.noResults}>No users found.</div>;
  }

  return (
    <div className={styles.userListGrid}>
      {filteredUsers.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
