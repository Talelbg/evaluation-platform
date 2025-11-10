
import React, { useContext } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView } from '../../types';
import AdminHome from './AdminHome';
import Header from '../common/Header';
import TrackManagement from './TrackManagement';
import ProjectManagement from './ProjectManagement';
import CriteriaLibrary from './CriteriaLibrary';
import JuryManagement from './JuryManagement';
import AdminScoreDashboard from './AdminScoreDashboard';

const AdminDashboard: React.FC = () => {
    const context = useContext(AppContext);

    const renderView = () => {
        switch (context?.view) {
            case AppView.ADMIN_HOME:
                return <AdminHome />;
            case AppView.TRACK_MANAGEMENT:
            case AppView.TRACK_DETAIL:
                return <TrackManagement />;
            case AppView.PROJECT_MANAGEMENT:
                return <ProjectManagement />;
            case AppView.CRITERIA_LIBRARY:
                return <CriteriaLibrary />;
            case AppView.JURY_MANAGEMENT:
                return <JuryManagement />;
            case AppView.ADMIN_DASHBOARD:
                return <AdminScoreDashboard />;
            default:
                return <AdminHome />;
        }
    };
    
    const getTitle = () => {
        switch (context?.view) {
            case AppView.ADMIN_HOME: return "Admin Home";
            case AppView.TRACK_MANAGEMENT: return "Track Management";
            case AppView.TRACK_DETAIL: return "Track Details";
            case AppView.PROJECT_MANAGEMENT: return "Project Management";
            case AppView.CRITERIA_LIBRARY: return "Criteria Library";
            case AppView.JURY_MANAGEMENT: return "Jury Management";
            case AppView.ADMIN_DASHBOARD: return "Scores Dashboard";
            default: return "Admin Dashboard";
        }
    }

    return (
        <div className="flex h-screen">
            <main className="flex-1 flex flex-col">
                <Header title={getTitle()} />
                <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    {renderView()}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
