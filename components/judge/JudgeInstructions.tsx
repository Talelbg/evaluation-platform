
import React, { useContext } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView } from '../../types';

const JudgeInstructions: React.FC = () => {
    const context = useContext(AppContext);
    if (!context) return null;

    const { appData, setView } = context;
    const instruction = appData.instructions[0];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="bg-white shadow rounded-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900">{instruction.Header}</h2>
                <p className="mt-4 text-gray-600 leading-relaxed">{instruction.Details}</p>
                <div className="mt-8">
                    <button
                        onClick={() => setView(AppView.JUDGE_EVALUATION_LIST)}
                        className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Go to My Evaluations
                    </button>
                </div>
            </div>
        </div>
    );
};

export default JudgeInstructions;
