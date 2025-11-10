export interface User {
    Jury_ID: string;
    Jury_Name: string;
    Jury_Email: string;
    Role: 'Judge' | 'Admin';
}

export interface Track {
    Track_ID: string;
    Track_Name: string;
}

export interface Project {
    Project_ID: string;
    Project_Name: string;
    Team_Name: string;
    Track_Ref: string;
    GitHub_URL?: string;
    BUIDL_Profile?: string;
    Contact_Email?: string;
    Telegram?: string;
    Demo_Link?: string;
    Pitch_Deck?: string;
    Support_Document?: string;
}

export interface Criterion {
    Criterion_ID: string;
    Criterion_Name: string;
    Description: string;
}

export interface TrackWeight {
    Weight_ID: string;
    Track_Ref: string;
    Criterion_Ref: string;
    Weight: number;
}

export interface JuryAssignment {
    Assignment_ID: string;
    Jury_Ref: string;
    Track_Ref: string;
}

export interface Score {
    Score_ID: string;
    Jury_Ref: string;
    Project_Ref: string;
    Criterion_Ref: string;
    Raw_Score: number;
    Weighted_Score: number;
    Remarks: string;
}

export interface Instruction {
    Header: string;
    Details: string;
}

export interface AppData {
    users: User[];
    tracks: Track[];
    projects: Project[];
    criteria: Criterion[];
    trackWeights: TrackWeight[];
    juryAssignments: JuryAssignment[];
    scores: Score[];
    instructions: Instruction[];
}

export enum AppView {
    // Admin Views
    ADMIN_HOME = 'ADMIN_HOME',
    ADMIN_DASHBOARD = 'ADMIN_DASHBOARD',
    TRACK_MANAGEMENT = 'TRACK_MANAGEMENT',
    TRACK_DETAIL = 'TRACK_DETAIL',
    PROJECT_MANAGEMENT = 'PROJECT_MANAGEMENT',
    CRITERIA_LIBRARY = 'CRITERIA_LIBRARY',
    JURY_MANAGEMENT = 'JURY_MANAGEMENT',

    // Judge Views
    JUDGE_INSTRUCTIONS = 'JUDGE_INSTRUCTIONS',
    JUDGE_EVALUATION_LIST = 'JUDGE_EVALUATION_LIST',
    JUDGE_SCORE_FORM = 'JUDGE_SCORE_FORM',
}