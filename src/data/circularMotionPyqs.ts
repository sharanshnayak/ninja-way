import { Question } from '../types';
import { CM_DIAGRAMS } from './circularMotionDiagrams';
import {
  AnswerLetter,
  RAW_CIRCULAR_MCQ_PYQS,
  RawCircularQuestion,
} from './circularMotionMcqPyqs';
import { RAW_CIRCULAR_NUM_PYQS } from './circularMotionNumPyqs';

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_CIRCULAR_PYQS: RawCircularQuestion[] = [
  ...RAW_CIRCULAR_MCQ_PYQS,
  ...RAW_CIRCULAR_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const CIRCULAR_MOTION_PYQS: Question[] = COMBINED_RAW_CIRCULAR_PYQS.map((item) => {
  const id = `phy_cm_${String(item.num).padStart(3, '0')}`;
  const diagram = CM_DIAGRAMS[item.num];

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Circular Motion Q1–Q79)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Circular Motion',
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
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Circular Motion Q1–Q79)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Circular Motion',
    question: item.question,
    options: item.options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer: item.isMultiCorrectNote || `${item.key}. ${item.options[correctIndex]}`,
    solution: item.solution,
    year: item.year,
    shift: item.shift,
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
