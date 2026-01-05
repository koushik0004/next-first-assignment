'use client';

import { useParams, useRouter } from 'next/navigation';
import { User } from '../context/UserContext';
import styles from './components.module.scss';

interface UserDetailsProps {
  user: User;
}

export function UserDetails({ user }: Readonly<UserDetailsProps>) {
  const params = useParams();
  const router = useRouter();
  return (
    <div className={styles.userDetailsCard}>
      <div className={styles.userDetailsHeader}>
        <h1 className={styles.userDetailsName}>{user.name}</h1>
        <p className={styles.userDetailsUsername}>@{user.username}</p>
      </div>
      <div className={styles.userDetailsBody}>
        <p><span className={styles.label}>Email:</span> {user.email}</p>
        <p><span className={styles.label}>Phone:</span> {user.phone}</p>
        <p><span className={styles.label}>Website:</span> <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">{user.website}</a></p>
        {user.address && (
          <div className={styles.userCard__email}>
            <p><strong className={styles.label}>Address:</strong></p>
            <p className={styles.label}>{user.address.street}, {user.address.suite}</p>
            <p className={styles.label}>{user.address.city}, {user.address.zipcode}</p>
          </div>
        )}
        {user.company && (
            <div className={styles.userCard__email}>
              <p><strong className={styles.label}>Company:</strong> {user.company.name}</p>
              <p className={styles.label}>{user.company.catchPhrase}</p>
            </div>
          )}
      </div>
      <div className={`${styles.backContainer} m-4 text-gray-600`}>
        <button 
          onClick={() => router.back()}
          className={styles.backButton}
          type="button"
        >
          ← Back to Users
        </button>
      </div>
    </div>
  );
}
