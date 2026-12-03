import { Question } from '../types';
import { ALTERNATING_CURRENT_DIAGRAMS } from './alternatingCurrentDiagrams';
import {
  ACAnswerLetter,
  RAW_AC_MCQ_PYQS_PART1,
  RawACQuestion,
} from './alternatingCurrentMcqPyqsPart1';
import { RAW_AC_MCQ_PYQS_PART2 } from './alternatingCurrentMcqPyqsPart2';
import { RAW_AC_NUM_PYQS } from './alternatingCurrentNumPyqs';

const LETTER_TO_INDEX: Record<ACAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_AC_PYQS: RawACQuestion[] = [
  ...RAW_AC_MCQ_PYQS_PART1,
  ...RAW_AC_MCQ_PYQS_PART2,
  ...RAW_AC_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const ALTERNATING_CURRENT_PYQS: Question[] = COMBINED_RAW_AC_PYQS.map((item) => {
  const id = `phy_ac_${String(item.num).padStart(3, '0')}`;
  const diagram = ALTERNATING_CURRENT_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Alternating Current Q1–Q204 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Alternating Current Q1–Q204)';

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
  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key as ACAnswerLetter];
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
