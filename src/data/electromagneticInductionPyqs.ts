import { Question } from '../types';
import { ELECTROMAGNETIC_INDUCTION_DIAGRAMS } from './electromagneticInductionDiagrams';
import {
  EMIAnswerLetter,
  RAW_EMI_MCQ_PYQS_PART1,
  RawEMIQuestion,
} from './electromagneticInductionMcqPyqsPart1';
import { RAW_EMI_MCQ_PYQS_PART2 } from './electromagneticInductionMcqPyqsPart2';
import { RAW_EMI_NUM_PYQS } from './electromagneticInductionNumPyqs';

const LETTER_TO_INDEX: Record<EMIAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_EMI_PYQS: RawEMIQuestion[] = [
  ...RAW_EMI_MCQ_PYQS_PART1,
  ...RAW_EMI_MCQ_PYQS_PART2,
  ...RAW_EMI_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const ELECTROMAGNETIC_INDUCTION_PYQS: Question[] = COMBINED_RAW_EMI_PYQS.map((item) => {
  const id = `phy_emi_${String(item.num).padStart(3, '0')}`;
  const diagram = ELECTROMAGNETIC_INDUCTION_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Electromagnetic Induction Q1–Q155 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Electromagnetic Induction Q1–Q155)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Electromagnetic Induction and Alternating Currents',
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
  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key as EMIAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Electromagnetic Induction and Alternating Currents',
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
