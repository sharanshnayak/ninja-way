import { Question } from '../types';
import { COM_DIAGRAMS } from './centerOfMassDiagrams';
import {
  AnswerLetter,
  RAW_COM_MCQ_PYQS,
  RawComQuestion,
} from './centerOfMassMcqPyqs';
import { RAW_COM_NUM_PYQS } from './centerOfMassNumPyqs';

const LETTER_TO_INDEX: Record<AnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_COM_PYQS: RawComQuestion[] = [
  ...RAW_COM_MCQ_PYQS,
  ...RAW_COM_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const CENTER_OF_MASS_PYQS: Question[] = COMBINED_RAW_COM_PYQS.map((item) => {
  const id = `phy_com_${String(item.num).padStart(3, '0')}`;
  const diagram = COM_DIAGRAMS[item.num];

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Center of Mass and Collision Q1–Q142)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Center of Mass and Collision',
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

  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Center of Mass and Collision Q1–Q142)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Center of Mass and Collision',
    question: item.question,
    options: item.options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer:
      item.isMultiCorrectNote ||
      (correctIndex !== null ? `${item.key}. ${item.options[correctIndex]}` : 'Bonus / Dropped'),
    solution: item.solution,
    year: item.year,
    shift: item.shift,
    ...(item.isUngraded ? { isUngraded: true } : {}),
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
