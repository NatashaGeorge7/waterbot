import React from 'react';

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: message.role === 'user' ? 'flex-end' : 'flex-start',
        margin: '8px 0',
      }}
    >
      <div
        style={{
          background: message.role === 'user' ? '#d1e7dd' : '#f8f9fa',
          color: '#222',
          borderRadius: '16px',
          padding: '12px 18px',
          maxWidth: '70%',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
        }}
      >
        {message.content}
      </div>
    </div>
  );
};

export default ChatMessage;
