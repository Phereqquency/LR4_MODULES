import { ExamGrade } from './ExamGrade.js';

const grades = [
    new ExamGrade("Mathematics", 85, true, false),
    new ExamGrade("Physics", 45, false, true)
];

grades.forEach((grade, index) => {
    console.log(`Grade ${index + 1}:`);
    grade.show();
    console.log('---');
});