import React, { useState, useMemo } from 'react';
import {
  History,
  Search,
  MessageSquare,
  Calendar,
  Edit3,
  Trash2,
  Check,
  X,
  ArrowRight,
  Plus,
  AlertTriangle,
} from 'lucide-react';
import { AIConversationSession } from '../types';

interface AIHistoryPanelProps {
  sessions: AIConversationSession[];
  activeSessionId: string | null;
  onOpenSession: (session: AIConversationSession) => void;
  onStartNewChat: () => void;
  onRenameSession: (sessionId: string, newTitle: string) => void;
  onDeleteSession: (sessionId: string) => void;
  onClearAllHistory: () => void;
}

export const AIHistoryPanel: React.FC<AIHistoryPanelProps> = ({
  sessions,
  activeSessionId,
  onOpenSession,
  onStartNewChat,
  onRenameSession,
  onDeleteSession,
  onClearAllHistory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = q
      ? sessions.filter((s) => {
          if (s.title.toLowerCase().includes(q)) return true;
          if (s.chapter && s.chapter.toLowerCase().includes(q)) return true;
          if (s.subject && s.subject.toLowerCase().includes(q)) return true;
          return s.messages.some((m) => m.text.toLowerCase().includes(q));
        })
      : sessions;

    return [...list].sort((a, b) => {
      const diff = Date.parse(b.updatedAt) - Date.parse(a.updatedAt);
      return sortOrder === 'newest' ? diff : -diff;
    });
  }, [sessions, searchQuery, sortOrder]);

  const startRename = (session: AIConversationSession) => {
    setEditingId(session.id);
    setEditingTitle(session.title);
    setDeleteConfirmId(null);
  };

  const commitRename = (sessionId: string) => {
    const trimmed = editingTitle.trim();
    if (trimmed) {
      onRenameSession(sessionId, trimmed);
    }
    setEditingId(null);
    setEditingTitle('');
  };

  return (
    <div className="space-y-5">
      {/* Header Controls */}
      <div className="p-5 md:p-6 rounded-3xl bg-gradient-to-br from-[#121526] via-[#0F111E] to-[#0A0C14] border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-black font-ninja text-white flex items-center gap-2">
              <History className="w-5 h-5 text-orange-400" />
              <span>AI Sensei Conversation History</span>
            </h2>
            <p className="text-xs text-slate-400">
              Every doubt solved with Gemini Sensei is automatically archived to your shinobi profile. Reopen any chat to read full derivations or continue asking follow-ups.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onStartNewChat}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-95 text-white font-bold text-xs flex items-center gap-1.5 shadow-md min-h-[40px]"
            >
              <Plus className="w-4 h-4" />
              <span>New Conversation</span>
            </button>

            {sessions.length > 0 && !confirmClearAll && (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="px-3.5 py-2.5 rounded-xl bg-red-950/40 hover:bg-red-950/70 border border-red-800/60 text-red-300 font-bold text-xs flex items-center gap-1.5 min-h-[40px] transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All History</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline Clear All Confirmation */}
        {confirmClearAll && (
          <div className="p-4 rounded-2xl bg-red-950/50 border border-red-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-red-200 font-semibold">
              <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
              <span>
                Permanently delete all {sessions.length} saved AI conversations for this profile? This cannot be undone.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onClearAllHistory();
                  setConfirmClearAll(false);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs"
              >
                Yes, Clear History
              </button>
              <button
                type="button"
                onClick={() => setConfirmClearAll(false)}
                className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Search & Chronological Sort */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search past doubts, formulas, chapters, or AI responses..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0B0D16] border border-slate-700 text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-[#0B0D16] border border-slate-700 rounded-xl p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setSortOrder('newest')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                sortOrder === 'newest'
                  ? 'bg-orange-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Newest First
            </button>
            <button
              type="button"
              onClick={() => setSortOrder('oldest')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                sortOrder === 'oldest'
                  ? 'bg-orange-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Oldest First
            </button>
          </div>
        </div>
      </div>

      {/* Conversation List */}
      {filteredSessions.length === 0 ? (
        <div className="p-10 rounded-3xl bg-[#0D0F18] border border-dashed border-slate-800 text-center space-y-2.5">
          <MessageSquare className="w-9 h-9 text-slate-600 mx-auto" />
          <div className="text-sm font-bold text-slate-300">
            {sessions.length === 0
              ? 'No Saved Conversations Yet'
              : 'No Conversations Match Your Search'}
          </div>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {sessions.length === 0
              ? 'Start chatting in Gemini Sensei Chat and your full Q&A threads will be stored automatically here.'
              : 'Try a different keyword or clear your search filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredSessions.map((session) => {
            const isActive = session.id === activeSessionId;
            const isEditing = editingId === session.id;
            const isConfirmingDelete = deleteConfirmId === session.id;
            const userMsgCount = session.messages.filter((m) => m.role === 'user').length;
            const lastMsg = session.messages[session.messages.length - 1];
            const previewText = lastMsg?.text?.replace(/\s+/g, ' ').trim() || '';

            return (
              <div
                key={session.id}
                className={`p-4 md:p-5 rounded-2xl border transition-all space-y-3 ${
                  isActive
                    ? 'bg-[#171528] border-orange-500/70 shadow-lg shadow-orange-950/20'
                    : 'bg-[#10121C] border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1 min-w-0 space-y-1.5">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitRename(session.id);
                            if (e.key === 'Escape') {
                              setEditingId(null);
                              setEditingTitle('');
                            }
                          }}
                          autoFocus
                          maxLength={100}
                          className="flex-1 px-3 py-1.5 rounded-lg bg-[#090B12] border border-orange-500 text-sm text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => commitRename(session.id)}
                          className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
                          title="Save title"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(null);
                            setEditingTitle('');
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
                          title="Cancel"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm md:text-base font-bold text-white truncate">
                          {session.title}
                        </h3>
                        {isActive && (
                          <span className="px-2 py-0.5 rounded bg-orange-600/25 border border-orange-500/50 text-[10px] font-bold text-orange-300">
                            Active Thread
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 font-mono-num">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-orange-400" />
                        <span>{new Date(session.updatedAt).toLocaleString()}</span>
                      </span>
                      <span>·</span>
                      <span>
                        {userMsgCount} prompt{userMsgCount === 1 ? '' : 's'} · {session.messages.length} messages
                      </span>
                      {session.subject && session.subject !== 'General' && (
                        <>
                          <span>·</span>
                          <span className="text-cyan-400">{session.subject}</span>
                        </>
                      )}
                    </div>

                    {previewText && (
                      <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                        {previewText}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {!isConfirmingDelete ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onOpenSession(session)}
                          className="px-3.5 py-2 rounded-xl bg-orange-600/20 hover:bg-orange-600 border border-orange-500/50 text-xs font-bold text-orange-200 hover:text-white flex items-center gap-1.5 transition-all"
                        >
                          <span>Open &amp; Continue</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => startRename(session)}
                          className="p-2 rounded-xl bg-[#161928] hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                          title="Rename conversation"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(session.id)}
                          className="p-2 rounded-xl bg-[#161928] hover:bg-red-950/60 border border-slate-700 hover:border-red-700 text-slate-400 hover:text-red-400 transition-colors"
                          title="Delete conversation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteSession(session.id);
                            setDeleteConfirmId(null);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-300 text-xs"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
