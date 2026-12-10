import { mockQuestions } from '../data/mockQuestions';

const USE_MOCK = true; // ubah ke false kalau backend sudah siap
const BASE_URL = 'http://localhost:5000/api';

export async function getQuestions(grade, level) {
    if (USE_MOCK) {
    return mockQuestions.filter(
    (q) => q.grade === Number(grade) && q.level === Number(level)
    );
    }
    const res = await fetch(`${BASE_URL}/questions?grade=${grade}&level=${level}`);
    return res.json();
}