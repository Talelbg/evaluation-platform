import React, { useState } from 'react';
import { AppData, Project } from '../../types';

interface JuryPoolModalProps {
    project: Project;
    onClose: () => void;
    appData: AppData;
    setAppData: React.Dispatch<React.SetStateAction<AppData>>;
}

const JuryPoolModal: React.FC<JuryPoolModalProps> = ({ project, onClose, appData, setAppData }) => {
    const track = appData.tracks.find(t => t.Track_ID === project.Track_Ref);
    const [selectedJudgeId, setSelectedJudgeId] = useState('');

    if (!track) return null;

    const assignedJuryAssignments = appData.juryAssignments.filter(a => a.Track_Ref === track.Track_ID);
    const assignedJuryIds = new Set(assignedJuryAssignments.map(a => a.Jury_Ref));
    
    const unassignedJudges = appData.users.filter(u => u.Role === 'Judge' && !assignedJuryIds.has(u.Jury_ID));

    const handleAddJudge = () => {
        if (!selectedJudgeId) return;

        const newAssignment = {
            Assignment_ID: crypto.randomUUID(),
            Jury_Ref: selectedJudgeId,
            Track_Ref: track.Track_ID,
        };
        setAppData(prev => ({
            ...prev,
            juryAssignments: [...prev.juryAssignments, newAssignment],
        }));
        setSelectedJudgeId('');
    };

    const handleRemoveJudge = (assignmentId: string) => {
        setAppData(prev => ({
            ...prev,
            juryAssignments: prev.juryAssignments.filter(a => a.Assignment_ID !== assignmentId),
        }));
    };

    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-20 flex items-center justify-center">
            <div className="relative mx-auto p-8 border w-full max-w-lg shadow-lg rounded-md bg-white">
                <div className="text-center">
                    <h3 className="text-xl leading-6 font-medium text-gray-900">Manage Jury for {track.Track_Name}</h3>
                    <p className="text-sm text-gray-500 mt-1">Project: {project.Project_Name}</p>
                </div>
                <div className="mt-6">
                    <h4 className="font-medium text-gray-800">Assigned Judges</h4>
                    <ul className="mt-2 space-y-2 max-h-48 overflow-y-auto border rounded-md p-2">
                        {assignedJuryAssignments.map(assignment => {
                            const judge = appData.users.find(u => u.Jury_ID === assignment.Jury_Ref);
                            return (
                                <li key={assignment.Assignment_ID} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                                    <span className="text-sm text-gray-700">{judge?.Jury_Name}</span>
                                    <button onClick={() => handleRemoveJudge(assignment.Assignment_ID)} className="text-red-500 hover:text-red-700 text-xs font-bold">
                                        REMOVE
                                    </button>
                                </li>
                            );
                        })}
                         {assignedJuryAssignments.length === 0 && <p className="text-sm text-gray-400 text-center py-2">No judges assigned to this track.</p>}
                    </ul>
                </div>
                <div className="mt-6">
                     <h4 className="font-medium text-gray-800">Add Judge</h4>
                     <div className="mt-2 flex space-x-2">
                        <select 
                            value={selectedJudgeId}
                            onChange={(e) => setSelectedJudgeId(e.target.value)}
                            className="flex-grow block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                        >
                            <option value="">Select a judge to add</option>
                            {unassignedJudges.map(judge => (
                                <option key={judge.Jury_ID} value={judge.Jury_ID}>{judge.Jury_Name}</option>
                            ))}
                        </select>
                        <button 
                            onClick={handleAddJudge}
                            disabled={!selectedJudgeId}
                            className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 disabled:bg-indigo-300"
                        >
                            Add
                        </button>
                     </div>
                </div>
                <div className="mt-8 text-right">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JuryPoolModal;