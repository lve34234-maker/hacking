import React, { useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { QUIZ_QUESTIONS, REPORT_CHECKLIST } from '../data/assessment';
import { UserProgress } from '../types';

interface AssessmentViewProps {
  progress: UserProgress;
  onRecordQuizScore: (score: number) => void;
  onToggleReportItem: (id: string) => void;
}

type CvssScope = 'U' | 'C';
type CvssAV = 'N' | 'A' | 'L' | 'P';
type CvssAC = 'L' | 'H';
type CvssPR = 'N' | 'L' | 'H';
type CvssUI = 'N' | 'R';
type CvssCIA = 'N' | 'L' | 'H';

function roundUp1(val: number): number {
  const intVal = Math.round(val * 100000);
  if (intVal % 10000 === 0) return intVal / 100000;
  return (Math.floor(intVal / 10000) + 1) / 10;
}

function calculateCvss31(
  av: CvssAV,
  ac: CvssAC,
  pr: CvssPR,
  ui: CvssUI,
  s: CvssScope,
  c: CvssCIA,
  i: CvssCIA,
  a: CvssCIA
): { score: number; severity: string; color: string; vector: string } {
  const avMap = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 };
  const acMap = { L: 0.77, H: 0.44 };
  const prMap =
    s === 'U' ? { N: 0.85, L: 0.62, H: 0.27 } : { N: 0.85, L: 0.68, H: 0.5 };
  const uiMap = { N: 0.85, R: 0.62 };
  const ciaMap = { N: 0, L: 0.22, H: 0.56 };

  const iss = 1 - (1 - ciaMap[c]) * (1 - ciaMap[i]) * (1 - ciaMap[a]);
  const impact =
    s === 'U'
      ? 6.42 * iss
      : 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);
  const exploitability = 8.22 * avMap[av] * acMap[ac] * prMap[pr] * uiMap[ui];

  let score = 0;
  if (impact > 0) {
    if (s === 'U') {
      score = roundUp1(Math.min(impact + exploitability, 10));
    } else {
      score = roundUp1(Math.min(1.08 * (impact + exploitability), 10));
    }
  }

  let severity = 'None (없음)';
  let color = 'text-[#94A3B8]';
  if (score >= 9.0) {
    severity = 'Critical (심각)';
    color = 'text-[#FCA5A5]';
  } else if (score >= 7.0) {
    severity = 'High (높음)';
    color = 'text-[#FDBA74]';
  } else if (score >= 4.0) {
    severity = 'Medium (중간)';
    color = 'text-[#FCD34D]';
  } else if (score > 0) {
    severity = 'Low (낮음)';
    color = 'text-[#6EE7B7]';
  }

  const vector = `CVSS:3.1/AV:${av}/AC:${ac}/PR:${pr}/UI:${ui}/S:${s}/C:${c}/I:${i}/A:${a}`;
  return { score, severity, color, vector };
}

export function AssessmentView({
  progress,
  onRecordQuizScore,
  onToggleReportItem,
}: AssessmentViewProps) {
  const [tab, setTab] = useState<'quiz' | 'cvss' | 'report'>('quiz');

  // Quiz state
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  // CVSS state
  const [av, setAv] = useState<CvssAV>('N');
  const [ac, setAc] = useState<CvssAC>('L');
  const [pr, setPr] = useState<CvssPR>('N');
  const [ui, setUi] = useState<CvssUI>('N');
  const [scope, setScope] = useState<CvssScope>('U');
  const [conf, setConf] = useState<CvssCIA>('H');
  const [integ, setInteg] = useState<CvssCIA>('H');
  const [avail, setAvail] = useState<CvssCIA>('N');
  const [copiedReport, setCopiedReport] = useState(false);

  const cvss = calculateCvss31(av, ac, pr, ui, scope, conf, integ, avail);

  const answeredCount = Object.keys(answers).length;
  const score = QUIZ_QUESTIONS.reduce(
    (sum, q) => sum + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    onRecordQuizScore(score);
  };

  const handleResetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  const markdownTemplate = `# 모의해킹 보안 점검 보고서 (초안)

## 1. 점검 개요
- 대상 자산: (승인된 도메인 / IP 입력)
- 점검 기간: YYYY-MM-DD ~ YYYY-MM-DD
- 점검 범위(In-Scope / Out-of-Scope):

## 2. 취약점 상세
- 취약점명: (예: 로그인 API SQL 인젝션)
- 위험도: ${cvss.severity} (${cvss.score.toFixed(1)} / 10.0)
- CVSS v3.1 벡터: \`${cvss.vector}\`
- 영향 위치: POST /api/login

## 3. 재현 절차 (최소 PoC)
1. 격리 테스트 계정으로 요청을 캡처합니다.
2. 입력 검증 누락 지점을 확인합니다.

## 4. 조치 권고안
- 근본 원인 수정 (예: Prepared Statement 바인드 변수 적용)
- 재발 방지 수평 점검 및 패치 후 재검증(Retest) 수행
`;

  const handleCopyTemplate = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(markdownTemplate).catch(() => {});
    }
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 pb-20 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E293B] pb-5">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-bold text-[#F8FAFC]">보안 진단 및 보고서 도구</h1>
          <p className="text-sm text-[#94A3B8]">
            학습한 내용을 10문항 종합 퀴즈로 점검하고, CVSS v3.1 위험도 계산기와 실무 보고서 템플릿을 활용하세요.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#111827] border border-[#1E293B] rounded-lg">
          {[
            { id: 'quiz', label: '종합 퀴즈' },
            { id: 'cvss', label: 'CVSS 계산기' },
            { id: 'report', label: '보고서 체크' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as 'quiz' | 'cvss' | 'report')}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                tab === item.id
                  ? 'bg-[#1E293B] text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Quiz */}
      {tab === 'quiz' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 p-5 bg-[#111827] border border-[#1E293B] rounded-xl tabular-nums">
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[#F8FAFC]">
                윤리적 해킹 전 과정 확인 퀴즈 (10문항)
              </p>
              <p className="text-xs text-[#94A3B8]">
                응답 {answeredCount} / {QUIZ_QUESTIONS.length}
                {progress.bestQuizScore !== null &&
                  ` · 최고 기록 ${progress.bestQuizScore} / ${QUIZ_QUESTIONS.length}`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              {submitted && (
                <span className="text-sm font-semibold text-[#38BDF8]">
                  점수: {score} / {QUIZ_QUESTIONS.length} ({score * 10}점)
                </span>
              )}
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs text-[#CBD5E1] hover:text-white border border-[#334155] rounded-lg whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                다시 풀기
              </button>
              {!submitted && (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  className="px-4 py-2 text-xs font-semibold text-[#04101B] bg-[#0EA5E9] hover:bg-[#38BDF8] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  채점하기
                </button>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const picked = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-6 bg-[#111827] border border-[#1E293B] rounded-xl space-y-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs text-[#94A3B8] tabular-nums">
                      문항 {String(idx + 1).padStart(2, '0')} · {q.domain}
                    </span>
                    <h3 className="text-base font-semibold text-[#F8FAFC] leading-relaxed">
                      {q.question}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, oIdx) => {
                      const isPicked = picked === oIdx;
                      const isCorrect = oIdx === q.correctIndex;
                      let cls =
                        'bg-[#0B1120] border-[#1E293B] text-[#CBD5E1] hover:border-[#38BDF8]/60';
                      if (submitted) {
                        if (isCorrect) {
                          cls = 'bg-[#10B981]/15 border-[#10B981] text-[#6EE7B7]';
                        } else if (isPicked && !isCorrect) {
                          cls = 'bg-[#DC2626]/15 border-[#DC2626] text-[#FCA5A5]';
                        }
                      } else if (isPicked) {
                        cls = 'bg-[#0EA5E9]/15 border-[#0EA5E9] text-[#F8FAFC]';
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                          }
                          className={`text-left px-4 py-3 text-sm border rounded-lg transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && (
                    <p className="text-xs text-[#CBD5E1] leading-relaxed pt-2 border-t border-[#1E293B]">
                      <span
                        className={
                          picked === q.correctIndex
                            ? 'text-[#34D399] font-semibold'
                            : 'text-[#FCA5A5] font-semibold'
                        }
                      >
                        {picked === q.correctIndex ? '정답 해설: ' : '오답 해설: '}
                      </span>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: CVSS v3.1 Calculator */}
      {tab === 'cvss' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 p-6 bg-[#111827] border border-[#1E293B] rounded-xl space-y-6">
            <h2 className="text-lg font-semibold text-[#F8FAFC]">
              CVSS v3.1 기본 지표 선택
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <MetricGroup
                label="공격 벡터 (Attack Vector)"
                value={av}
                onChange={(v) => setAv(v as CvssAV)}
                options={[
                  { id: 'N', label: 'Network (원격)' },
                  { id: 'A', label: 'Adjacent (인접망)' },
                  { id: 'L', label: 'Local (로컬)' },
                  { id: 'P', label: 'Physical (물리)' },
                ]}
              />
              <MetricGroup
                label="공격 복잡도 (Attack Complexity)"
                value={ac}
                onChange={(v) => setAc(v as CvssAC)}
                options={[
                  { id: 'L', label: 'Low (낮음)' },
                  { id: 'H', label: 'High (높음)' },
                ]}
              />
              <MetricGroup
                label="필요 권한 (Privileges Required)"
                value={pr}
                onChange={(v) => setPr(v as CvssPR)}
                options={[
                  { id: 'N', label: 'None (불필요)' },
                  { id: 'L', label: 'Low (일반)' },
                  { id: 'H', label: 'High (관리자)' },
                ]}
              />
              <MetricGroup
                label="사용자 상호작용 (User Interaction)"
                value={ui}
                onChange={(v) => setUi(v as CvssUI)}
                options={[
                  { id: 'N', label: 'None (불필요)' },
                  { id: 'R', label: 'Required (필요)' },
                ]}
              />
              <MetricGroup
                label="영향 범위 (Scope)"
                value={scope}
                onChange={(v) => setScope(v as CvssScope)}
                options={[
                  { id: 'U', label: 'Unchanged (동일)' },
                  { id: 'C', label: 'Changed (확장)' },
                ]}
              />
              <MetricGroup
                label="기밀성 영향 (Confidentiality)"
                value={conf}
                onChange={(v) => setConf(v as CvssCIA)}
                options={[
                  { id: 'N', label: 'None' },
                  { id: 'L', label: 'Low' },
                  { id: 'H', label: 'High' },
                ]}
              />
              <MetricGroup
                label="무결성 영향 (Integrity)"
                value={integ}
                onChange={(v) => setInteg(v as CvssCIA)}
                options={[
                  { id: 'N', label: 'None' },
                  { id: 'L', label: 'Low' },
                  { id: 'H', label: 'High' },
                ]}
              />
              <MetricGroup
                label="가용성 영향 (Availability)"
                value={avail}
                onChange={(v) => setAvail(v as CvssCIA)}
                options={[
                  { id: 'N', label: 'None' },
                  { id: 'L', label: 'Low' },
                  { id: 'H', label: 'High' },
                ]}
              />
            </div>
          </div>

          <div className="lg:col-span-4 p-6 bg-[#111827] border border-[#1E293B] rounded-xl space-y-5 tabular-nums">
            <p className="text-xs text-[#94A3B8]">산정된 CVSS v3.1 Base Score</p>
            <div className="space-y-1">
              <p className="text-5xl font-bold text-[#F8FAFC]">{cvss.score.toFixed(1)}</p>
              <p className={`text-sm font-semibold ${cvss.color}`}>{cvss.severity}</p>
            </div>
            <div className="p-3 bg-[#070C17] border border-[#1E293B] rounded-lg font-mono text-xs text-[#38BDF8] break-all">
              {cvss.vector}
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              예시: 인증 없이 원격으로 DB를 읽고 변조할 수 있는 SQL 인젝션(AV:N/AC:L/PR:N/UI:N/C:H/I:H)은 9.1점 Critical로 분류됩니다.
            </p>
          </div>
        </div>
      )}

      {/* Tab 3: Report Checklist & Template */}
      {tab === 'report' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 bg-[#111827] border border-[#1E293B] rounded-xl divide-y divide-[#1E293B]">
            <div className="px-5 py-4 flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#F8FAFC]">
                모의해킹 보고서 필수 체크리스트
              </h2>
              <span className="text-xs text-[#38BDF8] tabular-nums">
                {progress.checkedReportItems.length} / {REPORT_CHECKLIST.length}
              </span>
            </div>
            {REPORT_CHECKLIST.map((item) => {
              const checked = progress.checkedReportItems.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleReportItem(item.id)}
                  className="w-full text-left px-5 py-4 flex items-start gap-3 hover:bg-[#172033]/50 transition-colors"
                >
                  <span
                    className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      checked
                        ? 'bg-[#0EA5E9] border-[#0EA5E9] text-[#04101B]'
                        : 'border-[#475569]'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" />}
                  </span>
                  <div className="space-y-1">
                    <p className="text-[11px] text-[#64748B]">{item.section}</p>
                    <p
                      className={`text-sm font-medium ${
                        checked ? 'text-[#94A3B8] line-through' : 'text-[#F8FAFC]'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="text-xs text-[#94A3B8] leading-relaxed">{item.detail}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-6 bg-[#111827] border border-[#1E293B] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#1E293B] flex items-center justify-between gap-3">
              <h2 className="text-base font-semibold text-[#F8FAFC]">
                Markdown 보고서 초안 (CVSS 자동 반영)
              </h2>
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#CBD5E1] bg-[#1E293B] hover:bg-[#334155] rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                {copiedReport ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#34D399]" /> 복사됨
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> 복사
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 bg-[#070C17] text-xs font-mono text-[#CBD5E1] overflow-x-auto lab-scroll leading-relaxed whitespace-pre-wrap">
              {markdownTemplate}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

interface MetricGroupProps {
  label: string;
  value: string;
  options: { id: string; label: string }[];
  onChange: (value: string) => void;
}

function MetricGroup({ label, value, options, onChange }: MetricGroupProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-[#CBD5E1]">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={`px-3 py-1.5 text-xs rounded-md border transition-colors whitespace-nowrap shrink-0 ${
              value === opt.id
                ? 'bg-[#0EA5E9]/20 border-[#0EA5E9] text-[#38BDF8] font-medium'
                : 'bg-[#0B1120] border-[#1E293B] text-[#94A3B8] hover:text-white'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
