import { FormEvent, useEffect, useRef, useState } from 'react';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { PageSpinner } from '@/components/common/Spinner';
import { api } from '@/api';
import { useAuthStore } from '@/store/authStore';
import type { Conversation, Message } from '@/types';
import { cn } from '@/utils/cn';
import { formatRelativeTime } from '@/utils/format';

export function MessagesPage() {
  const me = useAuthStore((s) => s.user);
  const [conversations, setConversations] = useState<Conversation[] | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    api.messages.listConversations().then((cs) => {
      setConversations(cs);
      if (cs[0]) setActiveId(cs[0].id);
    });
  }, []);

  useEffect(() => {
    if (!activeId) return;
    api.messages.listMessages(activeId).then(setMessages);
  }, [activeId]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeId || !text.trim()) return;
    const msg = await api.messages.send(activeId, text.trim());
    setMessages((cur) => [...cur, msg]);
    setText('');
  };

  if (!conversations) return <PageSpinner />;

  const active = conversations.find((c) => c.id === activeId);
  const other = active?.participants.find((p) => p.id !== me?.id);

  return (
    <Card className="grid grid-cols-1 md:grid-cols-[280px_1fr] overflow-hidden h-[calc(100vh-7rem)]">
      <div className="border-r border-slate-200 dark:border-line overflow-y-auto scrollbar-thin">
        <div className="px-4 py-3 hairline-b text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-ink-subtle flex items-center justify-between">
          <span>Inbox</span>
          <span className="font-mono normal-case tracking-normal text-brand-700 dark:text-brand-300">
            {conversations.reduce((acc, c) => acc + c.unreadCount, 0)} unread
          </span>
        </div>
        {conversations.map((c) => {
          const partner = c.participants.find((p) => p.id !== me?.id);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={cn(
                'flex w-full items-center gap-3 px-4 py-3 text-left transition border-l-2',
                c.id === activeId
                  ? 'bg-white border-brand-500 shadow-sm dark:bg-gradient-to-r dark:from-brand-500/10 dark:to-transparent dark:border-brand-400 dark:shadow-none'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-ink/[0.03]',
              )}
            >
              <Avatar src={partner?.avatarUrl} alt={partner?.displayName} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <p className="truncate text-sm font-medium text-slate-900 dark:text-ink">{partner?.displayName}</p>
                  {c.lastMessage && (
                    <span className="font-mono text-[10px] text-slate-500 dark:text-ink-subtle">
                      {formatRelativeTime(c.lastMessage.createdAt)}
                    </span>
                  )}
                </div>
                <p className="truncate text-xs text-slate-500 dark:text-ink-subtle">{c.lastMessage?.content ?? '…'}</p>
              </div>
              {c.unreadCount > 0 && (
                <span className="rounded-full bg-brand-500/15 text-brand-700 dark:bg-brand-500/20 dark:text-brand-300 px-2 text-[10px] font-mono font-semibold">
                  {c.unreadCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-3 hairline-b px-4 py-3">
          {other && <Avatar src={other.avatarUrl} alt={other.displayName} size={32} />}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-ink">
              {other?.displayName ?? 'Select a conversation'}
            </p>
            {other && <p className="font-mono text-xs text-slate-500 dark:text-ink-subtle">@{other.username}</p>}
          </div>
        </div>

        <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin">
          {messages.map((m) => {
            const mine = m.senderId === me?.id;
            return (
              <div key={m.id} className={cn('flex animate-fade-up', mine ? 'justify-end' : 'justify-start')}>
                <div
                  className={cn(
                    'max-w-[70%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed',
                    mine
                      ? 'bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-[0_4px_24px_-6px_rgba(34,211,238,0.5)]'
                      : 'border border-slate-200 bg-slate-100 text-slate-900 dark:hairline dark:bg-surface-2 dark:text-ink',
                  )}
                >
                  {m.content}
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={send} className="flex items-center gap-2 border-t border-slate-200 dark:border-line p-3">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={active ? 'Type a message…' : 'Select a conversation'}
            disabled={!active}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/25 dark:border-line dark:bg-surface-2 dark:text-ink dark:placeholder:text-ink-subtle/70 dark:focus:border-brand-400/60 dark:focus:ring-brand-500/20 transition"
          />
          <Button type="submit" disabled={!text.trim() || !active}>Send</Button>
        </form>
      </div>
    </Card>
  );
}
