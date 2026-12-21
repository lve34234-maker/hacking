import React from 'react';
import { Check } from 'lucide-react';
import { LabId, UserProgress } from '../types';
import { TerminalLab } from './labs/TerminalLab';
import { SqlInjectionLab } from './labs/SqlInjectionLab';
import { XssSandboxLab } from './labs/XssSandboxLab';
import { PasswordHashLab } from './labs/PasswordHashLab';
import { CryptoCtfLab } from './labs/CryptoCtfLab';
import { HttpInspectorLab } from './labs/HttpInspectorLab';

interface LabsViewProps {
  activeLab: LabId;
  onSelectLab: (labId: LabId) => void;
  progress: UserProgress;
  onCompleteLab: (labId: LabId) => void;
  onSolveCtf: (puzzleId: string) => void;
}

const LAB_LIST: { id: LabId; label: string; desc: string }[] = [
  { id: 'terminal', label: '리눅스 정찰 터미널', desc: 'ls, grep, dig, nmap 시뮬레이션' },
  { id: 'sqli', label: 'SQL 인젝션 랩', desc: '문자열 연결 vs Prepared Statement' },
  { id: 'xss', label: 'XSS 샌드박스', desc: 'HTML 이스케이프 및 CSP 방어' },
  { id: 'password', label: '패스워드·해시 분석', desc: '엔트로피와 SHA-256 솔트' },
  { id: 'crypto', label: '인코딩·암호 CTF', desc: 'Base64, Hex, ROT13 해독' },
  { id: 'http', label: 'HTTP 헤더 점검', desc: '보안 응답 헤더 하드닝' },
];

export function LabsView({
  activeLab,
  onSelectLab,
  progress,
  onCompleteLab,
  onSolveCtf,
}: LabsViewProps) {
  const currentMeta = LAB_LIST.find((l) => l.id === activeLab) || LAB_LIST[0];

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 pb-20 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E293B] pb-5">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold text-[#F8FAFC]">안전한 브라우저 실습 랩</h1>
          <p className="text-sm text-[#94A3B8]">
            모든 공격·방어 실험은 외부 네트워크 요청 없이 현재 브라우저 메모리 안에서만 격리 실행됩니다.
          </p>
        </div>
        <span className="text-sm text-[#38BDF8] tabular-nums font-medium">
          완료한 실습 {progress.completedLabs.length} / {LAB_LIST.length}
        </span>
      </div>

      {/* Lab Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {LAB_LIST.map((lab) => {
          const active = lab.id === activeLab;
          const done = progress.completedLabs.includes(lab.id);
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => onSelectLab(lab.id)}
              className={`p-3 rounded-xl border text-left transition-colors space-y-1 ${
                active
                  ? 'bg-[#172033] border-[#0EA5E9] text-[#F8FAFC]'
                  : 'bg-[#111827] border-[#1E293B] text-[#94A3B8] hover:border-[#334155] hover:text-[#E2E8F0]'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-xs font-semibold truncate">{lab.label}</span>
                {done && <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0" />}
              </div>
              <p className="text-[11px] text-[#64748B] truncate">{lab.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Active Lab Heading */}
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-[#F8FAFC]">{currentMeta.label}</h2>
        <p className="text-xs text-[#94A3B8]">{currentMeta.desc}</p>
      </div>

      {/* Active Lab Sandbox */}
      {activeLab === 'terminal' && (
        <TerminalLab
          isCompleted={progress.completedLabs.includes('terminal')}
          onComplete={() => onCompleteLab('terminal')}
        />
      )}
      {activeLab === 'sqli' && (
        <SqlInjectionLab
          isCompleted={progress.completedLabs.includes('sqli')}
          onComplete={() => onCompleteLab('sqli')}
        />
      )}
      {activeLab === 'xss' && (
        <XssSandboxLab
          isCompleted={progress.completedLabs.includes('xss')}
          onComplete={() => onCompleteLab('xss')}
        />
      )}
      {activeLab === 'password' && (
        <PasswordHashLab
          isCompleted={progress.completedLabs.includes('password')}
          onComplete={() => onCompleteLab('password')}
        />
      )}
      {activeLab === 'crypto' && (
        <CryptoCtfLab
          solvedPuzzles={progress.solvedCtfPuzzles}
          onSolvePuzzle={onSolveCtf}
          isCompleted={progress.completedLabs.includes('crypto')}
          onComplete={() => onCompleteLab('crypto')}
        />
      )}
      {activeLab === 'http' && (
        <HttpInspectorLab
          isCompleted={progress.completedLabs.includes('http')}
          onComplete={() => onCompleteLab('http')}
        />
      )}
    </div>
  );
}
