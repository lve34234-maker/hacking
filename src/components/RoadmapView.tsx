import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, ArrowLeft, BookOpen } from 'lucide-react';
import { ROADMAP_STAGES } from '../data/curriculum';
import { LabId, UserProgress } from '../types';

interface RoadmapViewProps {
  selectedStageId: string;
  onSelectStage: (stageId: string) => void;
  progress: UserProgress;
  onToggleLesson: (lessonId: string) => void;
  onOpenLab: (labId: LabId) => void;
}

export function RoadmapView({
  selectedStageId,
  onSelectStage,
  progress,
  onToggleLesson,
  onOpenLab,
}: RoadmapViewProps) {
  const stage =
    ROADMAP_STAGES.find((s) => s.id === selectedStageId) || ROADMAP_STAGES[0];
  const [lessonIndex, setLessonIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  useEffect(() => {
    setLessonIndex(0);
    setSelectedAnswer(null);
  }, [stage.id]);

  const lesson = stage.lessons[lessonIndex] || stage.lessons[0];
  const isCompleted = progress.completedLessons.includes(lesson.id);
  const stageIdx = ROADMAP_STAGES.findIndex((s) => s.id === stage.id);

  const handleLessonSelect = (idx: number) => {
    setLessonIndex(idx);
    setSelectedAnswer(null);
  };

  const handleNext = () => {
    if (lessonIndex < stage.lessons.length - 1) {
      handleLessonSelect(lessonIndex + 1);
    } else if (stageIdx < ROADMAP_STAGES.length - 1) {
      onSelectStage(ROADMAP_STAGES[stageIdx + 1].id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    if (lessonIndex > 0) {
      handleLessonSelect(lessonIndex - 1);
    } else if (stageIdx > 0) {
      onSelectStage(ROADMAP_STAGES[stageIdx - 1].id);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#F8FAFC]">정규 학습 로드맵</h1>
            <p className="text-sm text-[#94A3B8]">
              01단계 입문부터 06단계 보고서 작성까지 순서대로 학습합니다.
            </p>
          </div>

          <nav aria-label="로드맵 단계" className="border border-[#1E293B] rounded-xl bg-[#111827] divide-y divide-[#1E293B]">
            {ROADMAP_STAGES.map((st) => {
              const active = st.id === stage.id;
              const done = st.lessons.filter((l) =>
                progress.completedLessons.includes(l.id)
              ).length;
              return (
                <div key={st.id} className="p-4 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectStage(st.id)}
                    className="w-full text-left flex items-center justify-between gap-3"
                  >
                    <span
                      className={`text-sm font-semibold ${
                        active ? 'text-[#38BDF8]' : 'text-[#E2E8F0] hover:text-white'
                      }`}
                    >
                      {st.number}. {st.title}
                    </span>
                    <span className="text-xs text-[#64748B] tabular-nums shrink-0">
                      {done}/{st.lessons.length}
                    </span>
                  </button>

                  {active && (
                    <ul className="space-y-1 pl-2 pt-1">
                      {st.lessons.map((l, idx) => {
                        const lDone = progress.completedLessons.includes(l.id);
                        const lActive = idx === lessonIndex;
                        return (
                          <li key={l.id}>
                            <button
                              type="button"
                              onClick={() => handleLessonSelect(idx)}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors ${
                                lActive
                                  ? 'bg-[#172033] text-[#F8FAFC] font-medium'
                                  : 'text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-[#0B1120]'
                              }`}
                            >
                              <span className="truncate">{l.title}</span>
                              {lDone && (
                                <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* Lesson Content */}
        <article className="lg:col-span-8 space-y-8">
          {/* Stage Context */}
          <div className="p-6 bg-[#111827] border border-[#1E293B] rounded-xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
              <span>{stage.number}단계</span>
              <span aria-hidden="true">·</span>
              <span>{stage.level}</span>
              <span aria-hidden="true">·</span>
              <span>레슨 예상 {lesson.duration}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC]">{lesson.title}</h2>
            <p className="text-base text-[#CBD5E1] leading-relaxed">{lesson.summary}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onToggleLesson(lesson.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'bg-[#10B981]/20 text-[#6EE7B7] border border-[#10B981]/50'
                    : 'bg-[#0EA5E9] text-[#04101B] hover:bg-[#38BDF8]'
                }`}
              >
                <Check className="w-4 h-4" />
                {isCompleted ? '학습 완료됨' : '이 레슨 완료 표시'}
              </button>
              {lesson.relatedLabId && (
                <button
                  type="button"
                  onClick={() => onOpenLab(lesson.relatedLabId!)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#E2E8F0] bg-[#1E293B] hover:bg-[#334155] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#38BDF8]" />
                  관련 실습 랩 열기
                </button>
              )}
            </div>
          </div>

          {/* Key Points */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold text-[#F8FAFC]">핵심 원리 정리</h3>
            <ul className="space-y-3 border-t border-[#1E293B] pt-4">
              {lesson.keyPoints.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[15px] text-[#CBD5E1] leading-relaxed"
                >
                  <span className="font-mono text-xs text-[#38BDF8] mt-1 shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Step-by-Step Procedure */}
          <section className="space-y-4">
            <h3 className="text-lg font-semibold text-[#F8FAFC]">실전 수행 및 점검 절차</h3>
            <div className="divide-y divide-[#1E293B] border border-[#1E293B] rounded-xl bg-[#111827]">
              {lesson.procedure.map((item) => (
                <div key={item.step} className="p-5 space-y-1.5">
                  <p className="text-sm font-semibold text-[#F8FAFC]">{item.step}</p>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Code Example Comparison */}
          {lesson.codeExample && (
            <section className="space-y-4">
              <h3 className="text-lg font-semibold text-[#F8FAFC]">
                {lesson.codeExample.title}
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {lesson.codeExample.vulnerableCode && (
                  <div className="border border-[#7F1D1D]/60 bg-[#070C17] rounded-xl overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#450A0A]/40 border-b border-[#7F1D1D]/40 text-xs font-medium text-[#FCA5A5]">
                      {lesson.codeExample.vulnerableLabel || '취약한 예시'}
                    </div>
                    <pre className="p-4 text-xs sm:text-[13px] font-mono text-[#E2E8F0] overflow-x-auto lab-scroll leading-relaxed">
                      {lesson.codeExample.vulnerableCode}
                    </pre>
                  </div>
                )}
                <div className="border border-[#1E293B] bg-[#070C17] rounded-xl overflow-hidden">
                  <div className="px-4 py-2.5 bg-[#0F172A] border-b border-[#1E293B] text-xs font-medium text-[#6EE7B7]">
                    {lesson.codeExample.secureLabel}
                  </div>
                  <pre className="p-4 text-xs sm:text-[13px] font-mono text-[#E2E8F0] overflow-x-auto lab-scroll leading-relaxed">
                    {lesson.codeExample.secureCode}
                  </pre>
                </div>
              </div>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                {lesson.codeExample.explanation}
              </p>
            </section>
          )}

          {/* Defense Tips */}
          <section className="p-6 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
            <h3 className="text-base font-semibold text-[#F8FAFC]">방어 및 보안 강화 권고</h3>
            <ul className="space-y-2 text-sm text-[#CBD5E1] leading-relaxed">
              {lesson.defenseTips.map((tip, idx) => (
                <li key={idx}>· {tip}</li>
              ))}
            </ul>
          </section>

          {/* Mini Check Question */}
          <section className="p-6 bg-[#111827] border border-[#1E293B] rounded-xl space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#38BDF8]">이해도 확인 문제</p>
              <h3 className="text-base font-semibold text-[#F8FAFC]">
                {lesson.check.question}
              </h3>
            </div>
            <div className="space-y-2.5">
              {lesson.check.options.map((opt, idx) => {
                const picked = selectedAnswer === idx;
                const isCorrect = idx === lesson.check.correctIndex;
                let style = 'bg-[#0B1120] border-[#1E293B] text-[#CBD5E1] hover:border-[#38BDF8]/60';
                if (selectedAnswer !== null) {
                  if (isCorrect) {
                    style = 'bg-[#10B981]/15 border-[#10B981] text-[#6EE7B7]';
                  } else if (picked && !isCorrect) {
                    style = 'bg-[#DC2626]/15 border-[#DC2626] text-[#FCA5A5]';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedAnswer(idx)}
                    className={`w-full text-left px-4 py-3 text-sm border rounded-lg transition-colors ${style}`}
                  >
                    {idx + 1}. {opt}
                  </button>
                );
              })}
            </div>
            {selectedAnswer !== null && (
              <p className="text-sm text-[#CBD5E1] leading-relaxed pt-2 border-t border-[#1E293B]">
                <span className={selectedAnswer === lesson.check.correctIndex ? 'text-[#34D399] font-semibold' : 'text-[#FCA5A5] font-semibold'}>
                  {selectedAnswer === lesson.check.correctIndex ? '정답: ' : '오답 안내: '}
                </span>
                {lesson.check.explanation}
              </p>
            )}
          </section>

          {/* Bottom Prev/Next Navigation */}
          <div className="flex items-center justify-between pt-4 border-t border-[#1E293B]">
            <button
              type="button"
              onClick={handlePrev}
              disabled={stageIdx === 0 && lessonIndex === 0}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm text-[#CBD5E1] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              이전 레슨
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={
                stageIdx === ROADMAP_STAGES.length - 1 &&
                lessonIndex === stage.lessons.length - 1
              }
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#04101B] bg-[#0EA5E9] hover:bg-[#38BDF8] rounded-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors whitespace-nowrap shrink-0"
            >
              다음 레슨
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}
