import React, { useState } from 'react';
import { TaskItem, Subject, DailyTaskUsage, StudyProgressState } from '../types';
import { ALL_SUBJECTS, getChaptersForSubject } from '../data/questionBanks';
import { getLocalDateKey } from '../utils/storage';
import {
  Plus,
  CheckCircle2,
  Circle,
  Trash2,
  Calendar,
  Filter,
  CheckSquare,
  AlertTriangle,
  Clock,
  X,
  Shield,
  RotateCcw,
} from 'lucide-react';

interface TaskPageProps {
  tasks: TaskItem[];
  dailyTaskUsage: DailyTaskUsage;
  dailyTaskLimit: number;
  studyProgress?: StudyProgressState;
  onAddTask: (
    task: Omit<TaskItem, 'id' | 'completed' | 'xpAwarded' | 'createdAt' | 'createdDateKey'>
  ) => { ok: boolean; error?: string };
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onToggleRestDay?: () => void;
  onResetDailyBoard?: () => void;
}

export const TaskPage: React.FC<TaskPageProps> = ({
  tasks,
  dailyTaskUsage,
  dailyTaskLimit,
  studyProgress,
  onAddTask,
  onToggleTask,
  onDeleteTask,
  onToggleRestDay,
  onResetDailyBoard,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [limitError, setLimitError] = useState<string | null>(null);
  const [filterSubject, setFilterSubject] = useState<'All' | Subject>('All');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'completed'>('all');
  const [confirmBoardReset, setConfirmBoardReset] = useState(false);

  const todayKey = getLocalDateKey();
  const isTodayStudied = Boolean(studyProgress?.activeStudyDates.includes(todayKey));
  const isTodayRestDay = Boolean(studyProgress?.restDayDates.includes(todayKey));
  const permanentTasksCount = studyProgress?.completedTaskHistory.length || 0;
  const chaptersTrackedCount = studyProgress?.completedChapters.length || 0;

  // Form states
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState<Subject | 'General'>('Physics');
  const [chapter, setChapter] = useState('');
  const [description, setDescription] = useState('');
  const [targetDate, setTargetDate] = useState(() => getLocalDateKey());

  const createdTodayCount = dailyTaskUsage.createdCount;
  const isLimitReached = createdTodayCount >= dailyTaskLimit;
  const remainingToday = Math.max(0, dailyTaskLimit - createdTodayCount);
  const usagePercent = Math.min(100, Math.round((createdTodayCount / Math.max(1, dailyTaskLimit)) * 100));

  const openAddModal = () => {
    if (isLimitReached) {
      setLimitError('Daily task limit reached. You can add new tasks tomorrow.');
      return;
    }
    setLimitError(null);
    setTargetDate(getLocalDateKey());
    setShowAddModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (isLimitReached) {
      setLimitError('Daily task limit reached. You can add new tasks tomorrow.');
      setShowAddModal(false);
      return;
    }

    const result = onAddTask({
      title: title.trim(),
      subject: subject === 'General' ? undefined : (subject as Subject),
      chapter: chapter.trim() || undefined,
      description: description.trim() || undefined,
      targetDate: targetDate || undefined,
    });

    if (!result.ok) {
      setLimitError(result.error || 'Daily task limit reached. You can add new tasks tomorrow.');
      setShowAddModal(false);
      return;
    }

    // Reset and close
    setTitle('');
    setDescription('');
    setChapter('');
    setLimitError(null);
    setShowAddModal(false);
  };

  const filteredTasks = tasks.filter((task) => {
    if (filterSubject !== 'All' && task.subject !== filterSubject) return false;
    if (filterStatus === 'pending' && task.completed) return false;
    if (filterStatus === 'completed' && !task.completed) return false;
    return true;
  });

  const availableChapters =
    subject && subject !== 'General' ? getChaptersForSubject(subject as Subject) : [];

  return (
    <div className="space-y-6 pb-20 md:pb-8 max-w-4xl mx-auto px-4 pt-4 md:pt-6">
      {/* Header with Title and Add Button */}
      <div
        data-tour="task-board-header"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-[#10121A] border border-slate-800 rounded-2xl"
      >
        <div>
          <div className="flex items-center gap-2">
            <CheckSquare className="w-6 h-6 text-orange-500" />
            <h1 className="text-xl md:text-2xl font-black font-ninja text-white">
              Shinobi Task Board
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete daily JEE study tasks to forge discipline. Each completed task awards{' '}
            <strong className="text-orange-400 font-mono-num">+200 XP</strong> towards your rank.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          disabled={isLimitReached}
          aria-disabled={isLimitReached}
          title={
            isLimitReached
              ? 'Daily task limit reached. You can add new tasks tomorrow.'
              : `Add Study Task (${remainingToday} remaining today)`
          }
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all min-h-[44px] ${
            isLimitReached
              ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed opacity-65'
              : 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg shadow-orange-600/30 hover:opacity-95'
          }`}
        >
          <Plus className="w-4 h-4" />
          <span>{isLimitReached ? 'Daily Limit Reached (8/8)' : 'Add Study Task'}</span>
        </button>
      </div>

      {/* Daily Task Quota & Tracking Card */}
      <div className="p-4 sm:p-5 bg-[#10121A] border border-slate-800 rounded-2xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Today&apos;s Task Quota
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-md text-xs font-bold font-mono-num border ${
                isLimitReached
                  ? 'bg-rose-950/60 text-rose-300 border-rose-500/40'
                  : 'bg-orange-950/50 text-orange-300 border-orange-500/30'
              }`}
            >
              {createdTodayCount}/{dailyTaskLimit} tasks created
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span className="font-mono-num">
              {isLimitReached ? '0 remaining today' : `${remainingToday} slots left today`}
            </span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-400" />
              Resets at midnight ({dailyTaskUsage.dateKey})
            </span>
          </div>
        </div>

        <div className="w-full h-2.5 bg-[#0B0C12] rounded-full overflow-hidden border border-slate-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              isLimitReached
                ? 'bg-gradient-to-r from-rose-600 to-red-500'
                : createdTodayCount >= dailyTaskLimit - 2
                ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                : 'bg-gradient-to-r from-orange-500 to-red-500'
            }`}
            style={{ width: `${usagePercent}%` }}
          />
        </div>

        {(isLimitReached || limitError) && (
          <div
            role="alert"
            className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-start gap-2.5 text-xs text-rose-200"
          >
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-rose-200">
                Daily task limit reached. You can add new tasks tomorrow.
              </div>
              <div className="text-[11px] text-rose-300/80 mt-0.5">
                Deleting existing tasks will not restore today&apos;s slots. Your limit resets automatically at 12:00 AM local time.
              </div>
            </div>
          </div>
        )}

        {/* Permanent Progress & Rest Day Protection Strip */}
        <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-300">
            <span className="font-mono-num">
              All-Time Tasks Done: <strong className="text-emerald-400">{permanentTasksCount}</strong>
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono-num">
              Chapters Practiced: <strong className="text-cyan-400">{chaptersTrackedCount}</strong>
            </span>
            <span className="text-slate-400 hidden sm:inline">
              (Protected permanently — Rest Days never reset progress or Lifetime XP)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onToggleRestDay && (
              <button
                type="button"
                onClick={onToggleRestDay}
                disabled={isTodayStudied}
                title={
                  isTodayStudied
                    ? 'You already studied today, so your streak is secured!'
                    : 'Mark today as a planned Rest Day — keeps streak & lifetime progress intact'
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-colors ${
                  isTodayStudied
                    ? 'bg-emerald-950/40 border-emerald-700/40 text-emerald-300 cursor-default'
                    : isTodayRestDay
                    ? 'bg-teal-950/60 border-teal-500/60 text-teal-300 hover:bg-teal-900/60'
                    : 'bg-[#141624] border-slate-700 text-slate-300 hover:border-teal-500/60 hover:text-teal-300'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>
                  {isTodayStudied
                    ? 'Studied Today ✓'
                    : isTodayRestDay
                    ? 'Rest Day Active (Undo)'
                    : 'Take Rest Day Today'}
                </span>
              </button>
            )}

            {onResetDailyBoard && tasks.length > 0 && (
              confirmBoardReset ? (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmBoardReset(false);
                      onResetDailyBoard();
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-[11px] font-bold bg-orange-600 hover:bg-orange-500 text-white"
                  >
                    Confirm Clear List
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmBoardReset(false)}
                    className="px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-800 text-slate-300"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmBoardReset(true)}
                  title="Clear current task list without erasing Lifetime XP or Permanent Task Archive"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#141624] border border-slate-700 text-slate-300 hover:border-orange-500/50 hover:text-orange-300"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Clear Today&apos;s Board</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        {/* Status Filter */}
        <div className="flex items-center gap-1 p-1 bg-[#12141F] rounded-xl border border-slate-800">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterStatus === 'all'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => setFilterStatus('pending')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterStatus === 'pending'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Pending ({tasks.filter((t) => !t.completed).length})
          </button>
          <button
            onClick={() => setFilterStatus('completed')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              filterStatus === 'completed'
                ? 'bg-orange-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Done ({tasks.filter((t) => t.completed).length})
          </button>
        </div>

        {/* Subject Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <button
            onClick={() => setFilterSubject('All')}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              filterSubject === 'All'
                ? 'bg-slate-700 text-white'
                : 'text-slate-400 hover:text-slate-200 bg-[#12141F]'
            }`}
          >
            All Subjects
          </button>
          {ALL_SUBJECTS.map((sub) => (
            <button
              key={sub}
              onClick={() => setFilterSubject(sub)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                filterSubject === sub
                  ? 'bg-orange-600/80 text-white'
                  : 'text-slate-400 hover:text-slate-200 bg-[#12141F]'
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="p-8 bg-[#10121A] border border-dashed border-slate-800 rounded-2xl text-center space-y-3">
            <CheckSquare className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-300">No tasks in this view</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Create a targeted study task for Physics, Chemistry, or Math to advance your preparation.
            </p>
            <button
              type="button"
              onClick={openAddModal}
              disabled={isLimitReached}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
                isLimitReached
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-orange-600 text-white hover:bg-orange-500'
              }`}
            >
              {isLimitReached ? 'Daily Limit Reached (8/8)' : '+ Create Task'}
            </button>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`p-4 rounded-xl border transition-all flex items-start justify-between gap-4 ${
                task.completed
                  ? 'bg-[#10121A]/70 border-slate-800/60 opacity-80'
                  : 'bg-[#131522] border-slate-800 hover:border-slate-700 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  onClick={() => onToggleTask(task.id)}
                  className="mt-0.5 focus:outline-none transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center -ml-2.5 -mt-2"
                  aria-label={task.completed ? 'Mark task as incomplete' : 'Complete task for 200 XP'}
                >
                  {task.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-500 hover:text-emerald-400" />
                  )}
                </button>

                <div className="space-y-1">
                  <div
                    className={`text-sm md:text-base font-semibold ${
                      task.completed ? 'line-through text-slate-400' : 'text-slate-100'
                    }`}
                  >
                    {task.title}
                  </div>

                  {task.description && (
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {task.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-400">
                    {task.subject && (
                      <span className="font-semibold text-orange-400">
                        {task.subject}
                      </span>
                    )}
                    {task.chapter && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{task.chapter}</span>
                      </>
                    )}
                    {task.targetDate && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="flex items-center gap-1 font-mono-num">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          {task.targetDate}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => onToggleTask(task.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all min-h-[36px] ${
                    task.completed
                      ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40'
                      : 'bg-orange-600/20 text-orange-400 hover:bg-orange-600 hover:text-white border border-orange-500/30'
                  }`}
                >
                  {task.completed ? '✓ +200 XP' : 'Complete'}
                </button>

                <button
                  onClick={() => onDeleteTask(task.id)}
                  className="p-2 text-slate-400 hover:text-red-400 transition-colors rounded-lg hover:bg-slate-800"
                  title="Delete Task"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Task Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#12141F] border border-slate-700 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-orange-500" />
                <h3 className="font-ninja text-lg font-bold text-white">Add New Study Task</h3>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Task Name / Objective *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Practice 25 Gravitation Kepler Law problems"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value as Subject | 'General');
                      setChapter('');
                    }}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-orange-500"
                  >
                    <option value="General">General Study</option>
                    {ALL_SUBJECTS.map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Target Date
                  </label>
                  <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-orange-500"
                  >
                  </input>
                </div>
              </div>

              {subject !== 'General' && availableChapters.length > 0 && (
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Official Chapter (Optional)
                  </label>
                  <select
                    value={chapter}
                    onChange={(e) => setChapter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 focus:outline-none focus:border-orange-500"
                  >
                    <option value="">Select Chapter...</option>
                    {availableChapters.map((ch) => (
                      <option key={ch} value={ch}>
                        {ch}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Description / Specific Problem IDs (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Notes, formula targets, or specific exercise references..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0C12] border border-slate-700 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-orange-500 resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-bold bg-orange-600 text-white hover:bg-orange-500 shadow-md shadow-orange-600/30"
                >
                  Save Task (+200 XP on Done)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
