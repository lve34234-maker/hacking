import React from 'react';
import { ArrowRight, ShieldCheck, Terminal, Lock, Globe } from 'lucide-react';
import { ROADMAP_STAGES, TOTAL_LESSONS } from '../data/curriculum';
import { SECURITY_TOOLS, SETUP_CHECKLIST } from '../data/tools';
import { LabId, UserProgress, ViewId } from '../types';
import heroSecurityBlueprint from '../assets/images/hero_security_blueprint_1797846781122.jpg';
import labNetworkRecon from '../assets/images/lab_network_recon_1797846782053.jpg';
import labWebArchitecture from '../assets/images/lab_web_architecture_1797846782462.jpg';
import labCryptoHardware from '../assets/images/lab_crypto_hardware_1797846783244.jpg';

interface OverviewViewProps {
  progress: UserProgress;
  onNavigate: (view: ViewId) => void;
  onOpenStage: (stageId: string) => void;
  onOpenLab: (labId: LabId) => void;
}

const HERO_IMG = heroSecurityBlueprint;

const FEATURED_LABS: {
  id: LabId;
  kicker: string;
  title: string;
  desc: string;
  image: string;
  fallbackIcon: 'terminal' | 'globe' | 'lock';
}[] = [
  {
    id: 'terminal',
    kicker: '네트워크 · 리눅스',
    title: '정찰 및 포트 스캔 터미널',
    desc: '격리된 가상 파일 시스템에서 숨김 파일 점검, 로그 필터링, Nmap 서비스 스캔 흐름을 직접 실습합니다.',
    image: labNetworkRecon,
    fallbackIcon: 'terminal',
  },
  {
    id: 'sqli',
    kicker: '웹 보안 · OWASP',
    title: 'SQL 인젝션 공격 및 방어 랩',
    desc: '문자열 연결 쿼리가 왜 위험한지 직접 확인하고 Prepared Statement로 전환해 차단 결과를 비교합니다.',
    image: labWebArchitecture,
    fallbackIcon: 'globe',
  },
  {
    id: 'password',
    kicker: '암호 · 인증 보안',
    title: '패스워드 엔트로피와 해시 분석',
    desc: '브라우저 내 Web Crypto API로 SHA-256 해시와 솔트를 생성하고 공격 시나리오별 해독 시간을 계산합니다.',
    image: labCryptoHardware,
    fallbackIcon: 'lock',
  },
];

export function OverviewView({
  progress,
  onNavigate,
  onOpenStage,
  onOpenLab,
}: OverviewViewProps) {
  const totalLabs = 6;
  const overallItems = TOTAL_LESSONS + totalLabs;
  const overallDone = progress.completedLessons.length + progress.completedLabs.length;
  const overallPct = Math.round((overallDone / overallItems) * 100);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-xs font-medium text-[#38BDF8] tracking-wide">
              윤리적 해킹 · 모의해킹 · 보안 방어 표준 커리큘럼
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#F8FAFC] leading-[1.2]">
              기초부터 실전 방어까지, 처음부터 끝까지 배우는 윤리적 해킹
            </h1>
            <p className="text-base text-[#94A3B8] leading-relaxed max-w-xl">
              해킹에 실제로 필요한 지식과 환경 준비부터 정찰, 웹 취약점 분석, 시스템 보안, 그리고 결과 보고서 작성까지 한 흐름으로 익히세요. 외부 피해 걱정 없는 6개의 브라우저 격리 실습 랩이 함께 제공됩니다.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={() => onOpenStage('stage-1')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#04101B] bg-[#0EA5E9] hover:bg-[#38BDF8] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                1단계부터 시작하기
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('tools')}
                className="text-sm font-medium text-[#CBD5E1] hover:text-white border-b border-[#334155] hover:border-[#38BDF8] py-1 transition-colors whitespace-nowrap shrink-0"
              >
                필요한 도구 · 준비물 보기
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#1E293B] bg-[#111827] min-h-[280px]">
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#0B1120] flex items-center justify-center">
              <ShieldCheck className="w-16 h-16 text-[#1E293B]" />
            </div>
            <img
              src={HERO_IMG}
              alt="계층형 네트워크 방화벽과 기업 보안 아키텍처 다이어그램"
              referrerPolicy="no-referrer"
              className="relative z-10 w-full h-full object-cover lg:h-full"
            />
            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0B1120]/50 via-transparent to-transparent" />
          </div>
        </div>

        {/* Full-width 4-column Progress Strip below Hero */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-[#1E293B] rounded-xl bg-[#111827] divide-y lg:divide-y-0 lg:divide-x divide-[#1E293B] tabular-nums">
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#94A3B8]">정규 학습 과정</p>
            <p className="mt-1.5 text-2xl font-bold text-[#F8FAFC]">
              {progress.completedLessons.length} / {TOTAL_LESSONS}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">6단계 · 핵심 레슨 완료</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#94A3B8]">격리 실습 랩</p>
            <p className="mt-1.5 text-2xl font-bold text-[#F8FAFC]">
              {progress.completedLabs.length} / {totalLabs}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">브라우저 안전 시뮬레이션</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#94A3B8]">핵심 도구 · 준비물</p>
            <p className="mt-1.5 text-2xl font-bold text-[#F8FAFC]">
              {SECURITY_TOOLS.length}종 · {progress.checkedSetupItems.length}/{SETUP_CHECKLIST.length}
            </p>
            <p className="mt-1 text-xs text-[#64748B]">필수 도구 및 환경 체크</p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-xs text-[#94A3B8]">전체 학습 진행률</p>
            <p className="mt-1.5 text-2xl font-bold text-[#38BDF8]">{overallPct}%</p>
            <div className="mt-2 h-1.5 w-full bg-[#1E293B] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0EA5E9] transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6-Stage End-to-End Roadmap */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E293B] pb-5">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#F8FAFC]">
              처음부터 끝까지, 6단계 학습 로드맵
            </h2>
            <p className="text-sm text-[#94A3B8]">
              각 단계를 클릭하면 상세 원리, 실무 절차, 안전한 코드 비교, 확인 문제로 바로 이동합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('roadmap')}
            className="text-sm font-medium text-[#38BDF8] hover:text-[#7DD3FC] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            전체 커리큘럼 열기 <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {ROADMAP_STAGES.map((stage) => {
            const doneCount = stage.lessons.filter((l) =>
              progress.completedLessons.includes(l.id)
            ).length;
            const totalCount = stage.lessons.length;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onOpenStage(stage.id)}
                className="group text-left p-6 bg-[#111827] border border-[#1E293B] hover:border-[#38BDF8]/60 rounded-xl transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#94A3B8] tabular-nums">
                    <span>
                      {stage.number}. {stage.level} · 약 {stage.estimatedTime}
                    </span>
                    <span className={doneCount === totalCount ? 'text-[#34D399]' : 'text-[#64748B]'}>
                      {doneCount}/{totalCount} 완료
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{stage.subtitle}</p>
                </div>
                <div className="text-xs font-medium text-[#CBD5E1] group-hover:text-[#38BDF8] inline-flex items-center gap-1">
                  단계 학습하기 <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Featured Interactive Labs */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1E293B] pb-5">
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-[28px] font-bold text-[#F8FAFC]">
              눈으로 보는 것이 아니라 직접 해보는 실습 랩
            </h2>
            <p className="text-sm text-[#94A3B8]">
              별도 프로그램 설치 없이 브라우저 안에서 공격 원리와 방어 설정을 안전하게 비교합니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('labs')}
            className="text-sm font-medium text-[#38BDF8] hover:text-[#7DD3FC] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            6개 실습 랩 모두 보기 <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_LABS.map((lab) => {
            const done = progress.completedLabs.includes(lab.id);
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => onOpenLab(lab.id)}
                className="group text-left bg-[#111827] border border-[#1E293B] hover:border-[#38BDF8]/60 rounded-xl overflow-hidden transition-colors flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-[#0F172A] overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-[#0F172A]">
                    {lab.fallbackIcon === 'terminal' ? (
                      <Terminal className="w-10 h-10 text-[#334155]" />
                    ) : lab.fallbackIcon === 'globe' ? (
                      <Globe className="w-10 h-10 text-[#334155]" />
                    ) : (
                      <Lock className="w-10 h-10 text-[#334155]" />
                    )}
                  </div>
                  <img
                    src={lab.image}
                    alt={lab.title}
                    referrerPolicy="no-referrer"
                    className="relative z-10 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#111827]/70 via-transparent to-transparent" />
                </div>
                <div className="p-5 space-y-2.5 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                      <span>{lab.kicker}</span>
                      {done && <span className="text-[#34D399]">완료됨</span>}
                    </div>
                    <h3 className="text-base font-semibold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors">
                      {lab.title}
                    </h3>
                    <p className="text-sm text-[#94A3B8] leading-relaxed">{lab.desc}</p>
                  </div>
                  <span className="pt-2 text-xs font-medium text-[#38BDF8] inline-flex items-center gap-1">
                    실습 열기 <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Ethical & Legal Notice */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="p-6 sm:p-8 bg-[#111827] border border-[#1E293B] rounded-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <h3 className="text-lg font-semibold text-[#F8FAFC]">
              반드시 지켜야 할 법적·윤리적 경계
            </h3>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              이 사이트의 모든 콘텐츠와 실습 랩은 보안 전문가 양성 및 시스템 방어 역량 강화를 위한 교육 목적입니다. 대한민국 정보통신망법상 사전 서면 허가 없이 타인의 서버·서비스에 스캐닝이나 취약점 점검을 시도하는 행위는 형사 처벌 대상입니다. 항상 본인 소유 가상머신, Docker 컨테이너, 또는 공식 허가된 실습 플랫폼에서만 연습하세요.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('assessment')}
            className="px-4 py-2.5 text-sm font-medium text-[#F8FAFC] bg-[#1E293B] hover:bg-[#334155] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            보안 지식 점검하기
          </button>
        </div>
      </section>
    </div>
  );
}
