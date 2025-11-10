import React, { useContext, useEffect, useMemo } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView, Score } from '../../types';

const ScoreForm: React.FC = () => {
    const context = useContext(AppContext);
    if (!context) return null;

    const { appData, setAppData, currentUser, selectedProjectId, setView, setSelectedProjectId } = context;

    const project = useMemo(() => appData.projects.find(p => p.Project_ID === selectedProjectId), [appData.projects, selectedProjectId]);
    const track = useMemo(() => appData.tracks.find(t => t.Track_ID === project?.Track_Ref), [appData.tracks, project]);
    const trackCriteria = useMemo(() => {
        return appData.trackWeights
            .filter(tw => tw.Track_Ref === project?.Track_Ref)
            .map(tw => ({
                ...tw,
                criterion: appData.criteria.find(c => c.Criterion_ID === tw.Criterion_Ref)
            }));
    }, [appData.trackWeights, appData.criteria, project]);
    
    // Auto-create score entries if they don't exist
    useEffect(() => {
        if (!project || !currentUser) return;
        
        const existingScores = appData.scores.filter(s => s.Project_Ref === project.Project_ID && s.Jury_Ref === currentUser.Jury_ID);
        
        if (existingScores.length === 0 && trackCriteria.length > 0) {
            const newScores: Score[] = trackCriteria.map((tc) => {
                const weight = tc.Weight || 0;
                const rawScore = 0;
                const weightedScore = (rawScore / 5) * weight;
                return {
                    Score_ID: crypto.randomUUID(),
                    Jury_Ref: currentUser.Jury_ID,
                    Project_Ref: project.Project_ID,
                    Criterion_Ref: tc.Criterion_Ref,
                    Raw_Score: rawScore,
                    Weighted_Score: weightedScore,
                    Remarks: '',
                };
            });
            setAppData(prev => ({...prev, scores: [...prev.scores, ...newScores]}));
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [project, currentUser, trackCriteria]);
    
    const myScores = useMemo(() => appData.scores.filter(s => s.Project_Ref === project?.Project_ID && s.Jury_Ref === currentUser?.Jury_ID), [appData.scores, project, currentUser]);
    const totalScore = useMemo(() => myScores.reduce((sum, score) => sum + score.Weighted_Score, 0), [myScores]);

    const handleScoreChange = (criterionId: string, newRawScore: number) => {
        const weight = trackCriteria.find(tc => tc.Criterion_Ref === criterionId)?.Weight || 0;
        const newWeightedScore = (newRawScore / 5) * weight;
        
        setAppData(prev => ({
            ...prev,
            scores: prev.scores.map(score => 
                score.Project_Ref === project?.Project_ID && 
                score.Jury_Ref === currentUser?.Jury_ID && 
                score.Criterion_Ref === criterionId
                ? { ...score, Raw_Score: newRawScore, Weighted_Score: newWeightedScore }
                : score
            )
        }));
    };

    if (!project || !track) return <div>Loading...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <button
                onClick={() => {
                    setView(AppView.JUDGE_EVALUATION_LIST);
                    setSelectedProjectId(null);
                }}
                className="text-indigo-600 hover:text-indigo-800 flex items-center"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Back to My Evaluations
            </button>
            <div className="bg-white shadow rounded-lg">
                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-900">{project.Project_Name}</h2>
                    <p className="mt-1 text-sm text-gray-500">Team: {project.Team_Name} | Track: {track.Track_Name}</p>
                    <div className="mt-4 flex flex-wrap gap-4 text-sm">
                        {project.GitHub_URL && <a href={project.GitHub_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 hover:text-indigo-800">GitHub Repo &rarr;</a>}
                        {project.Demo_Link && <a href={project.Demo_Link} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 hover:text-indigo-800">Live Demo &rarr;</a>}
                        {project.Pitch_Deck && <a href={project.Pitch_Deck} target="_blank" rel="noopener noreferrer" className="font-medium text-indigo-600 hover:text-indigo-800">Pitch Deck &rarr;</a>}
                    </div>
                </div>
                <div className="p-6 space-y-6">
                    {trackCriteria.map(({ criterion, Weight, Criterion_Ref }) => {
                        const score = myScores.find(s => s.Criterion_Ref === Criterion_Ref);
                        return (
                            <div key={Criterion_Ref} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
                                <div className="md:col-span-2">
                                    <h4 className="font-medium text-gray-800">{criterion?.Criterion_Name}</h4>
                                    <p className="text-sm text-gray-500">Weight: {Weight}%</p>
                                </div>
                                <div className="flex items-center space-x-4">
                                     <select
                                        value={score?.Raw_Score ?? 0}
                                        onChange={(e) => handleScoreChange(Criterion_Ref, parseInt(e.target.value, 10))}
                                        className="block w-24 pl-3 pr-8 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                                    >
                                        {[0, 1, 2, 3, 4, 5].map(val => <option key={val} value={val}>{val}</option>)}
                                    </select>
                                    <div className="text-right w-20">
                                        <p className="text-lg font-semibold text-indigo-600">{(score?.Weighted_Score ?? 0).toFixed(2)}</p>
                                        <p className="text-xs text-gray-500">Weighted</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
                 <div className="p-6 bg-gray-50 rounded-b-lg sticky bottom-0">
                    <div className="flex justify-end items-center">
                        <span className="text-lg font-medium text-gray-600">My Total Score:</span>
                        <span className="ml-4 text-4xl font-bold text-indigo-600">{totalScore.toFixed(2)}</span>
                        <span className="ml-2 text-xl font-medium text-gray-500">/ 100</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScoreForm;