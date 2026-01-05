'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { User } from '../../../context/UserContext';
import styles from '../../../components/components.module.scss';

export default function UserDetailPage() {
  const params = useParams();
  const router = useRouter();
  const userId = params.id as string;
  
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch user');
        }
        
        const userData = await response.json();
        setUser(userData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchUser();
    }
  }, [userId]);

  if (loading) {
    return <div className={styles.loading}>Loading user details...</div>;
  }

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.error}>Error: {error}</div>
        <button 
          onClick={() => router.back()}
          className={styles.backButton}
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className={styles.errorContainer}>
        <div className={styles.error}>User not found</div>
        <button 
          onClick={() => router.back()}
          className={styles.backButton}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <main className={styles.userDetail}>
      <div className={styles.backContainer}>
        <button 
          onClick={() => router.back()}
          className={styles.backButton}
          type="button"
        >
          ← Back to Users
        </button>
      </div>
      
      <div className={styles.userCard}>
        <h1 className={styles.userCard__name}>{user.name}</h1>
        <div className={styles.userCard__content}>
          <p className={styles.userCard__email}><strong>Email:</strong> {user.email}</p>
          <p className={styles.userCard__email}><strong>Username:</strong> {user.username}</p>
          <p className={styles.userCard__email}><strong>Phone:</strong> {user.phone}</p>
          <p className={styles.userCard__email}><strong>Website:</strong> {user.website}</p>
          {user.address && (
            <div className={styles.userCard__email}>
              <p><strong>Address:</strong></p>
              <p>{user.address.street}, {user.address.suite}</p>
              <p>{user.address.city}, {user.address.zipcode}</p>
            </div>
          )}
          {user.company && (
            <div className={styles.userCard__email}>
              <p><strong>Company:</strong> {user.company.name}</p>
              <p>{user.company.catchPhrase}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
