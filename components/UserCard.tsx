'use client';

import Link from 'next/link';
import { User } from '../context/UserContext';
import styles from './components.module.scss'; // Import SCSS module

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  return (
    <Link href={`/users/${user.id}`} className={styles.userCard}>
      <div className={styles.userCard__content}>
        <h3 className={styles.userCard__name}>{user.name}</h3>
        <p className={styles.userCard__email}>{user.email}</p>
      </div>
    </Link>
  );
}
