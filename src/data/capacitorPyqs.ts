import { Question } from '../types';
import { CAPACITOR_DIAGRAMS } from './capacitorDiagrams';
import {
  CapAnswerLetter,
  RAW_CAPACITOR_MCQ_PYQS_PART1,
  RawCapQuestion,
} from './capacitorMcqPyqsPart1';
import { RAW_CAPACITOR_MCQ_PYQS_PART2 } from './capacitorMcqPyqsPart2';
import { RAW_CAPACITOR_NUM_PYQS } from './capacitorNumPyqs';

const LETTER_TO_INDEX: Record<CapAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_CAPACITOR_PYQS: RawCapQuestion[] = [
  ...RAW_CAPACITOR_MCQ_PYQS_PART1,
  ...RAW_CAPACITOR_MCQ_PYQS_PART2,
  ...RAW_CAPACITOR_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const CAPACITOR_PYQS: Question[] = COMBINED_RAW_CAPACITOR_PYQS.map((item) => {
  const id = `phy_cap_${String(item.num).padStart(3, '0')}`;
  const diagram = CAPACITOR_DIAGRAMS[item.num];
  const sourceLabel = 'JEE Main Physics Chapter-Wise PYQs (Capacitor Q1–Q182)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Electrostatics',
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
  const correctIndex = LETTER_TO_INDEX[item.key as CapAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Electrostatics',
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
