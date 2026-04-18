export function ChatBubble({ text, fromUser }) {
  return (
    <div className={`flex ${fromUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm ${fromUser ? 'bg-brand-500 text-white' : 'bg-slate-800 text-slate-200'}`}>
        {text}
      </div>
    </div>
  );
}
