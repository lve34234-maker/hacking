import React, { useState } from 'react';
import { Header } from './components/Header';
import { OverviewView } from './components/OverviewView';
import { RoadmapView } from './components/RoadmapView';
import { ToolsView } from './components/ToolsView';
import { LabsView } from './components/LabsView';
import { AssessmentView } from './components/AssessmentView';
import { useProgress } from './hooks/useProgress';
import { LabId, ViewId } from './types';

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('overview');
  const [selectedStageId, setSelectedStageId] = useState<string>('stage-1');
  const [activeLab, setActiveLab] = useState<LabId>('terminal');

  const {
    progress,
    toggleLesson,
    markLabCompleted,
    toggleSetupItem,
    toggleReportItem,
    recordQuizScore,
    markCtfSolved,
    resetProgress,
  } = useProgress();

  const handleOpenStage = (stageId: string) => {
    setSelectedStageId(stageId);
    setActiveView('roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLab = (labId: LabId) => {
    setActiveLab(labId);
    setActiveView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1120] text-[#E2E8F0]">
      <Header activeView={activeView} onNavigate={setActiveView} />

      <main className="flex-1">
        {activeView === 'overview' && (
          <OverviewView
            progress={progress}
            onNavigate={setActiveView}
            onOpenStage={handleOpenStage}
            onOpenLab={handleOpenLab}
          />
        )}

        {activeView === 'roadmap' && (
          <RoadmapView
            selectedStageId={selectedStageId}
            onSelectStage={setSelectedStageId}
            progress={progress}
            onToggleLesson={toggleLesson}
            onOpenLab={handleOpenLab}
          />
        )}

        {activeView === 'tools' && (
          <ToolsView progress={progress} onToggleSetupItem={toggleSetupItem} />
        )}

        {activeView === 'labs' && (
          <LabsView
            activeLab={activeLab}
            onSelectLab={setActiveLab}
            progress={progress}
            onCompleteLab={markLabCompleted}
            onSolveCtf={markCtfSolved}
          />
        )}

        {activeView === 'assessment' && (
          <AssessmentView
            progress={progress}
            onRecordQuizScore={recordQuizScore}
            onToggleReportItem={toggleReportItem}
          />
        )}
      </main>

      <footer className="border-t border-[#1E293B] bg-[#0B1120]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            시큐어패스 · 교육 및 방어 역량 강화를 위한 윤리적 해킹 학습 아카데미
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveView('roadmap')}
              className="hover:text-[#CBD5E1] transition-colors"
            >
              로드맵
            </button>
            <button
              type="button"
              onClick={() => setActiveView('labs')}
              className="hover:text-[#CBD5E1] transition-colors"
            >
              실습 랩
            </button>
            <button
              type="button"
              onClick={resetProgress}
              className="hover:text-[#FCA5A5] transition-colors"
            >
              학습 기록 초기화
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
