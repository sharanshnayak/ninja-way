import { Question } from '../types';
import { THERMAL_PROPERTIES_DIAGRAMS } from './thermalPropertiesDiagrams';
import {
  RAW_THERMAL_PYQS_PART1,
  RawThermalQuestion,
  ThermalAnswerLetter,
} from './thermalPropertiesPyqsPart1';
import { RAW_THERMAL_PYQS_PART2 } from './thermalPropertiesPyqsPart2';

const LETTER_TO_INDEX: Record<ThermalAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const COMBINED_RAW_THERMAL_PYQS: RawThermalQuestion[] = [
  ...RAW_THERMAL_PYQS_PART1,
  ...RAW_THERMAL_PYQS_PART2,
].sort((a, b) => a.num - b.num);

export const THERMAL_PROPERTIES_PYQS: Question[] = COMBINED_RAW_THERMAL_PYQS.map((item) => {
  const id = `phy_therm_${String(item.num).padStart(3, '0')}`;
  const diagram = THERMAL_PROPERTIES_DIAGRAMS[item.num];
  const sourceLabel = item.isOutOfSyllabus
    ? 'JEE Main Physics Chapter-Wise PYQs (Thermal Properties Q1–Q120 · Out of Current Syllabus)'
    : 'JEE Main Physics Chapter-Wise PYQs (Thermal Properties Q1–Q120)';

  if (item.type === 'numerical') {
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: item.topic,
      subject: 'Physics',
      chapter: 'Properties of Solids and Liquids',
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
  const correctIndex = LETTER_TO_INDEX[item.key as ThermalAnswerLetter];
  return {
    id,
    seedId: id,
    sourceNumber: item.num,
    sourceLabel,
    section: item.topic,
    subject: 'Physics',
    chapter: 'Properties of Solids and Liquids',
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
