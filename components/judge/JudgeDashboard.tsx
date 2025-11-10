
import React, { useContext } from 'react';
import { AppContext } from '../../hooks/AppContext';
import { AppView } from '../../types';
import Header from '../common/Header';
import JudgeInstructions from './JudgeInstructions';
import EvaluationList from './EvaluationList';
import ScoreForm from './ScoreForm';

const JudgeDashboard: React.FC = () => {
    const context = useContext(AppContext);

    const renderView = () => {
        switch (context?.view) {
            case AppView.JUDGE_INSTRUCTIONS:
                return <JudgeInstructions />;
            case AppView.JUDGE_EVALUATION_LIST:
                return <EvaluationList />;
            case AppView.JUDGE_SCORE_FORM:
                return <ScoreForm />;
            default:
                return <JudgeInstructions />;
        }
    };

    const getTitle = () => {
        switch (context?.view) {
            case AppView.JUDGE_INSTRUCTIONS: return "Instructions";
            case AppView.JUDGE_EVALUATION_LIST: return "My Evaluations";
            case AppView.JUDGE_SCORE_FORM: return "Score Project";
            default: return "Judge Dashboard";
        }
    };

    return (
        <div className="flex h-screen bg-gray-50">
            <main className="flex-1 flex flex-col">
                <Header title={getTitle()} />
                <div className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
                    {renderView()}
                </div>
            </main>
        </div>
    );
};

export default JudgeDashboard;
