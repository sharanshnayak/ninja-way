import { Question } from '../types';
import { ELECTROMAGNETIC_WAVES_DIAGRAMS } from './electromagneticWavesDiagrams';
import {
  EMWAnswerLetter,
  RAW_EMW_MCQ_PYQS_PART1,
  RawEMWQuestion,
} from './electromagneticWavesMcqPyqsPart1';
import { RAW_EMW_MCQ_PYQS_PART2 } from './electromagneticWavesMcqPyqsPart2';
import { RAW_EMW_NUM_PYQS } from './electromagneticWavesNumPyqs';

const LETTER_TO_INDEX: Record<EMWAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_EMW_PYQS: RawEMWQuestion[] = [
  ...RAW_EMW_MCQ_PYQS_PART1,
  ...RAW_EMW_MCQ_PYQS_PART2,
  ...RAW_EMW_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const ELECTROMAGNETIC_WAVES_PYQS: Question[] = COMBINED_RAW_EMW_PYQS.map((item) => {
  const id = `phy_emw_${String(item.num).padStart(3, '0')}`;
  const diagram = ELECTROMAGNETIC_WAVES_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Electromagnetic Waves Q1–Q186 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Electromagnetic Waves Q1–Q186)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Electromagnetic Waves',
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
  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key as EMWAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Electromagnetic Waves',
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
