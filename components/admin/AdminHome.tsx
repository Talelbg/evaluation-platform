
import React, { useContext } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView } from '../../types';

const AdminHome: React.FC = () => {
    const context = useContext(AppContext);
    
    const navItems = [
        { view: AppView.ADMIN_DASHBOARD, title: 'Scores Dashboard', description: 'View all scores from all judges.', icon: '📊' },
        { view: AppView.PROJECT_MANAGEMENT, title: 'Manage Projects', description: 'Upload and assign projects to tracks.', icon: '🚀' },
        { view: AppView.TRACK_MANAGEMENT, title: 'Manage Tracks', description: 'Create tracks, define criteria, and assign judges.', icon: '🛤️' },
        { view: AppView.JURY_MANAGEMENT, title: 'Manage Jury', description: 'Add or edit judges and administrators.', icon: '👥' },
        { view: AppView.CRITERIA_LIBRARY, title: 'Criteria Library', description: 'Create and manage evaluation criteria.', icon: '📝' },
    ];

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {navItems.map(item => (
                    <button
                        key={item.view}
                        onClick={() => context?.setView(item.view)}
                        className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-left flex items-start space-x-4"
                    >
                        <div className="text-4xl">{item.icon}</div>
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800">{item.title}</h3>
                            <p className="mt-1 text-gray-600">{item.description}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default AdminHome;
