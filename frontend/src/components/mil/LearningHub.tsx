'use client';
import React, { useState } from 'react';
import { BookOpen, CheckCircle, HelpCircle, Award, Sparkles, ArrowRight } from 'lucide-react';
import { MILLesson } from '../../types';

const MIL_LESSONS: MILLesson[] = [
  {
    id: 'mil-1',
    title: 'Spotting Health Clickbait & Miracle Claims',
    category: 'Critical Evaluation',
    reading_time: '3 min read',
    summary: 'Learn how sensational headlines use emotional triggers ("Cure Doctors Don\'t Want You To Know") to bypass logical skepticism.',
    full_content: [
      '1. Beware absolute statements like "100% cure" or "Instant reversal". Medical science works in probabilities and clinical trials, rarely absolute miracles.',
      '2. Check for single-study sensationalism. A single cell-culture study in a petri dish does not mean a fruit juice cures human cancer.',
      '3. Look out for monetization motives. Is the article selling the exact supplement it praises?'
    ],
    key_takeaways: [
      'Cell dish studies != human trials',
      'Absolute claims are red flags',
      'Examine financial interest of authors'
    ],
    quiz: [
      {
        question: 'Which of the following headlines is a classic health clickbait red flag?',
        options: [
          '"Randomized trial shows 12% symptom reduction in mild knee pain"',
          '"Secret ancient spice completely eliminates all cancer cells overnight!"',
          '"Cochrane review updates guidelines on dietary fiber and heart health"'
        ],
        correct_index: 1,
        explanation: 'Headlines claiming "secret", "overnight", or "complete elimination of all cancer" bypass scientific rigor to trigger emotional clicks.'
      }
    ]
  },
  {
    id: 'mil-2',
    title: 'Peer-Reviewed Journals vs. Preprints & Blogs',
    category: 'Source Hierarchy',
    reading_time: '4 min read',
    summary: 'Understand the difference between non-peer-reviewed bioRxiv preprints, self-published blogs, and rigorous peer-reviewed literature.',
    full_content: [
      '1. Peer review involves independent experts auditing trial methodology, sample size, statistical power, and conflict of interest.',
      '2. Preprints are preliminary papers uploaded before peer evaluation. They can contain major flaws.',
      '3. Always prioritize Systematic Reviews (e.g. Cochrane) over single observational blog posts.'
    ],
    key_takeaways: [
      'Preprints have NOT been validated by independent experts',
      'Systematic reviews pool multiple trials to eliminate bias',
      'Blog posts are non-authoritative commentary'
    ],
    quiz: [
      {
        question: 'Why should you exercise caution when reading a preprint paper on health remedies?',
        options: [
          'Preprints are written in code',
          'Preprints have not undergone peer review and independent expert methodology validation',
          'Preprints are published only by WHO'
        ],
        correct_index: 1,
        explanation: 'Preprints are uploaded prior to formal peer review, meaning errors or unverified conclusions have not yet been audited by independent scientists.'
      }
    ]
  },
  {
    id: 'mil-3',
    title: 'Logical Fallacies in Wellness Trends',
    category: 'Logical Reasoning',
    reading_time: '4 min read',
    summary: 'Master identifying "Appeal to Nature" and "Post Hoc Ergo Propter Hoc" fallacies commonly exploited in wellness marketing.',
    full_content: [
      '1. Appeal to Nature: Assuming something is safe or effective purely because it is "natural". Arsenic and poisonous mushrooms are natural, yet lethal.',
      '2. Post Hoc Fallacy: Assuming that because symptom relief happened AFTER taking a supplement, the supplement CAUSED the relief.',
      '3. Correlation vs Causation: Co-occurrence of two events does not prove a direct therapeutic link.'
    ],
    key_takeaways: [
      '"Natural" does not automatically mean safe or effective',
      'Anecdotes are not controlled clinical trial data',
      'Correlation is not causation'
    ],
    quiz: [
      {
        question: 'What is the "Appeal to Nature" fallacy in health information?',
        options: [
          'Assuming a remedy is effective because it is tested in a lab',
          'Assuming a substance is automatically safe or therapeutic simply because it is natural',
          'Relying on doctor advice'
        ],
        correct_index: 1,
        explanation: 'The Appeal to Nature fallacy assumes "natural = good/safe", ignoring that many natural substances are toxic and many synthetic medications are life-saving.'
      }
    ]
  }
];

export const LearningHub: React.FC = () => {
  const [selectedLesson, setSelectedLesson] = useState<MILLesson>(MIL_LESSONS[0]);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleSelectLesson = (lesson: MILLesson) => {
    setSelectedLesson(lesson);
    setQuizAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswer = (index: number) => {
    setQuizAnswer(index);
    setShowExplanation(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-sky-400" />
            <h2 className="text-xl font-black text-white">Media & Information Literacy (MIL) Hub</h2>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Master critical health evaluation skills: spot clickbait, read preprints, and identify logical fallacies.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-sky-400" />
          Interactive Micro-Lessons
        </span>
      </div>

      {/* Grid: Lesson Navigation Left, Content & Quiz Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lesson Cards List */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            MIL Curriculum Modules
          </span>
          {MIL_LESSONS.map((lesson) => {
            const isSelected = selectedLesson.id === lesson.id;
            return (
              <button
                key={lesson.id}
                onClick={() => handleSelectLesson(lesson)}
                className={`w-full p-4 rounded-xl border text-left transition-all space-y-2 ${
                  isSelected
                    ? 'bg-sky-500/10 border-sky-500 shadow-glow-cyan'
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                    {lesson.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">{lesson.reading_time}</span>
                </div>

                <h3 className="text-sm font-bold text-white leading-snug">
                  {lesson.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-2">
                  {lesson.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Lesson Reader & Quiz */}
        <div className="lg:col-span-2 space-y-6">
          {/* Main Article Content */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-5">
            <div className="border-b border-slate-800 pb-4 space-y-1">
              <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">
                {selectedLesson.category} Module
              </span>
              <h2 className="text-xl font-bold text-white">
                {selectedLesson.title}
              </h2>
            </div>

            <div className="space-y-3">
              {selectedLesson.full_content.map((paragraph, idx) => (
                <p key={idx} className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4" /> Key Takeaways
              </span>
              <ul className="text-xs text-slate-300 space-y-1 pl-4 list-disc">
                {selectedLesson.key_takeaways.map((t, idx) => (
                  <li key={idx}>{t}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Quiz Module */}
          {selectedLesson.quiz && selectedLesson.quiz.length > 0 && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Award className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Interactive Self-Assessment Quiz</h3>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-semibold text-slate-200">
                  {selectedLesson.quiz[0].question}
                </p>

                <div className="space-y-2">
                  {selectedLesson.quiz[0].options.map((opt, idx) => {
                    const isSelected = quizAnswer === idx;
                    const isCorrect = idx === selectedLesson.quiz[0].correct_index;

                    return (
                      <button
                        key={idx}
                        onClick={() => handleAnswer(idx)}
                        className={`w-full p-3 rounded-xl text-xs font-medium text-left border transition-all ${
                          showExplanation
                            ? isCorrect
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                              : isSelected
                              ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                              : 'bg-slate-950 border-slate-850 text-slate-400'
                            : isSelected
                            ? 'bg-sky-500/20 border-sky-500 text-sky-300'
                            : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {showExplanation && (
                  <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1 animate-fadeIn">
                    <span className="font-bold text-sky-400">Explanation: </span>
                    <span className="text-slate-300">{selectedLesson.quiz[0].explanation}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
