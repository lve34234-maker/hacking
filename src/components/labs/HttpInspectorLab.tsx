import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle } from 'lucide-react';

interface HttpInspectorLabProps {
  onComplete: () => void;
  isCompleted: boolean;
}

interface HeaderItem {
  name: string;
  insecureValue: string;
  secureValue: string;
  risk: string;
  recommendation: string;
}

const INSPECTED_HEADERS: HeaderItem[] = [
  {
    name: 'Server',
    insecureValue: 'nginx/1.18.0 (Ubuntu)',
    secureValue: '(숨김 또는 일반 명칭만 반환)',
    risk: '정확한 웹 서버 버전이 노출되면 해당 버전의 알려진 취약점(CVE)을 손쉽게 찾을 수 있습니다.',
    recommendation: 'Nginx 설정에 server_tokens off; 를 추가해 버전 정보 노출을 최소화합니다.',
  },
  {
    name: 'Set-Cookie',
    insecureValue: 'sid=9f81c2e4; Path=/',
    secureValue: 'sid=9f81c2e4; Path=/; HttpOnly; Secure; SameSite=Lax',
    risk: 'HttpOnly 누락 시 XSS로 세션 탈취 가능, Secure 누락 시 평문 HTTP 노출, SameSite 누락 시 CSRF 위험이 증가합니다.',
    recommendation: '인증 쿠키에 HttpOnly, Secure, SameSite 속성을 모두 활성화하세요.',
  },
  {
    name: 'Strict-Transport-Security',
    insecureValue: '(누락됨)',
    secureValue: 'max-age=31536000; includeSubDomains',
    risk: '최초 HTTP 접속 시 SSL 스트립(중간자 다운그레이드) 공격에 노출될 수 있습니다.',
    recommendation: 'HTTPS 적용 후 HSTS 헤더를 내려 브라우저가 항상 암호화 연결만 사용하도록 강제합니다.',
  },
  {
    name: 'Content-Security-Policy',
    insecureValue: '(누락됨)',
    secureValue: "default-src 'self'; script-src 'self'; object-src 'none'",
    risk: '외부 악성 스크립트나 인라인 스크립트 주입(XSS)을 제한하는 2차 방어선이 없습니다.',
    recommendation: '신뢰할 수 있는 출처만 허용하는 엄격한 CSP 정책을 구성합니다.',
  },
  {
    name: 'X-Frame-Options',
    insecureValue: '(누락됨)',
    secureValue: 'DENY',
    risk: '투명한 iframe으로 사이트를 감싸 사용자 클릭을 가로채는 클릭재킹(Clickjacking)에 노출됩니다.',
    recommendation: 'X-Frame-Options: DENY 또는 CSP frame-ancestors none 을 지정합니다.',
  },
];

export function HttpInspectorLab({ onComplete, isCompleted }: HttpInspectorLabProps) {
  const [hardened, setHardened] = useState(false);
  const [selectedName, setSelectedName] = useState('Set-Cookie');

  const selected =
    INSPECTED_HEADERS.find((h) => h.name === selectedName) || INSPECTED_HEADERS[0];

  const handleToggle = (next: boolean) => {
    setHardened(next);
    if (next) onComplete();
  };

  return (
    <div className="grid grid-cols-1 lg:col-span-12 gap-6 items-start">
      <div className="lg:col-span-7 bg-[#111827] border border-[#1E293B] rounded-xl overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-[#1E293B]">
          <div>
            <h3 className="text-base font-semibold text-[#F8FAFC]">HTTP 응답 헤더 보안 점검기</h3>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              각 헤더 줄을 클릭해 위험 원인과 안전한 설정값을 확인하세요.
            </p>
          </div>
          <div className="flex items-center gap-1 p-1 bg-[#0B1120] border border-[#1E293B] rounded-lg">
            <button
              type="button"
              onClick={() => handleToggle(false)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                !hardened
                  ? 'bg-[#DC2626]/20 text-[#FCA5A5]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              기본 응답
            </button>
            <button
              type="button"
              onClick={() => handleToggle(true)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                hardened
                  ? 'bg-[#10B981]/20 text-[#6EE7B7]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              하드닝 적용
            </button>
          </div>
        </div>

        <div className="p-4 bg-[#070C17] font-mono text-xs space-y-1">
          <div className="px-3 py-1.5 text-[#38BDF8]">HTTP/1.1 200 OK</div>
          <div className="px-3 py-1.5 text-[#64748B]">Content-Type: text/html; charset=UTF-8</div>
          {INSPECTED_HEADERS.map((item) => {
            const val = hardened ? item.secureValue : item.insecureValue;
            const active = selectedName === item.name;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setSelectedName(item.name)}
                className={`w-full text-left px-3 py-2.5 rounded-lg flex flex-wrap items-center justify-between gap-2 transition-colors ${
                  active
                    ? 'bg-[#1E293B] text-[#F8FAFC]'
                    : 'hover:bg-[#111827] text-[#CBD5E1]'
                }`}
              >
                <span className="break-all">
                  <span className="text-[#94A3B8]">{item.name}: </span>
                  <span className={hardened ? 'text-[#6EE7B7]' : 'text-[#FCA5A5]'}>
                    {val}
                  </span>
                </span>
                <span className={`text-[11px] shrink-0 ${hardened ? 'text-[#34D399]' : 'text-[#F87171]'}`}>
                  {hardened ? '양호' : '점검 필요'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-4">
          <div className="flex items-center gap-2">
            {hardened ? (
              <ShieldCheck className="w-4 h-4 text-[#34D399]" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-[#F87171]" />
            )}
            <h3 className="text-base font-semibold text-[#F8FAFC] font-mono">
              {selected.name}
            </h3>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#94A3B8]">취약 시 위험</p>
            <p className="text-sm text-[#E2E8F0] leading-relaxed">{selected.risk}</p>
          </div>
          <div className="space-y-1 pt-3 border-t border-[#1E293B]">
            <p className="text-xs font-medium text-[#94A3B8]">권고 설정</p>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">{selected.recommendation}</p>
          </div>
          <div className="pt-3 border-t border-[#1E293B] text-xs text-[#94A3B8]">
            현재 상태:{' '}
            <span className={hardened ? 'text-[#34D399] font-medium' : 'text-[#FCA5A5] font-medium'}>
              {hardened ? '5/5 보안 헤더 적용됨' : '0/5 보안 헤더 미흡'}
            </span>
          </div>
          {isCompleted && (
            <p className="text-xs text-[#34D399]">
              [완료] HTTP 보안 헤더 하드닝 구성을 확인했습니다.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
