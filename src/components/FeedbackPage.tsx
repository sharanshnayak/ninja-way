import React, { useState, useEffect } from 'react';
import {
  FeedbackCategory,
  FeedbackSubmissionRecord,
  PageId,
  UserProfile,
} from '../types';
import { appendFeedbackRecord, loadFeedbackHistory } from '../utils/storage';
import {
  ArrowLeft,
  Bug,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Mail,
  MessageSquareHeart,
  Send,
  Star,
  Clock,
  AlertCircle,
} from 'lucide-react';

interface FeedbackPageProps {
  profile: UserProfile;
  onNavigate: (page: PageId) => void;
}

const FEEDBACK_CATEGORIES: {
  id: FeedbackCategory;
  label: string;
  hint: string;
  icon: React.ElementType;
}[] = [
  {
    id: 'Feature Suggestion',
    label: 'Feature Idea',
    hint: 'Suggest study tools or UI upgrades',
    icon: Lightbulb,
  },
  {
    id: 'Bug Report',
    label: 'Bug Report',
    hint: 'Report crashes, glitches, or layout bugs',
    icon: Bug,
  },
  {
    id: 'Question / Content Issue',
    label: 'Question Issue',
    hint: 'Flag answer keys, options, or PYQ typos',
    icon: HelpCircle,
  },
  {
    id: 'Virtual Lab Issue',
    label: 'Virtual Lab',
    hint: 'Simulation accuracy or diagram issues',
    icon: FlaskConical,
  },
  {
    id: 'General Feedback',
    label: 'General',
    hint: 'Share thoughts on your prep experience',
    icon: MessageSquareHeart,
  },
];

export const FeedbackPage: React.FC<FeedbackPageProps> = ({ profile, onNavigate }) => {
  const [category, setCategory] = useState<FeedbackCategory>('Feature Suggestion');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [senderName, setSenderName] = useState(profile.name || '');
  const [replyEmail, setReplyEmail] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitBanner, setSubmitBanner] = useState<{
    record: FeedbackSubmissionRecord;
    emailConfigured: boolean;
    mailtoHref?: string;
  } | null>(null);

  const [history, setHistory] = useState<FeedbackSubmissionRecord[]>(() => loadFeedbackHistory());
  const [emailConfigured, setEmailConfigured] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    fetch('/api/feedback/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data.emailDeliveryConfigured === 'boolean') {
          setEmailConfigured(data.emailDeliveryConfigured);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitBanner(null);

    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();
    const trimmedEmail = replyEmail.trim();
    const trimmedName = senderName.trim() || profile.name || 'Ninja Way Learner';

    if (trimmedSubject.length < 3) {
      setErrorMsg('Please enter a short subject (at least 3 characters).');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg('Please share a bit more detail in your message (at least 10 characters).');
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid reply email address or leave it blank.');
      return;
    }

    const isStandalone =
      typeof window !== 'undefined' &&
      (window.matchMedia('(display-mode: standalone)').matches ||
        Boolean((window.navigator as unknown as { standalone?: boolean }).standalone));

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category,
          subject: trimmedSubject,
          message: trimmedMessage,
          rating,
          senderName: trimmedName,
          replyEmail: trimmedEmail || undefined,
          deviceContext: {
            displayMode: isStandalone ? 'standalone' : 'browser',
            themeId: profile.themeId || 'ember',
            viewport:
              typeof window !== 'undefined'
                ? `${window.innerWidth}x${window.innerHeight}`
                : 'unknown',
          },
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        throw new Error(data?.error || 'Could not submit feedback right now.');
      }

      const savedRecord: FeedbackSubmissionRecord = {
        id: data.id,
        category,
        subject: trimmedSubject,
        message: trimmedMessage,
        rating,
        senderName: trimmedName,
        replyEmail: trimmedEmail || undefined,
        createdAt: data.createdAt || new Date().toISOString(),
        deliveryStatus: data.deliveryStatus === 'emailed' ? 'emailed' : 'saved_on_server',
      };

      const nextHistory = appendFeedbackRecord(savedRecord);
      setHistory(nextHistory);

      const safeMailtoBody = [
        `Category: ${category}`,
        `Rating: ${rating}/5`,
        `From: ${trimmedName}${trimmedEmail ? ` (${trimmedEmail})` : ''}`,
        '',
        trimmedMessage,
      ].join('\n');

      const mailtoHref =
        data.recipientEmail && data.deliveryStatus !== 'emailed'
          ? `mailto:${encodeURIComponent(data.recipientEmail)}?subject=${encodeURIComponent(
              `[NINJA WAY Feedback - ${category}] ${trimmedSubject}`
            )}&body=${encodeURIComponent(safeMailtoBody)}`
          : undefined;

      setSubmitBanner({
        record: savedRecord,
        emailConfigured: Boolean(data.emailConfigured),
        mailtoHref,
      });

      setSubject('');
      setMessage('');
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to send feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-4xl mx-auto px-4 pt-4 md:pt-6 font-sans">
      {/* Header Banner */}
      <div className="p-5 sm:p-6 bg-[#10121A] border border-slate-800 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-orange-600 to-red-600 text-white flex items-center justify-center shadow-md shadow-orange-600/30 shrink-0">
            <MessageSquareHeart className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black font-ninja text-white">
              Feedback &amp; Bug Reports
            </h1>
            <p className="text-xs text-slate-400">
              Help improve NINJA WAY — report bugs, flag PYQ mistakes, or suggest new features.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#161826] border border-slate-700 hover:border-orange-500/70 text-slate-200 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      {/* Submission Confirmation */}
      {submitBanner && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-950/35 border border-emerald-500/50 space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div className="space-y-1 flex-1">
              <div className="text-sm font-bold text-white">
                {submitBanner.record.deliveryStatus === 'emailed'
                  ? 'Feedback submitted and emailed to the Ninja Way inbox!'
                  : 'Feedback received and saved securely on the server!'}
              </div>
              <p className="text-xs text-emerald-200/80">
                Reference ID: <span className="font-mono-num">{submitBanner.record.id}</span> ·{' '}
                {submitBanner.record.category}
              </p>
              {!submitBanner.emailConfigured && (
                <p className="text-[11px] text-amber-200/90 pt-1">
                  Automatic Gmail delivery is pending server mail secrets configuration. Your message is stored safely, or you can also dispatch a direct copy from your email app below.
                </p>
              )}
            </div>
          </div>

          {submitBanner.mailtoHref && (
            <div className="flex justify-end">
              <a
                href={submitBanner.mailtoHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-orange-600 hover:bg-orange-500 text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Send Copy via Email App</span>
              </a>
            </div>
          )}
        </div>
      )}

      {/* Feedback Form */}
      <form
        onSubmit={handleSubmit}
        className="p-5 sm:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-5 shadow-xl"
      >
        {/* 1. Category */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-200">
            1. Feedback Category *
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {FEEDBACK_CATEGORIES.map((item) => {
              const Icon = item.icon;
              const isSelected = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCategory(item.id)}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col gap-1.5 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-950/30 ring-1 ring-orange-500'
                      : 'border-slate-800 bg-[#0B0C12] hover:border-slate-700'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${isSelected ? 'text-orange-400' : 'text-slate-400'}`}
                  />
                  <div className="text-xs font-bold text-slate-100 leading-tight">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-slate-400 leading-snug">{item.hint}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Experience Rating */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#0B0C12] border border-slate-800">
          <div>
            <div className="text-xs font-semibold text-slate-200">Overall Experience Rating</div>
            <div className="text-[11px] text-slate-400">Optional quick score (1–5 stars)</div>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
                className="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <Star
                  className={`w-5 h-5 ${
                    star <= rating
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-600'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* 3. Subject */}
        <div className="space-y-1.5">
          <label htmlFor="feedback-subject" className="block text-xs font-semibold text-slate-200">
            2. Subject / Short Summary *
          </label>
          <input
            id="feedback-subject"
            type="text"
            required
            maxLength={140}
            placeholder="e.g., Rotational Motion Q14 diagram clarification or dark theme contrast idea"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        {/* 4. Detailed Message */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="feedback-message" className="block text-xs font-semibold text-slate-200">
              3. Detailed Message *
            </label>
            <span className="text-[11px] font-mono-num text-slate-500">
              {message.length}/4000
            </span>
          </div>
          <textarea
            id="feedback-message"
            required
            rows={5}
            maxLength={4000}
            placeholder="Describe what happened, steps to reproduce, question number, or the improvement you would like to see..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500 resize-y"
          />
        </div>

        {/* 5. Name & Optional Reply Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="feedback-name" className="block text-xs font-semibold text-slate-200">
              Your Name
            </label>
            <input
              id="feedback-name"
              type="text"
              maxLength={80}
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="feedback-email" className="block text-xs font-semibold text-slate-200">
              Reply Email <span className="text-slate-500 font-normal">(optional)</span>
            </label>
            <input
              id="feedback-email"
              type="email"
              maxLength={120}
              value={replyEmail}
              onChange={(e) => setReplyEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500"
            />
          </div>
        </div>

        {errorMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-xs text-rose-300">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="flex items-center gap-2 text-[11px] text-slate-400">
            <Mail className="w-3.5 h-3.5 text-orange-400 shrink-0" />
            <span>
              {emailConfigured
                ? 'Gmail notification delivery is active for new submissions.'
                : 'Feedback is saved directly on the app server upon submission.'}
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-gradient-to-r from-orange-600 to-red-600 hover:opacity-95 disabled:opacity-60 text-white shadow-lg shadow-orange-600/30 transition-all min-h-[44px]"
          >
            <Send className="w-4 h-4" />
            <span>{isSubmitting ? 'Submitting...' : 'Submit Feedback'}</span>
          </button>
        </div>
      </form>

      {/* Local User Submission History */}
      {history.length > 0 && (
        <div className="p-5 sm:p-6 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-orange-400" />
              <h2 className="text-sm font-bold font-ninja text-white">
                Your Recent Submissions ({history.length})
              </h2>
            </div>
          </div>

          <div className="space-y-2.5">
            {history.slice(0, 8).map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[#0B0C12] border border-slate-800 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-orange-950/60 text-orange-300 border border-orange-500/30">
                      {item.category}
                    </span>
                    <span className="text-xs font-bold text-white">{item.subject}</span>
                  </div>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                      item.deliveryStatus === 'emailed'
                        ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/30'
                        : 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30'
                    }`}
                  >
                    {item.deliveryStatus === 'emailed' ? 'Emailed to Support' : 'Saved on Server'}
                  </span>
                </div>
                <p className="text-xs text-slate-300 line-clamp-2">{item.message}</p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono-num">
                  <span>{new Date(item.createdAt).toLocaleString()}</span>
                  {item.rating ? <span>Rating: {item.rating}/5</span> : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
