import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { LabSectionMode } from '../types/lab';
import { PhysicsLabWorkspace } from './lab/PhysicsLabWorkspace';
import { ChemistryLabWorkspace } from './lab/ChemistryLabWorkspace';
import { QuestionToLabView } from './lab/QuestionToLabView';
import { CustomLabBuilder } from './lab/CustomLabBuilder';
import { Atom, FlaskConical, Sparkles, Wand2 } from 'lucide-react';

interface LabPageProps {
  onEarnXP?: (amount: number, reason: string) => void;
  initialQuestion?: Question | null;
}

export const LabPage: React.FC<LabPageProps> = ({ onEarnXP, initialQuestion }) => {
  const [section, setSection] = useState<LabSectionMode>(
    initialQuestion ? 'question-lab' : 'physics'
  );

  useEffect(() => {
    if (initialQuestion) {
      setSection('question-lab');
    }
  }, [initialQuestion]);

  return (
    <div className="space-y-5 pb-20 md:pb-10 max-w-[1440px] mx-auto px-3 sm:px-5 pt-4 md:pt-5 font-sans">
      {/* Unified Virtual Science Lab Header & Mode Switcher */}
      <div
        data-tour="lab-header"
        className="p-4 sm:p-5 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-col xl:flex-row xl:items-center justify-between gap-4"
      >
        <div className="space-y-1">
          <div className="text-[11px] font-semibold uppercase tracking-widest text-orange-400">
            JEE Main &amp; Advanced Interactive Simulation Studio
          </div>
          <h1 className="text-xl sm:text-2xl font-black font-ninja text-white tracking-wide">
            NINJA WAY · VIRTUAL SCIENCE LAB
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl">
            Manipulate live physics mechanics/waves/fluids/EM/optics experiments, mix stoichiometry reactions on the chemistry workbench, explore all 118 elements &amp; 3D VSEPR molecules, or convert any JEE question into a simulation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#08090D] border border-slate-800 rounded-xl shrink-0 self-start xl:self-auto">
          <button
            type="button"
            onClick={() => setSection('physics')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-colors ${
              section === 'physics'
                ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Atom className="w-4 h-4" />
            <span>Physics Lab</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('chemistry')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-colors ${
              section === 'chemistry'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <FlaskConical className="w-4 h-4" />
            <span>Chemistry Lab</span>
          </button>

          <button
            type="button"
            data-tour="lab-question-to-lab"
            onClick={() => setSection('question-lab')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-colors ${
              section === 'question-lab'
                ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Question-to-Lab</span>
          </button>

          <button
            type="button"
            onClick={() => setSection('custom-lab')}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold flex items-center gap-2 whitespace-nowrap transition-colors ${
              section === 'custom-lab'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wand2 className="w-4 h-4" />
            <span>Custom Lab</span>
          </button>
        </div>
      </div>

      {section === 'physics' && <PhysicsLabWorkspace onEarnXP={onEarnXP} />}
      {section === 'chemistry' && <ChemistryLabWorkspace onEarnXP={onEarnXP} />}
      {section === 'question-lab' && (
        <QuestionToLabView incomingQuestion={initialQuestion} onEarnXP={onEarnXP} />
      )}
      {section === 'custom-lab' && <CustomLabBuilder />}
    </div>
  );
};
