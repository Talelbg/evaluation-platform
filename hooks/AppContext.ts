
import { createContext } from 'react';
import { AppData, AppView, User } from '../types';

interface AppContextType {
    view: AppView;
    setView: (view: AppView) => void;
    selectedTrackId: string | null;
    setSelectedTrackId: (id: string | null) => void;
    selectedProjectId: string | null;
    setSelectedProjectId: (id: string | null) => void;
    currentUser: User | null;
    users: User[];
    appData: AppData;
    setAppData: React.Dispatch<React.SetStateAction<AppData>>;
    logout: () => void;
}

export const AppContext = createContext<AppContextType | null>(null);
