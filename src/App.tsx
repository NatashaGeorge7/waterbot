
import React, { useState, useRef } from 'react';
import axios from 'axios';
import ChatHistory from './components/ChatHistory';
import type { Message } from './components/ChatMessage';

const SYSTEM_PROMPT = `You are WaterBot, an expert in water conservation and sanitation. Answer questions about water-saving methods, provide tips for reducing water usage, and raise awareness about the importance of clean water and sanitation. Be friendly, concise, and practical.`;

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Hello! I am WaterBot. Ask me anything about water conservation, saving water, or sanitation best practices.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    try {
      const response = await axios.post(
        OPENROUTER_API_URL,
        {
          model: 'openai/gpt-3.5-turbo',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...[...messages, userMessage].map(({ role, content }) => ({ role, content }))
          ],
        },
        {
          headers: {
            'Authorization': `Bearer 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`,
            'Content-Type': 'application/json',
          },
        }
      );
      const data = response.data as {
        choices?: { message?: { content?: string } }[];
      };
      const botReply = data.choices?.[0]?.message?.content || 'Sorry, I could not get a response.';
      setMessages((prev) => [...prev, { role: 'assistant', content: botReply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Sorry, there was an error connecting to the AI service.' }]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !loading) handleSend();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f5f6fa', // light background
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'stretch',
      justifyContent: 'flex-start',
      padding: 0,
    }}>
      <div
        style={{
          width: '100%',
          maxWidth: '100vw',
          background: '#fff',
          borderRadius: 0,
          boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
          padding: '16px 0 32px 0',
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          color: '#111',
        }}
      >
        <h2 style={{ textAlign: 'center', color: '#1976d2', marginBottom: 8, letterSpacing: 0.5, fontWeight: 700, fontSize: '1.6rem' }}>💧 Water Conservation Chatbot</h2>
        <div style={{ textAlign: 'center', color: '#333', fontSize: 15, marginBottom: 16 }}>
          Ask me about water-saving tips, sanitation, or clean water best practices!
        </div>
        <ChatHistory messages={messages} />
        <div style={{ display: 'flex', gap: 8, width: '100%', padding: '0 12px', boxSizing: 'border-box', marginTop: 8 }}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            disabled={loading}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your question..."
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: 12,
              border: '1.5px solid #1976d2',
              fontSize: 16,
              outline: 'none',
              background: '#fff',
              color: '#111',
              boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
              minWidth: 0,
            }}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            style={{
              background: 'linear-gradient(90deg, #1976d2 0%, #4fc3f7 100%)',
              color: '#fff',
              border: 'none',
              borderRadius: 12,
              padding: '0 20px',
              fontSize: 16,
              fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              letterSpacing: 0.5,
              minWidth: 80,
            }}
          >
            {loading ? '...' : 'Send'}
          </button>
        </div>
        <div style={{ fontSize: 12, color: '#555', marginTop: 10, textAlign: 'center' }}>
          Powered by Marita & Natasha. <br />
          <b>Tip:</b> Never share censored info here.
        </div>
        {/* Responsive styles */}
        <style>{`
          @media (max-width: 600px) {
            div[style*='maxWidth: 100vw'] {
              padding: 8px 0 24px 0 !important;
              min-height: 100vh !important;
            }
            h2 {
              font-size: 1.1rem !important;
            }
            input[type="text"] {
              font-size: 15px !important;
              padding: 10px 10px !important;
            }
            button {
              font-size: 15px !important;
              padding: 0 10px !important;
              min-width: 60px !important;
            }
          }
        `}</style>
      </div>
    </div>
  );
};

export default App;
