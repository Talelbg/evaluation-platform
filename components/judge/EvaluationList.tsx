import React, { useContext, useMemo } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView, Project } from '../../types';

const EvaluationList: React.FC = () => {
    const context = useContext(AppContext);
    if (!context) return null;

    const { appData, currentUser, setView, setSelectedProjectId } = context;

    const assignedProjects = useMemo(() => {
        if (!currentUser) return [];
        const assignedTrackIds = appData.juryAssignments
            .filter(a => a.Jury_Ref === currentUser.Jury_ID)
            .map(a => a.Track_Ref);

        return appData.projects.filter(p => assignedTrackIds.includes(p.Track_Ref));
    }, [appData.juryAssignments, appData.projects, currentUser]);

    const groupedProjects = useMemo(() => {
        return assignedProjects.reduce((acc, project) => {
            const track = appData.tracks.find(t => t.Track_ID === project.Track_Ref);
            if (track) {
                if (!acc[track.Track_Name]) {
                    acc[track.Track_Name] = [];
                }
                acc[track.Track_Name].push(project);
            }
            return acc;
        }, {} as Record<string, Project[]>);
    }, [assignedProjects, appData.tracks]);

    const getJudgeTotalScore = (projectId: string): number => {
        if (!currentUser) return 0;
        const projectScores = appData.scores.filter(
            s => s.Project_Ref === projectId && s.Jury_Ref === currentUser.Jury_ID
        );
        return projectScores.reduce((sum, score) => sum + score.Weighted_Score, 0);
    };

    return (
        <div className="space-y-8">
            <button
                onClick={() => setView(AppView.JUDGE_INSTRUCTIONS)}
                className="text-indigo-600 hover:text-indigo-800 flex items-center"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Back to Instructions
            </button>
            {Object.keys(groupedProjects).map(trackName => (
                <div key={trackName}>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-4">{trackName}</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {groupedProjects[trackName].map(project => (
                             <div key={project.Project_ID} className="bg-white rounded-lg shadow-md p-6 flex flex-col">
                                <div className="flex-grow">
                                    <span className="inline-block bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{trackName}</span>
                                    <h3 className="mt-2 text-xl font-semibold text-gray-900">{project.Project_Name}</h3>
                                    <p className="mt-1 text-sm text-gray-600">Team: {project.Team_Name}</p>
                                </div>
                                <div className="mt-4 flex justify-between items-center">
                                    <div className="text-lg font-bold text-gray-800">
                                        Score: <span className="text-indigo-600">{getJudgeTotalScore(project.Project_ID).toFixed(2)}</span>
                                        <span className="text-sm font-normal text-gray-500">/ 100</span>
                                    </div>
                                    <button
                                        onClick={() => {
                                            setSelectedProjectId(project.Project_ID);
                                            setView(AppView.JUDGE_SCORE_FORM);
                                        }}
                                        className="text-sm font-medium text-indigo-600 hover:text-indigo-800"
                                    >
                                        Evaluate &rarr;
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            {assignedProjects.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-gray-500">You have not been assigned to any projects yet.</p>
                </div>
            )}
        </div>
    );
};

export default EvaluationList;