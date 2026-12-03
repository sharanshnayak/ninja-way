import { Question } from '../types';
import {
  AnswerLetter,
  RAW_ROTATIONAL_MCQ_PYQS,
  RawRotationalQuestion,
} from './rotationalMotionMcqPyqs';
import { RAW_ROTATIONAL_NUM_PYQS } from './rotationalMotionNumPyqs';

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_ROTATIONAL_PYQS: RawRotationalQuestion[] = [
  ...RAW_ROTATIONAL_MCQ_PYQS,
  ...RAW_ROTATIONAL_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const ROTATIONAL_MOTION_PYQS: Question[] = COMBINED_RAW_ROTATIONAL_PYQS.map((item) => {
  const id = `phy_rot_${String(item.num).padStart(3, '0')}`;
  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Rotational Motion Q1–Q286)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Rotational Motion',
      question: item.question,
      options: ['', '', '', ''],
      correctAnswer: null,
      questionType: 'numerical',
      numericalAnswer: item.key,
      answer: item.key,
      solution: item.solution,
      year: item.year,
      shift: item.shift,
    };
  }
  const correctIndex = LETTER_TO_INDEX[item.key];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Rotational Motion Q1–Q286)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Rotational Motion',
    question: item.question,
    options: item.options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer: item.isMultiCorrectNote || `${item.key}. ${item.options[correctIndex]}`,
    solution: item.solution,
    year: item.year,
    shift: item.shift,
  };
});
