import React, { useContext, useMemo } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView } from '../../types';

const AdminScoreDashboard: React.FC = () => {
    const context = useContext(AppContext);
    if (!context) return null;
    const { appData, setView } = context;

    const judges = appData.users.filter(u => u.Role === 'Judge');

    const scoreData = useMemo(() => {
        return appData.projects.map(project => {
            const projectScores: { [judgeId: string]: number } = {};
            judges.forEach(judge => {
                const judgeScoresForProject = appData.scores.filter(
                    s => s.Project_Ref === project.Project_ID && s.Jury_Ref === judge.Jury_ID
                );
                const totalScore = judgeScoresForProject.reduce((sum, s) => sum + s.Weighted_Score, 0);
                projectScores[judge.Jury_ID] = totalScore;
            });

            const allScoresForProject = appData.scores.filter(s => s.Project_Ref === project.Project_ID);
            const totalWeightedSum = allScoresForProject.reduce((sum, s) => sum + s.Weighted_Score, 0);
            
            const judgesWhoScored = new Set(allScoresForProject.map(s => s.Jury_Ref));
            const numberOfJudgesWhoScored = judgesWhoScored.size;

            const averageScore = numberOfJudgesWhoScored > 0
                ? totalWeightedSum / numberOfJudgesWhoScored
                : 0;
            
            return {
                ...project,
                scores: projectScores,
                averageScore,
            };
        });
    }, [appData.projects, appData.scores, judges]);

    return (
        <div className="space-y-6">
            <button
                onClick={() => setView(AppView.ADMIN_HOME)}
                className="text-indigo-600 hover:text-indigo-800 flex items-center"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Back to Admin Home
            </button>

            <div className="bg-white shadow overflow-auto sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Scores Dashboard</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">Summary of all project scores from all judges.</p>
                </div>
                <div className="border-t border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider sticky left-0 bg-gray-50 z-10">Project Name</th>
                                {judges.map(judge => (
                                    <th key={judge.Jury_ID} scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">{judge.Jury_Name}</th>
                                ))}
                                <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Average Score</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {scoreData.map((projectData) => (
                                <tr key={projectData.Project_ID}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 sticky left-0 bg-white z-10">{projectData.Project_Name}</td>
                                    {judges.map(judge => (
                                        <td key={judge.Jury_ID} className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center">
                                            {projectData.scores[judge.Jury_ID] > 0 ? projectData.scores[judge.Jury_ID].toFixed(2) : '-'}
                                        </td>
                                    ))}
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 text-center font-bold">
                                        {projectData.averageScore.toFixed(2)}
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

export default AdminScoreDashboard;