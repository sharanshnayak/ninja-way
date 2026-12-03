import { Question } from '../types';
import { KINETIC_THEORY_DIAGRAMS } from './kineticTheoryDiagrams';
import {
  KtgAnswerLetter,
  RAW_KTG_MCQ_PYQS_PART1,
  RawKtgQuestion,
} from './kineticTheoryMcqPyqsPart1';
import { RAW_KTG_MCQ_PYQS_PART2 } from './kineticTheoryMcqPyqsPart2';
import { RAW_KTG_NUM_PYQS } from './kineticTheoryNumPyqs';

const LETTER_TO_INDEX: Record<KtgAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_KTG_PYQS: RawKtgQuestion[] = [
  ...RAW_KTG_MCQ_PYQS_PART1,
  ...RAW_KTG_MCQ_PYQS_PART2,
  ...RAW_KTG_NUM_PYQS,
].sort((a, b) => a.num - b.num);

export const KINETIC_THEORY_PYQS: Question[] = COMBINED_RAW_KTG_PYQS.map((item) => {
  const id = `phy_ktg_${String(item.num).padStart(3, '0')}`;
  const diagram = KINETIC_THEORY_DIAGRAMS[item.num];

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Kinetic Theory of Gases Q1–Q167)',
      section: item.topic,
      subject: 'Physics',
      chapter: 'Kinetic Theory of Gases',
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
  const correctIndex = LETTER_TO_INDEX[item.key as KtgAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel: 'JEE Main Physics Chapter-Wise PYQs (Kinetic Theory of Gases Q1–Q167)',
    section: item.topic,
    subject: 'Physics',
    chapter: 'Kinetic Theory of Gases',
    question: item.question,
    options,
    correctAnswer: correctIndex,
    questionType: 'mcq',
    answer: `${item.key}. ${options[correctIndex]}`,
    solution: item.solution,
    year: item.year,
    shift: item.shift,
    ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
  };
});
