import { Question } from '../types';
import { VECTOR_ALGEBRA_DIAGRAMS } from './vectorAlgebraDiagrams';
import { RAW_VECTOR_ALGEBRA_PYQS, VectorAnswerLetter } from './vectorAlgebraPyqsData';

const LETTER_TO_INDEX: Record<VectorAnswerLetter, number> = {
  A: 0,
  B: 1,
  C: 2,
  D: 3,
};

const TOPIC_VECTORS = 'Vectors, Kinematics in 2D & Equation of Trajectory';

export const VECTOR_ALGEBRA_PYQS: Question[] = [...RAW_VECTOR_ALGEBRA_PYQS]
  .sort((a, b) => a.num - b.num)
  .map((item) => {
    const id = `phy_vec_${String(item.num).padStart(3, '0')}`;
    const diagram = VECTOR_ALGEBRA_DIAGRAMS[item.num];
    const sourceLabel = 'JEE Main Physics Chapter-Wise PYQs (Vector Algebra Q1–Q44)';

    if (item.type === 'numerical') {
      return {
        id,
        seedId: id,
        sourceNumber: item.num,
        sourceLabel,
        section: TOPIC_VECTORS,
        subject: 'Physics',
        chapter: 'Kinematics',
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
    const correctIndex = LETTER_TO_INDEX[item.key as VectorAnswerLetter];
    return {
      id,
      seedId: id,
      sourceNumber: item.num,
      sourceLabel,
      section: TOPIC_VECTORS,
      subject: 'Physics',
      chapter: 'Kinematics',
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
