import { Question } from '../types';
import { WAVE_OPTICS_DIAGRAMS } from './waveOpticsDiagrams';
import {
  RAW_WAVE_OPTICS_NUM_PYQS,
  RawWaveOpticsQuestion,
  WaveOpticsAnswerLetter,
} from './waveOpticsNumPyqs';
import { RAW_WAVE_OPTICS_MCQ_PYQS_PART1 } from './waveOpticsMcqPyqsPart1';
import { RAW_WAVE_OPTICS_MCQ_PYQS_PART2 } from './waveOpticsMcqPyqsPart2';

const LETTER_TO_INDEX: Record<WaveOpticsAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_WAVE_OPTICS_PYQS: RawWaveOpticsQuestion[] = [
  ...RAW_WAVE_OPTICS_NUM_PYQS,
  ...RAW_WAVE_OPTICS_MCQ_PYQS_PART1,
  ...RAW_WAVE_OPTICS_MCQ_PYQS_PART2,
].sort((a, b) => a.num - b.num);

export const WAVE_OPTICS_PYQS: Question[] = COMBINED_RAW_WAVE_OPTICS_PYQS.map((item) => {
  const id = `phy_wo_${String(item.num).padStart(3, '0')}`;
  const diagram = WAVE_OPTICS_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Wave Optics Q1–Q203 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Wave Optics Q1–Q203)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Optics',
      question: item.question,
      options: ['', '', '', ''],
      correctAnswer: null,
      questionType: 'numerical',
      numericalAnswer: item.key,
      answer: item.key,
      solution: item.solution,
      year: String(item.year),
      shift: item.shift,
      ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
    };
  }

  const options = item.options ?? ['', '', '', ''];
  const correctIndex = LETTER_TO_INDEX[item.key as WaveOpticsAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Optics',
    question: item.question,
    options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer: `${item.key}. ${options[correctIndex]}`,
    solution: item.solution,
    year: String(item.year),
    shift: item.shift,
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
