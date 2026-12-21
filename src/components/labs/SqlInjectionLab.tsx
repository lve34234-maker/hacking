import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface SqlInjectionLabProps {
  onComplete: () => void;
  isCompleted: boolean;
}

interface MockUser {
  id: number;
  username: string;
  role: string;
  note: string;
}

const MOCK_USERS: MockUser[] = [
  { id: 1, username: 'admin', role: '관리자', note: '전체 시스템 설정 권한' },
  { id: 2, username: 'minsu', role: '일반 회원', note: '본인 주문 내역만 조회' },
  { id: 3, username: 'jiyeon', role: '일반 회원', note: '본인 주문 내역만 조회' },
];

const PAYLOAD_PRESETS = [
  { label: '정상 로그인', username: 'minsu', desc: '일반 계정명 입력' },
  { label: "항상 참 조건 (' OR '1'='1)", username: "' OR '1'='1", desc: '가장 고전적인 인증 우회 패턴' },
  { label: "주석 처리 (admin'--)", username: "admin'--", desc: '뒤의 비밀번호 조건 무력화 시도' },
];

export function SqlInjectionLab({ onComplete, isCompleted }: SqlInjectionLabProps) {
  const [username, setUsername] = useState('minsu');
  const [password, setPassword] = useState('demo1234');
  const [mode, setMode] = useState<'vulnerable' | 'secure'>('vulnerable');
  const [testedPayload, setTestedPayload] = useState(false);
  const [testedSecure, setTestedSecure] = useState(false);

  const normalized = username.toLowerCase();
  const isOrBypass =
    /['"]\s*or\s+['"]?1['"]?\s*=\s*['"]?1/.test(normalized) ||
    /['"]\s*or\s+true/.test(normalized);
  const isCommentBypass = /['"]\s*--/.test(normalized) && normalized.includes('admin');

  const isInjected = mode === 'vulnerable' && (isOrBypass || isCommentBypass);

  let matchedRows: MockUser[] = [];
  if (mode === 'vulnerable') {
    if (isOrBypass) {
      matchedRows = MOCK_USERS;
    } else if (isCommentBypass) {
      matchedRows = MOCK_USERS.filter((u) => u.username === 'admin');
    } else if (username === 'minsu' && password === 'demo1234') {
      matchedRows = MOCK_USERS.filter((u) => u.username === 'minsu');
    }
  } else {
    if (username === 'minsu' && password === 'demo1234') {
      matchedRows = MOCK_USERS.filter((u) => u.username === 'minsu');
    }
  }

  const handleModeSwitch = (next: 'vulnerable' | 'secure') => {
    setMode(next);
    if (next === 'secure' && (isOrBypass || isCommentBypass)) {
      setTestedSecure(true);
      if (testedPayload) onComplete();
    }
  };

  const handleApplyPreset = (val: string) => {
    setUsername(val);
    if (val !== 'minsu') {
      setTestedPayload(true);
      if (mode === 'secure') {
        setTestedSecure(true);
        onComplete();
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-[#111827] border border-[#1E293B] rounded-xl p-6 space-y-6">
        {/* Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#1E293B]">
          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC]">SQL 쿼리 실행 시뮬레이터</h3>
            <p className="text-xs text-[#94A3B8] mt-1">
              동일한 입력값이 문자열 연결 쿼리와 Prepared Statement에서 어떻게 다르게 해석되는지 비교합니다.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#0B1120] border border-[#1E293B] rounded-lg">
            <button
              type="button"
              onClick={() => handleModeSwitch('vulnerable')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'vulnerable'
                  ? 'bg-[#DC2626]/20 text-[#FCA5A5]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              취약한 방식
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('secure')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === 'secure'
                  ? 'bg-[#10B981]/20 text-[#6EE7B7]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              방어 모드 (Prepared)
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">아이디 (username)</span>
            <input
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                if (e.target.value.includes("'") || e.target.value.includes('--')) {
                  setTestedPayload(true);
                  if (mode === 'secure') {
                    setTestedSecure(true);
                    onComplete();
                  }
                }
              }}
              className="w-full px-3 py-2 text-sm font-mono bg-[#0B1120] border border-[#334155] rounded-lg text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">비밀번호 (password)</span>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono bg-[#0B1120] border border-[#334155] rounded-lg text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
            />
          </label>
        </div>

        {/* Presets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#64748B]">테스트 예시:</span>
          {PAYLOAD_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => handleApplyPreset(preset.username)}
              className="px-3 py-1.5 text-xs text-[#CBD5E1] bg-[#0B1120] border border-[#1E293B] hover:border-[#38BDF8] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Generated Query */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#94A3B8]">실제 DB 엔진으로 전달되는 구문</span>
            <span className={mode === 'secure' ? 'text-[#34D399]' : 'text-[#FCA5A5]'}>
              {mode === 'secure' ? '구문과 데이터 완전 분리됨' : '문자열이 그대로 SQL 문법에 합쳐짐'}
            </span>
          </div>
          <div className="p-4 bg-[#070C17] border border-[#1E293B] rounded-lg font-mono text-[13px] overflow-x-auto lab-scroll leading-relaxed">
            {mode === 'vulnerable' ? (
              <div>
                <span className="text-[#94A3B8]">SELECT id, username, role FROM users WHERE username = &apos;</span>
                <span className={isInjected ? 'text-[#FCA5A5] font-semibold' : 'text-[#38BDF8]'}>
                  {username}
                </span>
                <span className={isCommentBypass ? 'text-[#475569] line-through' : 'text-[#94A3B8]'}>
                  &apos; AND password = &apos;{password}&apos;;
                </span>
              </div>
            ) : (
              <div className="space-y-1.5">
                <div className="text-[#6EE7B7]">
                  SELECT id, username, role FROM users WHERE username = ? AND password_hash = ?;
                </div>
                <div className="text-xs text-[#94A3B8]">
                  바인드 파라미터: [<span className="text-[#38BDF8]">&quot;{username}&quot;</span>,{' '}
                  <span className="text-[#38BDF8]">&quot;{password}&quot;</span>]
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Simulated Result */}
        <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0B1120] space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            {isInjected ? (
              <>
                <AlertTriangle className="w-4 h-4 text-[#F87171]" />
                <span className="text-[#FCA5A5]">
                  경고: SQL 인젝션으로 인증이 우회되었습니다 ({matchedRows.length}행 반환)
                </span>
              </>
            ) : matchedRows.length > 0 ? (
              <>
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span className="text-[#6EE7B7]">정상 로그인 성공 (minsu)</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-[#CBD5E1]">
                  {mode === 'secure' && (isOrBypass || isCommentBypass)
                    ? '방어 성공: 입력값이 일반 문자열 아이디로 취급되어 로그인 거부됨'
                    : '조회 결과 없음 (아이디 또는 비밀번호 불일치)'}
                </span>
              </>
            )}
          </div>

          {matchedRows.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[#1E293B] text-[#64748B]">
                    <th className="py-2 pr-4 font-medium">ID</th>
                    <th className="py-2 pr-4 font-medium">계정명</th>
                    <th className="py-2 pr-4 font-medium">역할</th>
                    <th className="py-2 font-medium">설명</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1E293B]/60 text-[#E2E8F0]">
                  {matchedRows.map((row) => (
                    <tr key={row.id}>
                      <td className="py-2 pr-4 font-mono">{row.id}</td>
                      <td className="py-2 pr-4 font-mono">{row.username}</td>
                      <td className="py-2 pr-4">{row.role}</td>
                      <td className="py-2 text-[#94A3B8]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Right Explanation Deck */}
      <div className="lg:col-span-4 space-y-5">
        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
          <h3 className="text-base font-semibold text-[#F8FAFC]">왜 이런 일이 생기나요?</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            취약한 서버는 사용자 입력 속의 작은따옴표(<code className="text-[#FCA5A5]">&apos;</code>)를 단순 글자가 아니라 SQL 문법의 끝으로 오해합니다. 그래서 뒤이어 적은 <code className="text-[#FCA5A5]">OR &apos;1&apos;=&apos;1</code>이 진짜 조건문으로 실행됩니다.
          </p>
        </div>

        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
          <h3 className="text-base font-semibold text-[#F8FAFC]">근본 해결 체크</h3>
          <ul className="space-y-2 text-xs text-[#CBD5E1] leading-relaxed">
            <li>· 모든 SQL 조회에 <span className="font-mono text-[#6EE7B7]">?</span> 또는 <span className="font-mono text-[#6EE7B7]">$1</span> 바인드 변수를 사용합니다.</li>
            <li>· DB 오류 스택 트레이스를 사용자 화면에 그대로 노출하지 않습니다.</li>
            <li>· 실습 팁: 인젝션 페이로드를 넣은 뒤 &quot;방어 모드&quot;로 전환해 차단 결과를 확인해 보세요.</li>
          </ul>
          {isCompleted && (
            <p className="text-xs text-[#34D399] pt-2 border-t border-[#1E293B]">
              [완료] 공격 원리와 Prepared Statement 방어를 모두 검증했습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
