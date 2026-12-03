import {
  AnswerLetter,
  RawLawsOfMotionQuestion,
  RAW_LOM_MCQ_PYQS_PART1,
} from './lawsOfMotionMcqPyqsPart1';
import { RAW_LOM_MCQ_PYQS_PART2 } from './lawsOfMotionMcqPyqsPart2';

export type { AnswerLetter, RawLawsOfMotionQuestion };

export const RAW_LOM_MCQ_PYQS: RawLawsOfMotionQuestion[] = [
  ...RAW_LOM_MCQ_PYQS_PART1,
  ...RAW_LOM_MCQ_PYQS_PART2,
];
