
import React, { useState, useMemo } from 'react';
import { useAppData, AppDataProvider, User } from './hooks/useAppData';
import { AppContext } from './hooks/AppContext';
import AdminDashboard from './components/admin/AdminDashboard';
import JudgeDashboard from './components/judge/JudgeDashboard';
import LoginScreen from './components/LoginScreen';
import { AppView } from './types';

const AppContent: React.FC = () => {
    const { users, currentUser, setCurrentUser, appData, setAppData } = useAppData();
    const [view, setView] = useState<AppView>(AppView.ADMIN_HOME);
    const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
    const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

    const handleLogin = (user: User) => {
        setCurrentUser(user);
        if (user.Role === 'Admin') {
            setView(AppView.ADMIN_HOME);
        } else {
            setView(AppView.JUDGE_INSTRUCTIONS);
        }
    };

    const handleLogout = () => {
        setCurrentUser(null);
    };

    const contextValue = useMemo(() => ({
        view,
        setView,
        selectedTrackId,
        setSelectedTrackId,
        selectedProjectId,
        setSelectedProjectId,
        currentUser,
        users,
        appData,
        setAppData,
        logout: handleLogout
    }), [view, selectedTrackId, selectedProjectId, currentUser, users, appData, setAppData, handleLogout]);

    if (!currentUser) {
        return <LoginScreen users={users} onLogin={handleLogin} />;
    }

    return (
        <AppContext.Provider value={contextValue}>
            <div className="min-h-screen bg-gray-100">
                {currentUser.Role === 'Admin' ? <AdminDashboard /> : <JudgeDashboard />}
            </div>
        </AppContext.Provider>
    );
};


const App: React.FC = () => {
    return (
        <AppDataProvider>
            <AppContent />
        </AppDataProvider>
    );
};

export default App;
