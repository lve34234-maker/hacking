import React, { useState, useEffect } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface PasswordHashLabProps {
  onComplete: () => void;
  isCompleted: boolean;
}

function estimateEntropy(pw: string): { bits: number; charsetSize: number } {
  if (!pw) return { bits: 0, charsetSize: 0 };
  let charsetSize = 0;
  if (/[a-z]/.test(pw)) charsetSize += 26;
  if (/[A-Z]/.test(pw)) charsetSize += 26;
  if (/[0-9]/.test(pw)) charsetSize += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) charsetSize += 32;
  const bits = pw.length * Math.log2(Math.max(charsetSize, 1));
  return { bits: Math.round(bits * 10) / 10, charsetSize };
}

function formatCrackTime(bits: number, guessesPerSecond: number): string {
  if (bits <= 0) return '즉시';
  const totalGuesses = Math.pow(2, bits) / 2;
  const seconds = totalGuesses / guessesPerSecond;
  if (seconds < 1) return '1초 미만';
  if (seconds < 60) return `${Math.round(seconds)}초`;
  if (seconds < 3600) return `${Math.round(seconds / 60)}분`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)}시간`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)}일`;
  const years = seconds / 31536000;
  if (years < 1000) return `${Math.round(years)}년`;
  if (years < 1_000_000) return `${(years / 1000).toFixed(1)}천 년`;
  if (years < 1_000_000_000) return `${(years / 1_000_000).toFixed(1)}백만 년`;
  return '수십억 년 이상';
}

export function PasswordHashLab({ onComplete, isCompleted }: PasswordHashLabProps) {
  const [password, setPassword] = useState('Summer2024!');
  const [salt, setSalt] = useState('s9Kp#4mQ2z');
  const [useSalt, setUseSalt] = useState(true);
  const [digest, setDigest] = useState('');

  const { bits, charsetSize } = estimateEntropy(password);

  useEffect(() => {
    let active = true;
    async function computeHash() {
      const material = useSalt ? `${salt}:${password}` : password;
      if (window.crypto?.subtle) {
        const encoded = new TextEncoder().encode(material);
        const buf = await window.crypto.subtle.digest('SHA-256', encoded);
        const hex = Array.from(new Uint8Array(buf))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
        if (active) setDigest(hex);
      } else {
        if (active) setDigest('(이 브라우저 환경에서는 Web Crypto API를 사용할 수 없습니다)');
      }
    }
    computeHash();
    return () => {
      active = false;
    };
  }, [password, salt, useSalt]);

  useEffect(() => {
    if (bits >= 75 && useSalt) {
      onComplete();
    }
  }, [bits, useSalt, onComplete]);

  const strength =
    bits >= 75
      ? { label: '강함', color: 'text-[#6EE7B7]', bar: 'bg-[#10B981]' }
      : bits >= 50
      ? { label: '보통', color: 'text-[#FCD34D]', bar: 'bg-[#F59E0B]' }
      : { label: '취약', color: 'text-[#FCA5A5]', bar: 'bg-[#EF4444]' };

  const progressPct = Math.min(100, Math.round((bits / 100) * 100));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-[#111827] border border-[#1E293B] rounded-xl p-6 space-y-6">
        <div className="pb-5 border-b border-[#1E293B]">
          <h3 className="text-base font-semibold text-[#F8FAFC]">비밀번호 엔트로피 &amp; SHA-256 해시 실습</h3>
          <p className="text-xs text-[#94A3B8] mt-1">
            모든 계산은 브라우저 안에서만 로컬 수행되며 어디로도 전송되지 않습니다. 엔트로피 75비트 이상 + 솔트 적용 시 실습이 완료됩니다.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">테스트 비밀번호</span>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="예: Pine!River#8429-Cloud"
              className="w-full px-3 py-2 text-sm font-mono bg-[#0B1120] border border-[#334155] rounded-lg text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">사용자별 고유 솔트 (Salt)</span>
            <input
              type="text"
              value={salt}
              disabled={!useSalt}
              onChange={(e) => setSalt(e.target.value)}
              className="w-full px-3 py-2 text-sm font-mono bg-[#0B1120] border border-[#334155] rounded-lg text-[#F8FAFC] disabled:opacity-40 focus:border-[#38BDF8] focus:outline-none"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="inline-flex items-center gap-2 text-xs text-[#CBD5E1] cursor-pointer">
            <input
              type="checkbox"
              checked={useSalt}
              onChange={(e) => setUseSalt(e.target.checked)}
              className="accent-[#0EA5E9] w-4 h-4 rounded"
            />
            <span>솔트(Salt) 결합 후 해시 생성</span>
          </label>
          <button
            type="button"
            onClick={() => setPassword('Pine!River#8429-Cloud')}
            className="text-xs text-[#38BDF8] hover:underline"
          >
            강한 패스프레이즈 예시 넣기
          </button>
        </div>

        {/* Entropy Bar */}
        <div className="p-4 bg-[#0B1120] border border-[#1E293B] rounded-lg space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2">
              {bits >= 75 ? (
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
              ) : (
                <AlertTriangle className="w-4 h-4 text-[#FBBF24]" />
              )}
              <span className={`font-semibold ${strength.color}`}>
                강도: {strength.label}
              </span>
            </div>
            <div className="text-xs text-[#94A3B8] tabular-nums">
              길이 {password.length}자 · 문자 공간 {charsetSize} · 엔트로피{' '}
              <span className="text-[#F8FAFC] font-mono">{bits} bits</span>
            </div>
          </div>
          <div className="h-2 bg-[#1E293B] rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-200 ${strength.bar}`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* SHA-256 Output */}
        <div className="space-y-1.5">
          <span className="text-xs text-[#94A3B8]">실제 SHA-256 해시 결과 (Web Crypto API)</span>
          <div className="p-3.5 bg-[#070C17] border border-[#1E293B] rounded-lg font-mono text-xs text-[#38BDF8] break-all leading-relaxed">
            {digest || '계산 중...'}
          </div>
        </div>

        {/* Crack Time Estimates */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[#1E293B] text-[#64748B]">
                <th className="py-2 pr-4 font-medium">공격 시나리오</th>
                <th className="py-2 pr-4 font-medium">초당 시도 속도</th>
                <th className="py-2 font-medium">평균 해독 추정 시간</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E293B]/60 text-[#E2E8F0]">
              <tr>
                <td className="py-2.5 pr-4">온라인 로그인 제한 (Rate Limit 적용)</td>
                <td className="py-2.5 pr-4 font-mono text-[#94A3B8]">10 / 초</td>
                <td className="py-2.5 text-[#6EE7B7]">{formatCrackTime(bits, 10)}</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4">오프라인 GPU (느린 해시: Argon2id/bcrypt)</td>
                <td className="py-2.5 pr-4 font-mono text-[#94A3B8]">1,000 / 초</td>
                <td className="py-2.5 text-[#38BDF8]">{formatCrackTime(bits, 1000)}</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-4">오프라인 GPU (빠른 해시: 솔트 없는 SHA-256)</td>
                <td className="py-2.5 pr-4 font-mono text-[#94A3B8]">10,000,000,000 / 초</td>
                <td className="py-2.5 text-[#FCA5A5]">{formatCrackTime(bits, 10_000_000_000)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-5">
        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
          <h3 className="text-base font-semibold text-[#F8FAFC]">길이가 복잡함보다 강합니다</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            짧은 특수문자 조합보다 기억하기 쉬운 4~5개 단어 패스프레이즈(16자 이상)가 엔트로피가 훨씬 높습니다.
          </p>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            또한 서버는 빠른 SHA-256 대신 반드시 <span className="font-mono text-[#6EE7B7]">Argon2id</span>나 <span className="font-mono text-[#6EE7B7]">bcrypt</span>를 사용해 DB 유출 시 오프라인 대입 속도를 수백만 배 늦춰야 합니다.
          </p>
          {isCompleted && (
            <p className="text-xs text-[#34D399] pt-2 border-t border-[#1E293B]">
              [완료] 강력한 엔트로피(75비트+)와 솔트 결합을 확인했습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
