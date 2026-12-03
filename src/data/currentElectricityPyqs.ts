import { Question } from '../types';
import { CURRENT_ELECTRICITY_DIAGRAMS } from './currentElectricityDiagrams';
import { RAW_CURRENT_MCQ_PYQS_PART1 } from './currentElectricityMcqPyqsPart1';
import { RAW_CURRENT_MCQ_PYQS_PART2 } from './currentElectricityMcqPyqsPart2';
import { RAW_CURRENT_MCQ_PYQS_PART3 } from './currentElectricityMcqPyqsPart3';
import {
  CurrentAnswerLetter,
  RAW_CURRENT_NUM_PYQS,
  RawCurrentQuestion,
} from './currentElectricityNumPyqs';

const LETTER_TO_INDEX: Record<CurrentAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_CURRENT_PYQS: RawCurrentQuestion[] = [
  ...RAW_CURRENT_NUM_PYQS,
  ...RAW_CURRENT_MCQ_PYQS_PART1,
  ...RAW_CURRENT_MCQ_PYQS_PART2,
  ...RAW_CURRENT_MCQ_PYQS_PART3,
].sort((a, b) => a.num - b.num);

export const CURRENT_ELECTRICITY_PYQS: Question[] = COMBINED_RAW_CURRENT_PYQS.map((item) => {
  const id = `phy_ce_${String(item.num).padStart(3, '0')}`;
  const diagram = CURRENT_ELECTRICITY_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Current Electricity Q1–Q406 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Current Electricity Q1–Q406)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Current Electricity',
      question: item.question,
      options: ['', '', '', ''],
      correctAnswer: null,
      questionType: 'numerical',
      numericalAnswer: item.key,
      answer: item.isMultiCorrectNote || item.key,
      solution: item.solution,
      year: String(item.year),
      shift: item.shift,
      ...(item.isUngraded ? { isUngraded: true } : {}),
      ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
    };
  }

  const options = item.options ?? ['', '', '', ''];
  const correctIndex = item.isUngraded
    ? null
    : LETTER_TO_INDEX[item.key as CurrentAnswerLetter];

  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Current Electricity',
    question: item.question,
    options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer:
      item.isMultiCorrectNote ||
      (correctIndex !== null ? `${item.key}. ${options[correctIndex]}` : 'Bonus / Dropped'),
    solution: item.solution,
    year: String(item.year),
    shift: item.shift,
    ...(item.isUngraded ? { isUngraded: true } : {}),
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
