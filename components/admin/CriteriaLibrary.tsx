import React, { useContext, useState } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView, Criterion } from '../../types';

const CriteriaLibrary: React.FC = () => {
    const context = useContext(AppContext);
    const [newCriterionName, setNewCriterionName] = useState('');
    const [newCriterionDesc, setNewCriterionDesc] = useState('');

    if (!context) return null;
    const { appData, setAppData, setView } = context;

    const handleAddCriterion = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCriterionName) {
            alert('Please provide a name for the criterion.');
            return;
        }

        const newCriterion: Criterion = {
            Criterion_ID: crypto.randomUUID(),
            Criterion_Name: newCriterionName,
            Description: newCriterionDesc,
        };
        
        setAppData(prev => ({
            ...prev,
            criteria: [...prev.criteria, newCriterion]
        }));

        setNewCriterionName('');
        setNewCriterionDesc('');
    };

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
            
            <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Add New Criterion</h3>
                <form onSubmit={handleAddCriterion} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Criterion Name (e.g., 'Innovation')"
                        value={newCriterionName}
                        onChange={e => setNewCriterionName(e.target.value)}
                        className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                     <textarea
                        placeholder="Description (optional)"
                        value={newCriterionDesc}
                        onChange={e => setNewCriterionDesc(e.target.value)}
                        rows={2}
                        className="block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                    />
                    <button
                        type="submit"
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Add Criterion
                    </button>
                </form>
            </div>


            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Criteria Library</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">Master list of all possible evaluation criteria.</p>
                </div>
                <div className="border-t border-gray-200">
                    <ul role="list" className="divide-y divide-gray-200">
                        {appData.criteria.map((criterion) => (
                            <li key={criterion.Criterion_ID} className="px-4 py-4 sm:px-6">
                                <p className="text-sm font-medium text-indigo-600 truncate">{criterion.Criterion_Name}</p>
                                <p className="mt-1 text-sm text-gray-500">{criterion.Description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default CriteriaLibrary;