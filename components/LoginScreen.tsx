
import React, { useState } from 'react';
import { User } from '../types';

interface LoginScreenProps {
    users: User[];
    onLogin: (user: User) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ users, onLogin }) => {
    const [selectedUserId, setSelectedUserId] = useState<string>(users[0]?.Jury_ID || '');

    const handleLogin = () => {
        const user = users.find(u => u.Jury_ID === selectedUserId);
        if (user) {
            onLogin(user);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-lg">
                <div className="text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900">Hackathon Evaluation</h1>
                    <p className="mt-2 text-lg text-gray-600">Please select your user profile to log in.</p>
                </div>
                <div className="space-y-6">
                    <div>
                        <label htmlFor="user-select" className="block text-sm font-medium text-gray-700">Select User</label>
                        <select
                            id="user-select"
                            value={selectedUserId}
                            onChange={(e) => setSelectedUserId(e.target.value)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                        >
                            {users.map(user => (
                                <option key={user.Jury_ID} value={user.Jury_ID}>
                                    {user.Jury_Name} ({user.Role})
                                </option>
                            ))}
                        </select>
                    </div>
                    <button
                        onClick={handleLogin}
                        disabled={!selectedUserId}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300"
                    >
                        Log In
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;
