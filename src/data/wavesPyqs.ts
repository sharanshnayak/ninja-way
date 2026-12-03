import { Question } from '../types';
import { WAVES_DIAGRAMS } from './wavesDiagrams';
import { RAW_WAVES_MCQ_PYQS_PART1 } from './wavesMcqPyqsPart1';
import { RAW_WAVES_MCQ_PYQS_PART2 } from './wavesMcqPyqsPart2';
import { RAW_WAVES_NUM_PYQS, RawWavesQuestion, WavesAnswerLetter } from './wavesNumPyqs';

const LETTER_TO_INDEX: Record<WavesAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_WAVES_PYQS: RawWavesQuestion[] = [
  ...RAW_WAVES_NUM_PYQS,
  ...RAW_WAVES_MCQ_PYQS_PART1,
  ...RAW_WAVES_MCQ_PYQS_PART2,
].sort((a, b) => a.num - b.num);

export const WAVES_PYQS: Question[] = COMBINED_RAW_WAVES_PYQS.map((item) => {
  const id = `phy_wav_${String(item.num).padStart(3, '0')}`;
  const diagram = WAVES_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Waves Q1–Q178 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Waves Q1–Q178)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Oscillations and Waves',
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
  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key as WavesAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Oscillations and Waves',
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
