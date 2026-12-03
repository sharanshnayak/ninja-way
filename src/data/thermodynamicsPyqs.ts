import { Question } from '../types';
import { THERMODYNAMICS_DIAGRAMS } from './thermodynamicsDiagrams';
import {
  RAW_THERMO_MCQ_PYQS_PART1,
  RawThermoQuestion,
  ThermoAnswerLetter,
} from './thermodynamicsMcqPyqsPart1';
import { RAW_THERMO_MCQ_PYQS_PART2 } from './thermodynamicsMcqPyqsPart2';
import { RAW_THERMO_EXTRA_PYQS } from './thermodynamicsExtraPyqs';

const LETTER_TO_INDEX: Record<ThermoAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_THERMO_PYQS: RawThermoQuestion[] = [
  ...RAW_THERMO_MCQ_PYQS_PART1,
  ...RAW_THERMO_MCQ_PYQS_PART2,
  ...RAW_THERMO_EXTRA_PYQS,
].sort((a, b) => a.num - b.num);

export const THERMODYNAMICS_PYQS: Question[] = COMBINED_RAW_THERMO_PYQS.map((item) => {
  const id = `phy_thermo_${String(item.num).padStart(3, '0')}`;
  const diagram = THERMODYNAMICS_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Thermodynamics Q1–Q231 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Thermodynamics Q1–Q231)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Thermodynamics',
      question: item.question,
      options: ['', '', '', ''],
      correctAnswer: null,
      questionType: 'numerical',
      numericalAnswer: item.key,
      answer: item.isMultiCorrectNote || item.key,
      solution: item.solution,
      year: item.year,
      shift: item.shift,
      ...(item.isUngraded ? { isUngraded: true } : {}),
      ...(diagram ? { image: diagram.image, imageName: diagram.imageName } : {}),
    };
  }

  const options = item.options ?? ['', '', '', ''];
  const correctIndex = item.isUngraded ? null : LETTER_TO_INDEX[item.key as ThermoAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Thermodynamics',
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
