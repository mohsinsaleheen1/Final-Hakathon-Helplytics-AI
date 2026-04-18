import { useState } from 'react';
import { Card } from '../components/ui/Card';
import { ChatBubble } from '../components/chat/ChatBubble';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const initialMessages = [
  { id: 'msg-1', text: 'Hi! I saw your request for a notional dashboard. What exactly are you trying to achieve?', fromUser: false },
  { id: 'msg-2', text: 'I need a clean layout and AI-generated content areas for community support.', fromUser: true },
  { id: 'msg-3', text: 'Great, I can help shape that UI and the request flow.', fromUser: false },
];

export default function MessagesPage() {
  const [messages, setMessages] = useState(initialMessages);
  const [draft, setDraft] = useState('');

  const sendMessage = () => {
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { id: `msg-${prev.length + 1}`, text: draft.trim(), fromUser: true }]);
    setDraft('');
  };

  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-300">Messaging</p>
        <h1 className="text-3xl font-semibold text-white">Community chat</h1>
        <p className="max-w-2xl text-slate-400">A lightweight chat experience for request collaboration and follow-ups.</p>
      </div>
      <Card className="space-y-6">
        <div className="space-y-4">
          {messages.map((message) => (
            <ChatBubble key={message.id} text={message.text} fromUser={message.fromUser} />
          ))}
        </div>
        <div className="grid gap-4 sm:grid-cols-[1fr_auto]">
          <Input
            label="Type your message"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            className="h-full"
          />
          <Button className="h-fit" onClick={sendMessage}>Send</Button>
        </div>
      </Card>
    </div>
  );
}
