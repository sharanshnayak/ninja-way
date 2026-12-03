import { Question } from '../types';
import { GRAVITATION_DIAGRAMS } from './gravitationDiagrams';
import {
  AnswerLetter,
  RAW_GRAV_MCQ_PYQS,
  RawGravitationQuestion,
} from './gravitationMcqPyqs';
import { RAW_GRAV_NUM_PYQS } from './gravitationNumPyqs';

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_GRAV_PYQS: RawGravitationQuestion[] = [
  ...RAW_GRAV_MCQ_PYQS,
  ...RAW_GRAV_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const GRAVITATION_PYQS: Question[] = COMBINED_RAW_GRAV_PYQS.map((item) => {
  const id = `phy_grav_${String(item.num).padStart(3, '0')}`;
  const diagram = GRAVITATION_DIAGRAMS[item.num];

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Gravitation Q1–Q218)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Gravitation',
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

  const options = item.options ?? ['', '', '', ''];
  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key as AnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Gravitation Q1–Q218)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Gravitation',
    question: item.question,
    options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer:
      item.isMultiCorrectNote ||
      (correctIndex !== null ? `${item.key}. ${options[correctIndex]}` : 'Bonus / Dropped'),
    solution: item.solution,
    year: item.year,
    shift: item.shift,
    ...(item.isUngraded ? { isUngraded: true } : {}),
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
