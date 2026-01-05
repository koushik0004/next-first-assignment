'use client';

import { useActionState } from 'react';
import { saveData, SaveDataState } from '../app/actions';

const initialState: SaveDataState = {
  message: '',
  success: false,
};

export function Form() {
  const [state, formAction] = useActionState(saveData, initialState);

  return (
    <div className="p-8 border rounded-lg max-w-sm mx-auto mt-10">
      <h2 className="text-xl font-semibold mb-4">Save Data to Database</h2>
      <form action={formAction} className="space-y-4">
        <div>
          <label htmlFor="data" className="block text-sm font-medium text-gray-700">
            Data
          </label>
          <input
            id="data"
            name="data"
            type="text"
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="Enter some data"
          />
        </div>
        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Save
        </button>
      </form>
      {state.message && (
        <p className={`mt-4 text-sm ${state.success ? 'text-green-600' : 'text-red-600'}`}>
          {state.message}
        </p>
      )}
    </div>
  );
}
