import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface XssSandboxLabProps {
  onComplete: () => void;
  isCompleted: boolean;
}

const XSS_PRESETS = [
  { label: '일반 댓글', value: '보안 공부 정말 유익합니다!' },
  { label: '스크립트 태그 시도', value: '<script>alert("cookie")</script>' },
  { label: '이미지 이벤트 시도', value: '<img src=x onerror="alert(1)">' },
];

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function analyzeXssVectors(input: string): string[] {
  const findings: string[] = [];
  if (/<\s*script\b/i.test(input)) {
    findings.push('<script> 태그 실행 벡터 감지');
  }
  if (/\bon\w+\s*=/i.test(input)) {
    findings.push('인라인 이벤트 핸들러(onerror, onclick 등) 감지');
  }
  if (/javascript\s*:/i.test(input)) {
    findings.push('javascript: 의사 프로토콜 링크 감지');
  }
  return findings;
}

export function XssSandboxLab({ onComplete, isCompleted }: XssSandboxLabProps) {
  const [comment, setComment] = useState('<script>alert("cookie")</script>');
  const [defenseEnabled, setDefenseEnabled] = useState(false);

  const vectors = analyzeXssVectors(comment);
  const hasVector = vectors.length > 0;
  const escaped = escapeHtml(comment);

  const handleToggleDefense = (enable: boolean) => {
    setDefenseEnabled(enable);
    if (enable && hasVector) {
      onComplete();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-8 bg-[#111827] border border-[#1E293B] rounded-xl p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#1E293B]">
          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC]">XSS 렌더링 및 이스케이프 시뮬레이터</h3>
            <p className="text-xs text-[#94A3B8] mt-1">
              실제 브라우저는 보호된 상태에서, 입력값이 HTML 이스케이프 및 CSP 유무에 따라 어떻게 파싱되는지 안전하게 시뮬레이션합니다.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#0B1120] border border-[#1E293B] rounded-lg">
            <button
              type="button"
              onClick={() => handleToggleDefense(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                !defenseEnabled
                  ? 'bg-[#DC2626]/20 text-[#FCA5A5]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              이스케이프 해제
            </button>
            <button
              type="button"
              onClick={() => handleToggleDefense(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                defenseEnabled
                  ? 'bg-[#10B981]/20 text-[#6EE7B7]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              이스케이프 + CSP 적용
            </button>
          </div>
        </div>

        <label className="block space-y-2">
          <span className="text-xs font-medium text-[#CBD5E1]">댓글 입력값 (사용자 입력)</span>
          <textarea
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-3 py-2 text-sm font-mono bg-[#0B1120] border border-[#334155] rounded-lg text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none resize-none"
          />
        </label>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#64748B]">예시 페이로드:</span>
          {XSS_PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => setComment(p.value)}
              className="px-3 py-1.5 text-xs text-[#CBD5E1] bg-[#0B1120] border border-[#1E293B] hover:border-[#38BDF8] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Raw HTML Output Comparison */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#94A3B8]">생성되는 HTML 소스</span>
            <span className="font-mono text-[#64748B]">
              {defenseEnabled ? 'HTML Entity 인코딩 완료' : '원본 그대로 삽입됨'}
            </span>
          </div>
          <pre className="p-4 bg-[#070C17] border border-[#1E293B] rounded-lg font-mono text-[13px] overflow-x-auto lab-scroll text-[#E2E8F0]">
            {`<div class="comment">${defenseEnabled ? escaped : comment}</div>`}
          </pre>
        </div>

        {/* Safe Simulated Browser Render */}
        <div className="p-4 rounded-lg border border-[#1E293B] bg-[#0B1120] space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium">
            {!defenseEnabled && hasVector ? (
              <>
                <AlertTriangle className="w-4 h-4 text-[#F87171]" />
                <span className="text-[#FCA5A5]">
                  취약: 브라우저가 스크립트로 해석할 위험이 있습니다
                </span>
              </>
            ) : defenseEnabled && hasVector ? (
              <>
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span className="text-[#6EE7B7]">
                  방어됨: 태그가 일반 텍스트로 안전하게 출력되고 실행이 차단되었습니다
                </span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4 text-[#38BDF8]" />
                <span className="text-[#CBD5E1]">정상 텍스트 출력</span>
              </>
            )}
          </div>

          <div className="p-3 rounded-md bg-[#111827] border border-[#1E293B] text-sm text-[#F1F5F9] font-sans break-all">
            {defenseEnabled ? (
              comment
            ) : hasVector ? (
              <div className="space-y-1.5">
                <p className="text-xs text-[#FCA5A5] font-mono">
                  [격리 시뮬레이션 차단] 감지된 벡터: {vectors.join(' · ')}
                </p>
                <p className="text-xs text-[#94A3B8]">
                  실제 취약한 페이지였다면 여기서 악성 JS가 실행되어 피해자의 세션 쿠키나 화면을 탈취할 수 있었습니다.
                </p>
              </div>
            ) : (
              comment
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-4 space-y-5">
        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
          <h3 className="text-base font-semibold text-[#F8FAFC]">이스케이프 변환표</h3>
          <dl className="space-y-2 text-xs font-mono">
            {[
              ['<', '&lt;'],
              ['>', '&gt;'],
              ['"', '&quot;'],
              ["'", '&#39;'],
              ['&', '&amp;'],
            ].map(([raw, enc]) => (
              <div
                key={raw}
                className="flex items-center justify-between py-1.5 border-b border-[#1E293B] last:border-b-0"
              >
                <dt className="text-[#FCA5A5]">{raw}</dt>
                <dd className="text-[#6EE7B7]">{enc}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
          <h3 className="text-base font-semibold text-[#F8FAFC]">권장 CSP 헤더 예시</h3>
          <pre className="p-3 bg-[#070C17] border border-[#1E293B] rounded-lg font-mono text-[11.5px] text-[#38BDF8] overflow-x-auto lab-scroll">
            Content-Security-Policy: default-src &apos;self&apos;; script-src &apos;self&apos;; object-src &apos;none&apos;
          </pre>
          {isCompleted && (
            <p className="text-xs text-[#34D399] pt-1">
              [완료] XSS 탐지와 이스케이프·CSP 방어를 확인했습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
