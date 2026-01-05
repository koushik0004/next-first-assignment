'use client';

import { Form } from '../components/Form';
import { UserList } from '../components/UserList';
import { useUser } from '../context/UserContext';

export default function Page() {
  const { searchQuery, setSearchQuery } = useUser();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold text-center mb-6">Hello World</h1>
      <Form />

      <div className="mt-10 mb-6 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search users by name or email..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <UserList />
    </main>
  );
}