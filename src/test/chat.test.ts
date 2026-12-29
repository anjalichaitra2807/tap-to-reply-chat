import { describe, expect, it } from 'vitest';
import { answerQuestion, questions } from '@/lib/chat';

describe('Predefined chat replies', () => {
  it.each(questions)('matches the clickable question: $question', ({ id, question, reply }) => {
    expect(answerQuestion(id)).toEqual([{ role: 'user', text: question }, { role: 'assistant', text: reply }]);
  });
  it('does not invent a reply for an unknown question', () => {
    expect(answerQuestion('unknown')).toEqual([]);
  });
});
