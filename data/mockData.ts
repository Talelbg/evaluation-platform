import { AppData } from '../types';

export const MOCK_DATA: AppData = {
    users: [
        { Jury_ID: 'J1', Jury_Name: 'Alice Admin', Jury_Email: 'admin@example.com', Role: 'Admin' },
        { Jury_ID: 'J2', Jury_Name: 'Bob Judge', Jury_Email: 'judge1@example.com', Role: 'Judge' },
        { Jury_ID: 'J3', Jury_Name: 'Charlie Judge', Jury_Email: 'judge2@example.com', Role: 'Judge' },
        { Jury_ID: 'J4', Jury_Name: 'Diana Judge', Jury_Email: 'judge3@example.com', Role: 'Judge' },
    ],
    tracks: [
        { Track_ID: 'T1', Track_Name: 'Onchain Finance & RWA' },
        { Track_ID: 'T2', Track_Name: 'AI-DePIN' },
        { Track_ID: 'T3', Track_Name: 'Gaming & Metaverse' },
        { Track_ID: 'T4', Track_Name: 'Sustainable Solutions' },
    ],
    projects: [
        { 
            Project_ID: 'P1', 
            Project_Name: 'Veridian Credit Protocol', 
            Team_Name: 'Team Veridian', 
            Track_Ref: 'T1',
            GitHub_URL: 'https://github.com/veridian',
            BUIDL_Profile: 'https://buidl.com/veridian',
            Contact_Email: 'contact@veridian.io',
            Telegram: '@VeridianProtocol',
            Demo_Link: 'https://demo.veridian.io',
            Pitch_Deck: 'https://veridian.io/deck.pdf',
        },
        { 
            Project_ID: 'P2', 
            Project_Name: 'Helios AI Weather Grid', 
            Team_Name: 'Helios Grid', 
            Track_Ref: 'T2',
            GitHub_URL: 'https://github.com/heliosgrid',
            BUIDL_Profile: 'https://buidl.com/helios',
            Contact_Email: 'team@heliosgrid.ai',
            Telegram: '@HeliosGrid',
            Demo_Link: 'https://demo.heliosgrid.ai',
            Pitch_Deck: 'https://heliosgrid.ai/pitch.pdf',
        },
        { 
            Project_ID: 'P3', 
            Project_Name: 'AgriChain RWA Bonds', 
            Team_Name: 'AgriTokenizers', 
            Track_Ref: 'T1',
            GitHub_URL: 'https://github.com/agrichain',
            BUIDL_Profile: 'https://buidl.com/agrichain',
            Contact_Email: 'contact@agrichain.farm',
            Telegram: '@AgriChain',
            Demo_Link: 'https://demo.agrichain.farm',
            Pitch_Deck: 'https://agrichain.farm/deck.pdf',
        },
        { 
            Project_ID: 'P4', 
            Project_Name: 'Project Chimera', 
            Team_Name: 'Metaverse Makers', 
            Track_Ref: 'T3',
            GitHub_URL: 'https://github.com/chimera',
            BUIDL_Profile: 'https://buidl.com/chimera',
            Contact_Email: 'hello@chimera.gg',
            Telegram: '@ChimeraGG',
            Demo_Link: 'https://demo.chimera.gg',
            Pitch_Deck: 'https://chimera.gg/pitch.pdf',
        },
        { 
            Project_ID: 'P5', 
            Project_Name: 'Aqua-Sustain Protocol', 
            Team_Name: 'Eco-Warriors', 
            Track_Ref: 'T4',
            GitHub_URL: 'https://github.com/aquasustain',
            BUIDL_Profile: 'https://buidl.com/aquasustain',
            Contact_Email: 'contact@aquasustain.org',
            Telegram: '@AquaSustain',
            Demo_Link: 'https://demo.aquasustain.org',
            Pitch_Deck: 'https://aquasustain.org/pitch.pdf',
        },
        { 
            Project_ID: 'P6', 
            Project_Name: 'DeCentra-Drive', 
            Team_Name: 'The Drivers', 
            Track_Ref: 'T2',
            GitHub_URL: 'https://github.com/decentradrive',
            BUIDL_Profile: 'https://buidl.com/decentradrive',
            Contact_Email: 'contact@decentradrive.io',
            Telegram: '@DeCentraDrive',
            Demo_Link: 'https://demo.decentradrive.io',
            Pitch_Deck: 'https://decentradrive.io/pitch.pdf',
        },
    ],
    criteria: [
        { Criterion_ID: 'C1', Criterion_Name: 'Innovation, Creativity & Uniqueness', Description: 'Novelty of the idea.' },
        { Criterion_ID: 'C2', Criterion_Name: 'Technical Execution', Description: 'Quality of the implementation.' },
        { Criterion_ID: 'C3', Criterion_Name: 'Business Viability', Description: 'Potential for market success.' },
        { Criterion_ID: 'C4', Criterion_Name: 'User Experience', Description: 'Design and usability.' },
    ],
    trackWeights: [
        // Track T1 Weights (Sum=100)
        { Weight_ID: 'W1', Track_Ref: 'T1', Criterion_Ref: 'C1', Weight: 30 },
        { Weight_ID: 'W2', Track_Ref: 'T1', Criterion_Ref: 'C2', Weight: 40 },
        { Weight_ID: 'W3', Track_Ref: 'T1', Criterion_Ref: 'C3', Weight: 20 },
        { Weight_ID: 'W4', Track_Ref: 'T1', Criterion_Ref: 'C4', Weight: 10 },
        // Track T2 Weights (Sum=100)
        { Weight_ID: 'W5', Track_Ref: 'T2', Criterion_Ref: 'C1', Weight: 25 },
        { Weight_ID: 'W6', Track_Ref: 'T2', Criterion_Ref: 'C2', Weight: 25 },
        { Weight_ID: 'W7', Track_Ref: 'T2', Criterion_Ref: 'C3', Weight: 25 },
        { Weight_ID: 'W8', Track_Ref: 'T2', Criterion_Ref: 'C4', Weight: 25 },
        // Track T3 Weights (Sum=100)
        { Weight_ID: 'W9', Track_Ref: 'T3', Criterion_Ref: 'C1', Weight: 40 },
        { Weight_ID: 'W10', Track_Ref: 'T3', Criterion_Ref: 'C2', Weight: 30 },
        { Weight_ID: 'W11', Track_Ref: 'T3', Criterion_Ref: 'C3', Weight: 10 },
        { Weight_ID: 'W12', Track_Ref: 'T3', Criterion_Ref: 'C4', Weight: 20 },
        // Track T4 Weights (Sum=100)
        { Weight_ID: 'W13', Track_Ref: 'T4', Criterion_Ref: 'C1', Weight: 20 },
        { Weight_ID: 'W14', Track_Ref: 'T4', Criterion_Ref: 'C2', Weight: 20 },
        { Weight_ID: 'W15', Track_Ref: 'T4', Criterion_Ref: 'C3', Weight: 30 },
        { Weight_ID: 'W16', Track_Ref: 'T4', Criterion_Ref: 'C4', Weight: 30 },
    ],
    juryAssignments: [
        { Assignment_ID: 'A1', Jury_Ref: 'J2', Track_Ref: 'T1' }, // Bob Judge assigned to Onchain Finance
        { Assignment_ID: 'A2', Jury_Ref: 'J3', Track_Ref: 'T2' }, // Charlie Judge assigned to AI-DePIN
        { Assignment_ID: 'A3', Jury_Ref: 'J2', Track_Ref: 'T2' }, // Bob Judge also assigned to AI-DePIN
        { Assignment_ID: 'A4', Jury_Ref: 'J4', Track_Ref: 'T3' }, // Diana Judge assigned to Gaming
        { Assignment_ID: 'A5', Jury_Ref: 'J2', Track_Ref: 'T3' }, // Bob Judge also assigned to Gaming
        { Assignment_ID: 'A6', Jury_Ref: 'J3', Track_Ref: 'T4' }, // Charlie Judge assigned to Sustainable
    ],
    scores: [],
    instructions: [
        {
            Header: 'HOW TO USE THE PLATFORM',
            Details: 'Welcome, Judge! Your role is to evaluate the projects assigned to you. Navigate to "My Evaluations" to see the list of projects. Click on a project to open the scoring form. For each criterion, provide a score from 0 to 5. The weighted score and total score will be calculated automatically. Your thoughtful evaluation is crucial for the success of this hackathon. Thank you for your contribution!'
        }
    ],
};