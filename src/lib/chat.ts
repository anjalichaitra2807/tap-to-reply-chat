export const questions = [
  { id: 'hello', category: 'Getting started', question: 'What can you help me with?', reply: 'I can help you get to know this little chat, explain how it works, and answer the questions you see here. Pick a question and let’s get started!' },
  { id: 'how', category: 'Getting started', question: 'How does this chat work?', reply: 'Just click any suggested question. I’ll add your question to the conversation and show its matching reply right away. No typing needed!' },
  { id: 'ai', category: 'About this chat', question: 'Are you an AI chatbot?', reply: 'Not quite! I’m a simple chatbot with thoughtfully written, predefined replies. There’s no AI behind the scenes—just quick, predictable answers.' },
  { id: 'questions', category: 'About this chat', question: 'Can I ask my own questions?', reply: 'For now, you can choose from the suggested questions. Each one has a ready-made answer, so you always know what this chat can help with.' },
  { id: 'save', category: 'Good to know', question: 'Will my conversation be saved?', reply: 'Your conversation only stays here while this page is open. Refreshing the page or starting a new chat clears the messages. Nothing is saved to an account.' },
  { id: 'restart', category: 'Good to know', question: 'How do I start a new chat?', reply: 'Click “New chat” in the sidebar or the reset button at the top of the conversation. You’ll get a fresh start with the same questions to explore.' },
] as const;
export type Message = { role: 'assistant' | 'user'; text: string };
export const welcome: Message = { role: 'assistant', text: 'Hey there! 👋 I’m your friendly chat companion. Pick a question below and I’ll take it from there.' };
export function answerQuestion(id: string): Message[] {
  const item = questions.find((question) => question.id === id);
  return item ? [{ role: 'user', text: item.question }, { role: 'assistant', text: item.reply }] : [];
}
