import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, ChevronRight, CircleHelp, MessageCircle, Plus, RotateCcw, Sparkles } from 'lucide-react';
import { answerQuestion, questions, welcome, type Message } from '@/lib/chat';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Little Chat — A little question. A helpful answer.' },
    { name: 'description', content: 'A friendly, simple chatbot. Choose a question and get a helpful predefined answer.' },
    { property: 'og:title', content: 'Little Chat' },
    { property: 'og:description', content: 'A little question. A helpful answer.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

function BotAvatar({ large = false }: { large?: boolean }) {
  return <span className={`bot-avatar ${large ? 'large' : ''}`}><MessageCircle size={large ? 29 : 18} strokeWidth={1.8} aria-hidden="true" /><span className="avatar-eyes">··</span></span>;
}

function Index() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [category, setCategory] = useState('All questions');
  const [ready, setReady] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { if (messages.length > 1) bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [messages]);
  const reset = () => setMessages([welcome]);
  const ask = (id: string) => setMessages((current) => [...current, ...answerQuestion(id)]);
  const filtered = questions.filter((question) => category === 'All questions' || question.category === category);

  return <div className="app-shell">
    <aside className="sidebar">
      <a href="/" className="brand" aria-label="Little Chat home"><BotAvatar /><span>little chat<span className="brand-dot">.</span></span></a>
      <button className="new-chat" onClick={reset}><Plus size={18} />New chat</button>
      <div className="sidebar-label">YOUR SPACE</div>
      <div className="nav-selected"><MessageCircle size={17} /><span>Chat companion</span><span className="tiny-dot" /></div>
      <div className="sidebar-note"><span className="note-icon"><Sparkles size={18} /></span><h3>A little less searching.<br />A little more chatting.</h3><p>Helpful answers are just<br />a question away.</p><div className="note-line" /></div>
      <div className="sidebar-bottom"><span className="demo-badge">DEMO</span><span>Simple by design.</span></div>
    </aside>
    <main className="main-content">
      <header className="page-header"><span><span className="breadcrumb">Your space</span><ChevronRight size={14} />Chat companion</span><span className="available"><span className="tiny-dot" />Always here to help</span></header>
      <div className="workspace">
        <section className="intro"><div className="eyebrow"><Sparkles size={14} /> SMALL QUESTIONS, HELPFUL ANSWERS</div><h1>Let’s talk it through<span>.</span></h1><p>No searching. No overthinking. Just pick a question and start a conversation.</p></section>
        <section className="chat-card" aria-label="Chat companion">
          <div className="chat-header"><div className="companion"><BotAvatar /><div><h2>Your chat companion</h2><span><span className="tiny-dot" />Online & ready to help</span></div></div><button className="reset-chat" onClick={reset} aria-label="Reset conversation"><RotateCcw size={17} /></button></div>
          <div className="conversation" role="log" aria-live="polite" aria-label="Conversation">
            <div className="date-separator"><span />Today<span /></div>
            {messages.map((message, index) => <div className={`message-row ${message.role}`} key={index}>
              {message.role === 'assistant' && <BotAvatar />}
              <div className="message-content"><span className="sender">{message.role === 'assistant' ? 'Little Chat' : 'You'}</span><div className="chat-bubble">{message.text}</div><span className="message-meta">{message.role === 'assistant' ? 'Here to help' : <><Check size={11} /> Sent</>}</span></div>
            </div>)}
            {messages.length === 1 && <div className="conversation-hint"><span className="hint-stars"><Sparkles size={26} strokeWidth={1.2} /></span><p>A good conversation starts<br />with a little curiosity.</p><ArrowDown size={16} /></div>}
            <div ref={bottomRef} />
          </div>
          <div className="question-area"><div className="question-heading"><span><Sparkles size={15} />A few things you can ask</span><span>Pick one to get started</span></div>
            <div className="category-tabs" aria-label="Question categories">{['All questions', 'Getting started', 'About this chat', 'Good to know'].map((item) => <button key={item} aria-pressed={category === item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div>
            <div className="question-grid">{filtered.map((item) => <button className="question-button" key={item.id} onClick={() => ask(item.id)} disabled={!ready}><span>{item.question}</span><ArrowUpRight size={15} /></button>)}</div>
          </div>
          <div className="chat-footer"><CircleHelp size={13} /><span>A simple chat with predefined replies. No AI, just helpful answers.</span></div>
        </section>
        <footer className="page-footer"><span className="footer-dot" />A little question. A helpful answer.</footer>
      </div>
    </main>
  </div>;
}
