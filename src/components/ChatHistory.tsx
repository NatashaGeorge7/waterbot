import React, { useRef, useEffect } from 'react';
import type { Message } from './ChatMessage';

interface ChatHistoryProps {
  messages: Message[];
}

const ChatHistory: React.FC<ChatHistoryProps> = ({ messages }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div style={{
      flex: 1,
      overflowY: 'auto',
      padding: '16px',
      background: '#f4f6fb',
      borderRadius: '12px',
      marginBottom: '12px',
      minHeight: '400px',
      maxHeight: '60vh',
    }}>
      {messages.map((msg, idx) => (
        <div key={idx}>
          <b style={{ color: msg.role === 'user' ? '#198754' : '#0d6efd' }}>
            {msg.role === 'user' ? 'You' : 'WaterBot'}
          </b>
          <div style={{ marginBottom: 4 }} />
          <div style={{ marginBottom: 12 }}>
            {msg.content}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};

export default ChatHistory;
