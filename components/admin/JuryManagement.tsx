import React, { useContext, useState } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView, User } from '../../types';

const JuryManagement: React.FC = () => {
    const context = useContext(AppContext);
    const [newUserName, setNewUserName] = useState('');
    const [newUserEmail, setNewUserEmail] = useState('');
    const [newUserRole, setNewUserRole] = useState<'Judge' | 'Admin'>('Judge');

    if (!context) return null;

    const { appData, setAppData, setView } = context;

    const handleAddUser = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newUserName || !newUserEmail) {
            alert('Please provide a name and email.');
            return;
        }

        const newUser: User = {
            Jury_ID: crypto.randomUUID(),
            Jury_Name: newUserName,
            Jury_Email: newUserEmail,
            Role: newUserRole,
        };

        setAppData(prev => ({
            ...prev,
            users: [...prev.users, newUser],
        }));

        setNewUserName('');
        setNewUserEmail('');
        setNewUserRole('Judge');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <button
                    onClick={() => setView(AppView.ADMIN_HOME)}
                    className="text-indigo-600 hover:text-indigo-800 flex items-center"
                >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Back to Admin Home
                </button>
            </div>
            
            <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New User</h3>
                <form onSubmit={handleAddUser} className="grid grid-cols-1 gap-4 sm:grid-cols-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={newUserName}
                        onChange={e => setNewUserName(e.target.value)}
                        className="sm:col-span-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <input
                        type="email"
                        placeholder="Email Address"
                        value={newUserEmail}
                        onChange={e => setNewUserEmail(e.target.value)}
                        className="sm:col-span-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                     <select
                        value={newUserRole}
                        onChange={e => setNewUserRole(e.target.value as 'Judge' | 'Admin')}
                        className="sm:col-span-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    >
                        <option value="Judge">Judge</option>
                        <option value="Admin">Admin</option>
                    </select>
                    <button
                        type="submit"
                        className="sm:col-span-1 w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Add User
                    </button>
                </form>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Jury & Admin Users</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">List of all registered users in the system.</p>
                </div>
                <div className="border-t border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {appData.users.map((user) => (
                                <tr key={user.Jury_ID}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.Jury_Name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.Jury_Email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.Role === 'Admin' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                                            {user.Role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default JuryManagement;