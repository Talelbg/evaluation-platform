
import React, { createContext, useContext, useState, useMemo, ReactNode } from 'react';
import { AppData, User } from '../types';
import { MOCK_DATA } from '../data/mockData';

interface AppDataContextValue {
    users: User[];
    currentUser: User | null;
    setCurrentUser: React.Dispatch<React.SetStateAction<User | null>>;
    appData: AppData;
    setAppData: React.Dispatch<React.SetStateAction<AppData>>;
}

const AppDataContext = createContext<AppDataContextValue | undefined>(undefined);

export const AppDataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [appData, setAppData] = useState<AppData>(MOCK_DATA);

    const users = useMemo(() => appData.users, [appData.users]);
    
    const value = {
        users,
        currentUser,
        setCurrentUser,
        appData,
        setAppData
    };

    return (
        <AppDataContext.Provider value={value}>
            {children}
        </AppDataContext.Provider>
    );
};

export const useAppData = () => {
    const context = useContext(AppDataContext);
    if (context === undefined) {
        throw new Error('useAppData must be used within an AppDataProvider');
    }
    return context;
};

export type { User };
