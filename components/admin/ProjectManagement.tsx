import React, { useContext, useRef, useState } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView, Project } from '../../types';
import JuryPoolModal from './JuryPoolModal';

const ProjectManagement: React.FC = () => {
    const context = useContext(AppContext);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [modalProject, setModalProject] = useState<Project | null>(null);

    if (!context) return null;

    const { appData, setAppData, setView } = context;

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
                        Track_Ref: row.Track_Ref || '',
                        GitHub_URL: row['GitHub URL'],
                        BUIDL_Profile: row['BUIDL profile'],
                        Contact_Email: row['Contact email'],
                        Telegram: row['Telegram'],
                        Demo_Link: row['demo link'],
                        Pitch_Deck: row['Pitch deck'],
                        Support_Document: row['Support document'],
                    }));
                    setAppData(prevData => ({
                        ...prevData,
                        projects: [...prevData.projects, ...newProjects],
                    }));
                    alert(`${newProjects.length} projects imported successfully!`);
                },
                error: (error: any) => {
                    console.error("CSV Parsing Error:", error);
                    alert(`A critical error occurred while parsing the file: ${error.message}`);
                }
            });
        } else if (file) {
            alert("CSV parsing library is not ready. Please wait a moment and try again.");
        }
    };

    const triggerFileUpload = () => {
        fileInputRef.current?.click();
    };

    const handleCloseModal = () => {
        setModalProject(null);
    };

    return (
        <>
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <button
                        onClick={() => setView(AppView.ADMIN_HOME)}
                        className="text-indigo-600 hover:text-indigo-800 flex items-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Back to Admin Home
                    </button>
                    <input
                        type="file"
                        accept=".csv"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        className="hidden"
                    />
                    <button
                        onClick={triggerFileUpload}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Import Projects (CSV)
                    </button>
                </div>

                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                    <div className="px-4 py-5 sm:px-6">
                        <h3 className="text-lg leading-6 font-medium text-gray-900">Projects List</h3>
                        <p className="mt-1 max-w-2xl text-sm text-gray-500">All hackathon projects. Assign tracks and manage jury pools here.</p>
                    </div>
                    <div className="border-t border-gray-200 overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Project Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Team Name</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Track</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {appData.projects.map((project) => (
                                    <tr key={project.Project_ID}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{project.Project_Name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{project.Team_Name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {appData.tracks.find(t => t.Track_ID === project.Track_Ref)?.Track_Name || 'Not Assigned'}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button
                                                onClick={() => setModalProject(project)}
                                                disabled={!project.Track_Ref}
                                                className="text-indigo-600 hover:text-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed"
                                                title={!project.Track_Ref ? "Assign a track to manage jury" : "Manage Jury Pool"}
                                            >
                                                Manage Jury
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            {modalProject && (
                <JuryPoolModal
                    project={modalProject}
                    onClose={handleCloseModal}
                    appData={appData}
                    setAppData={setAppData}
                />
            )}
        </>
    );
};

export default ProjectManagement;