import React, { useContext, useState, useMemo, useRef } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView, Track, JuryAssignment, User, Project, TrackWeight, Criterion } from '../../types';

const TrackDetailView: React.FC<{ track: Track }> = ({ track }) => {
    const context = useContext(AppContext);
    const fileInputRef = useRef<HTMLInputElement>(null);
    if (!context) return null;

    const { appData, setAppData, setView, setSelectedTrackId } = context;
    const [newJudgeId, setNewJudgeId] = useState('');
    const [newCriterionId, setNewCriterionId] = useState('');

    const trackProjects = useMemo(() => appData.projects.filter(p => p.Track_Ref === track.Track_ID), [appData.projects, track.Track_ID]);
    const trackWeights = useMemo(() => appData.trackWeights.filter(tw => tw.Track_Ref === track.Track_ID), [appData.trackWeights, track.Track_ID]);
    const assignedCriterionIds = useMemo(() => new Set(trackWeights.map(tw => tw.Criterion_Ref)), [trackWeights]);
    const availableCriteria = useMemo(() => appData.criteria.filter(c => !assignedCriterionIds.has(c.Criterion_ID)), [appData.criteria, assignedCriterionIds]);
    const juryAssignments = useMemo(() => appData.juryAssignments.filter(ja => ja.Track_Ref === track.Track_ID), [appData.juryAssignments, track.Track_ID]);
    const assignedJudgeIds = useMemo(() => new Set(juryAssignments.map(ja => ja.Jury_Ref)), [juryAssignments]);
    const unassignedJudges = useMemo(() => appData.users.filter(u => u.Role === 'Judge' && !assignedJudgeIds.has(u.Jury_ID)), [appData.users, assignedJudgeIds]);
    const totalWeight = useMemo(() => trackWeights.reduce((sum, c) => sum + c.Weight, 0), [trackWeights]);

    const handleAddJudge = () => {
        if (!newJudgeId) return;
        const newAssignment: JuryAssignment = { Assignment_ID: crypto.randomUUID(), Jury_Ref: newJudgeId, Track_Ref: track.Track_ID };
        setAppData(prev => ({ ...prev, juryAssignments: [...prev.juryAssignments, newAssignment] }));
        setNewJudgeId('');
    };
    
    const handleRemoveJudge = (assignmentId: string) => {
        setAppData(prev => ({ ...prev, juryAssignments: prev.juryAssignments.filter(a => a.Assignment_ID !== assignmentId) }));
    };

    const handleAddCriterion = () => {
        if (!newCriterionId) return;
        const newTrackWeight: TrackWeight = { Weight_ID: crypto.randomUUID(), Track_Ref: track.Track_ID, Criterion_Ref: newCriterionId, Weight: 0 };
        setAppData(prev => ({ ...prev, trackWeights: [...prev.trackWeights, newTrackWeight] }));
        setNewCriterionId('');
    }

    const handleRemoveCriterion = (criterionRef: string) => {
        setAppData(prev => ({
            ...prev,
            trackWeights: prev.trackWeights.filter(tw => !(tw.Track_Ref === track.Track_ID && tw.Criterion_Ref === criterionRef))
        }));
    };

    const handleWeightChange = (criterionRef: string, newWeight: number) => {
        setAppData(prev => ({
            ...prev,
            trackWeights: prev.trackWeights.map(tw => 
                (tw.Track_Ref === track.Track_ID && tw.Criterion_Ref === criterionRef) ? { ...tw, Weight: newWeight } : tw
            )
        }));
    };
    
    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        const Papa = (window as any).Papa;
        if (file && Papa) {
            Papa.parse(file, {
                header: true, 
                skipEmptyLines: true,
                complete: (results: any) => {
                    if (results.errors.length) {
                        console.error("CSV Parsing Errors:", results.errors);
                        alert(`There were errors parsing the CSV file. Please check the console for details. Error example: ${results.errors[0].message}`);
                        return;
                    }

                    const projectsData = results.data.filter((row: any) => row['Project Name'] && row['Project Name'].trim() !== '');

                    if (projectsData.length === 0) {
                        alert("No valid projects found in the CSV file. Please ensure the file is not empty and has a 'Project Name' column with data.");
                        return;
                    }

                    const newProjects: Project[] = projectsData.map((row: any) => ({
                        Project_ID: crypto.randomUUID(),
                        Project_Name: row['Project Name'] || 'Untitled Project',
                        Team_Name: row['Team Name'] || 'Unknown Team',
                        Track_Ref: track.Track_ID, // Automatically assign to current track
                        GitHub_URL: row['GitHub URL'], 
                        BUIDL_Profile: row['BUIDL profile'],
                        Contact_Email: row['Contact email'], 
                        Telegram: row['Telegram'],
                        Demo_Link: row['demo link'], 
                        Pitch_Deck: row['Pitch deck'],
                        Support_Document: row['Support document'],
                    }));
                    setAppData(prev => ({ ...prev, projects: [...prev.projects, ...newProjects] }));
                    alert(`${newProjects.length} projects imported successfully into track "${track.Track_Name}"!`);
                },
                error: (error: any) => {
                    console.error("CSV Parsing Error:", error);
                    alert(`A critical error occurred while parsing the file: ${error.message}`);
                }
            });
        }
    };

    return (
        <div className="space-y-8">
            <button onClick={() => { setView(AppView.TRACK_MANAGEMENT); setSelectedTrackId(null); }} className="text-indigo-600 hover:text-indigo-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Back to Track List
            </button>
            
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-lg leading-6 font-medium text-gray-900">{track.Track_Name}</h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">Manage criteria, judges, and projects for this track.</p>
                    </div>
                    <button onClick={() => fileInputRef.current?.click()} className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">Import Projects for this Track (CSV)</button>
                    <input type="file" accept=".csv" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
                </div>
                
                <div className="border-t border-gray-200 p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="space-y-6">
                        <div>
                            <h4 className="text-md font-medium text-gray-800">Evaluation Criteria & Weights</h4>
                            {totalWeight !== 100 && (
                                <div className="mt-2 p-3 bg-yellow-50 text-yellow-800 border-l-4 border-yellow-400"><p className="font-bold">Warning: Total weight is {totalWeight}%. It should be 100%.</p></div>
                            )}
                            <ul className="mt-2 space-y-3">
                                {trackWeights.map(({ Criterion_Ref, Weight }) => {
                                    const criterion = appData.criteria.find(c => c.Criterion_ID === Criterion_Ref);
                                    return (
                                        <li key={Criterion_Ref} className="flex justify-between items-center gap-2">
                                            <span className="text-sm text-gray-700 flex-grow">{criterion?.Criterion_Name}</span>
                                            <input type="number" value={Weight} onChange={(e) => handleWeightChange(Criterion_Ref, parseInt(e.target.value, 10) || 0)} className="w-20 text-right p-1 border border-gray-300 rounded-md"/>
                                            <span className="text-gray-500">%</span>
                                            <button onClick={() => handleRemoveCriterion(Criterion_Ref)} className="text-red-500 hover:text-red-700 text-xs font-bold">REMOVE</button>
                                        </li>
                                    );
                                })}
                            </ul>
                            <div className="mt-4 flex space-x-2">
                                <select value={newCriterionId} onChange={(e) => setNewCriterionId(e.target.value)} className="flex-grow block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                                    <option value="">Select a criterion to add</option>
                                    {availableCriteria.map(c => <option key={c.Criterion_ID} value={c.Criterion_ID}>{c.Criterion_Name}</option>)}
                                </select>
                                <button onClick={handleAddCriterion} disabled={!newCriterionId} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-300">Add</button>
                            </div>
                        </div>
                        <div>
                            <h4 className="text-md font-medium text-gray-800">Assigned Judges</h4>
                            <ul className="mt-2 space-y-2 max-h-48 overflow-y-auto border rounded-md p-2">
                                {juryAssignments.map(a => <li key={a.Assignment_ID} className="flex justify-between items-center p-2 bg-gray-50 rounded"><span className="text-sm text-gray-700">{appData.users.find(u => u.Jury_ID === a.Jury_Ref)?.Jury_Name}</span><button onClick={() => handleRemoveJudge(a.Assignment_ID)} className="text-red-500 hover:text-red-700 text-xs font-bold">REMOVE</button></li>)}
                                {juryAssignments.length === 0 && <p className="text-sm text-gray-400 text-center py-2">No judges assigned.</p>}
                            </ul>
                            <div className="mt-4 flex space-x-2">
                                <select value={newJudgeId} onChange={(e) => setNewJudgeId(e.target.value)} className="flex-grow block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
                                    <option value="">Select a judge to add</option>
                                    {unassignedJudges.map(j => <option key={j.Jury_ID} value={j.Jury_ID}>{j.Jury_Name}</option>)}
                                </select>
                                <button onClick={handleAddJudge} disabled={!newJudgeId} className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-300">Add</button>
                            </div>
                        </div>
                    </div>
                     <div className="space-y-6">
                        <h4 className="text-md font-medium text-gray-800">Projects in this Track ({trackProjects.length})</h4>
                         <ul className="mt-2 space-y-2 max-h-96 overflow-y-auto border rounded-md p-2">
                             {trackProjects.map(p => <li key={p.Project_ID} className="p-2 bg-gray-50 rounded text-sm text-gray-800">{p.Project_Name}</li>)}
                             {trackProjects.length === 0 && <p className="text-sm text-gray-400 text-center py-2">No projects assigned yet.</p>}
                         </ul>
                     </div>
                </div>
            </div>
        </div>
    );
};

const TrackListView: React.FC = () => {
    const context = useContext(AppContext);
    const [newTrackName, setNewTrackName] = useState('');
    if (!context) return null;

    const { appData, setAppData, setView, setSelectedTrackId } = context;

    const handleAddTrack = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTrackName) return;
        const newTrack: Track = { Track_ID: crypto.randomUUID(), Track_Name: newTrackName };
        setAppData(prev => ({ ...prev, tracks: [...prev.tracks, newTrack] }));
        setNewTrackName('');
    };

    return (
        <div className="space-y-6">
            <button onClick={() => setView(AppView.ADMIN_HOME)} className="text-indigo-600 hover:text-indigo-800 flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Back to Admin Home
            </button>
            
            <div className="bg-white shadow rounded-lg p-6">
                 <h3 className="text-lg font-medium text-gray-900 mb-4">Create New Track</h3>
                 <form onSubmit={handleAddTrack} className="flex space-x-2">
                     <input type="text" placeholder="New Track Name" value={newTrackName} onChange={e => setNewTrackName(e.target.value)} className="flex-grow block w-full border-gray-300 rounded-md shadow-sm"/>
                     <button type="submit" className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700">Create Track</button>
                 </form>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {appData.tracks.map(track => (
                    <div key={track.Track_ID} className="bg-white p-6 rounded-lg shadow-md flex flex-col">
                        <div className="flex-grow">
                            <h3 className="text-xl font-semibold text-gray-800">{track.Track_Name}</h3>
                            <div className="mt-2 flex justify-between text-sm text-gray-600">
                                <span>{appData.projects.filter(p => p.Track_Ref === track.Track_ID).length} Projects</span>
                                <span>{appData.juryAssignments.filter(j => j.Track_Ref === track.Track_ID).length} Judges</span>
                            </div>
                        </div>
                        <button onClick={() => { setSelectedTrackId(track.Track_ID); setView(AppView.TRACK_DETAIL); }} className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-800 text-right">View Details &rarr;</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const TrackManagement: React.FC = () => {
    const context = useContext(AppContext);
    if (!context) return null;
    const { view, selectedTrackId, appData } = context;
    const selectedTrack = useMemo(() => appData.tracks.find(t => t.Track_ID === selectedTrackId), [appData.tracks, selectedTrackId]);

    if (view === AppView.TRACK_DETAIL && selectedTrack) {
        return <TrackDetailView track={selectedTrack} />;
    }
    return <TrackListView />;
};

export default TrackManagement;