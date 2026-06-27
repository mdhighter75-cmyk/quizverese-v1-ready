import { getQuiz } from '../../../data/quizzes';import QuizClient from './QuizClient';import { notFound } from 'next/navigation';
export default function QuizPage({params}:{params:{slug:string}}){const quiz=getQuiz(params.slug);if(!quiz)return notFound();return <QuizClient quiz={quiz}/>}
