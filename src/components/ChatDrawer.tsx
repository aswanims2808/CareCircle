import React, { useState } from 'react';
import { Send, X, MessageCircle } from 'lucide-react';
import { useCareCircle } from '../context/CareCircleContext';
import type { HelpRequest } from '../types';
import { ReadAloudButton } from './ReadAloudButton';

interface ChatDrawerProps {
  request: HelpRequest | null;
  onClose: () => void;
}

const QUICK_REPLIES_SENIOR = [
  'Thank you!',
  'I am ready at the front door.',
  'Could you call me when you arrive?',
];

const QUICK_REPLIES_VOLUNTEER = [
  "I'm on my way!",
  'Arrived outside',
  'Running 5 minutes late, see you soon!',
];

export const ChatDrawer: React.FC<ChatDrawerProps> = ({ request, onClose }) => {
  const { role, messages, sendMessage } = useCareCircle();
  const [draft, setDraft] = useState('');

  if (!request) return null;

  const threadMessages = messages.filter((m) => m.requestId === request.id);
  const quickReplies =
    role === 'senior' ? QUICK_REPLIES_SENIOR : QUICK_REPLIES_VOLUNTEER;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendMessage(request.id, draft);
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-drawer-title"
    >
      <div
        className="w-full max-w-md h-full flex flex-col border-l-2 shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        {/* Header */}
        <div
          className="p-5 border-b-2 flex items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <MessageCircle className="w-6 h-6 shrink-0" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
            <div className="min-w-0">
              <h2 id="chat-drawer-title" className="font-extrabold text-lg truncate">
                Messages
              </h2>
              <p className="text-sm truncate" style={{ color: 'var(--text-secondary)' }}>
                {request.title}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close messages"
            className="touch-target rounded-xl p-2 border-2 flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
            }}
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {threadMessages.length === 0 ? (
            <div className="text-center py-10">
              <p className="font-bold text-lg">No messages yet</p>
              <p className="mt-1 text-base" style={{ color: 'var(--text-secondary)' }}>
                Send a quick note below to coordinate your visit.
              </p>
            </div>
          ) : (
            threadMessages.map((msg) => {
              const isMe = msg.senderRole === role;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                >
                  <span
                    className="text-xs font-bold mb-1 px-1"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {msg.senderName} • {msg.timestamp}
                  </span>
                  <div
                    className={`flex items-end gap-2 max-w-[90%] ${
                      isMe ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <div
                      className="rounded-2xl px-4 py-3 text-base border-2"
                      style={{
                        backgroundColor: isMe
                          ? 'var(--accent-primary)'
                          : 'var(--bg-subtle)',
                        color: isMe ? '#FFFFFF' : 'var(--text-primary)',
                        borderColor: isMe
                          ? 'var(--accent-primary)'
                          : 'var(--border-color)',
                      }}
                    >
                      {msg.text}
                    </div>
                    {!isMe && (
                      <ReadAloudButton
                        text={`${msg.senderName} says: ${msg.text}`}
                        label={`Read message from ${msg.senderName} aloud`}
                      />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Quick Replies & Input */}
        <div
          className="p-4 border-t-2 space-y-3"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
              Quick Replies
            </p>
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => sendMessage(request.id, reply)}
                  className="px-3.5 py-2 rounded-xl border-2 text-sm font-bold touch-target cursor-pointer gentle-transition"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSend} className="flex gap-2">
            <label htmlFor="chat-input" className="sr-only">
              Type a message
            </label>
            <input
              id="chat-input"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message..."
              className="flex-1 rounded-xl border-2 px-4 py-3 text-base touch-target"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            />
            <button
              type="submit"
              aria-label="Send message"
              className="px-5 py-3 rounded-xl font-bold text-white touch-target inline-flex items-center gap-2 cursor-pointer"
              style={{ backgroundColor: 'var(--accent-cta)' }}
            >
              <Send className="w-5 h-5" aria-hidden="true" />
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
