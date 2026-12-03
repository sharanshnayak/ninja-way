import { Question } from '../types';
import { LOM_DIAGRAMS } from './lawsOfMotionDiagrams';
import {
  AnswerLetter,
  RAW_LOM_MCQ_PYQS,
  RawLawsOfMotionQuestion,
} from './lawsOfMotionMcqPyqs';
import { RAW_LOM_NUM_PYQS } from './lawsOfMotionNumPyqs';

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_LOM_PYQS: RawLawsOfMotionQuestion[] = [
  ...RAW_LOM_MCQ_PYQS,
  ...RAW_LOM_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const LAWS_OF_MOTION_PYQS: Question[] = COMBINED_RAW_LOM_PYQS.map((item) => {
  const id = `phy_lom_${String(item.num).padStart(3, '0')}`;
  const diagram = LOM_DIAGRAMS[item.num];

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Laws of Motion Q1–Q165)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Laws of Motion',
      question: item.question,
      options: ['', '', '', ''],
      correctAnswer: null,
      questionType: 'numerical',
      numericalAnswer: item.key,
      answer: item.key,
      solution: item.solution,
      year: item.year,
      shift: item.shift,
      ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
    };
  }

  const correctIndex = LETTER_TO_INDEX[item.key as AnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Laws of Motion Q1–Q165)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Laws of Motion',
    question: item.question,
    options: item.options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer: `${item.key}. ${item.options[correctIndex]}`,
    solution: item.solution,
    year: item.year,
    shift: item.shift,
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
