import React, { useState } from 'react';
import { Copy, Check, Search } from 'lucide-react';
import { SECURITY_TOOLS, SETUP_CHECKLIST } from '../data/tools';
import { ToolCategory, UserProgress } from '../types';

interface ToolsViewProps {
  progress: UserProgress;
  onToggleSetupItem: (itemId: string) => void;
}

const CATEGORIES: { id: ToolCategory; label: string }[] = [
  { id: 'all', label: '전체 도구' },
  { id: 'network', label: '네트워크' },
  { id: 'web', label: '웹 보안' },
  { id: 'crypto', label: '암호/인증' },
  { id: 'system', label: '리눅스/환경' },
];

export function ToolsView({ progress, onToggleSetupItem }: ToolsViewProps) {
  const [category, setCategory] = useState<ToolCategory>('all');
  const [query, setQuery] = useState('');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const filteredTools = SECURITY_TOOLS.filter((tool) => {
    const matchCat = category === 'all' || tool.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      tool.name.toLowerCase().includes(q) ||
      tool.purpose.toLowerCase().includes(q) ||
      tool.howItWorks.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const handleCopy = (cmd: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(cmd).catch(() => {});
    }
    setCopiedCmd(cmd);
    setTimeout(() => setCopiedCmd(null), 1600);
  };

  const groups = ['지식 및 환경', '합법 실습 플랫폼'] as const;

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 pb-20 space-y-16">
      {/* Header & Filter Bar */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-2xl">
          <h1 className="text-3xl font-bold text-[#F8FAFC]">필수 도구와 학습 준비물</h1>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            실무 보안 점검에서 자주 쓰이는 핵심 도구 8종의 원리와 명령어, 그리고 안전하게 연습하기 위해 필요한 준비물 체크리스트입니다.
          </p>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#111827] border border-[#1E293B] rounded-lg w-fit">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  category === cat.id
                    ? 'bg-[#1E293B] text-[#F8FAFC]'
                    : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <label className="relative block w-full md:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="도구명 또는 용도 검색"
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#111827] border border-[#1E293B] rounded-lg text-[#F8FAFC] placeholder-[#64748B] focus:border-[#38BDF8] focus:outline-none"
            />
          </label>
        </div>

        {/* Tools Grid */}
        {filteredTools.length === 0 ? (
          <div className="p-10 text-center border border-[#1E293B] rounded-xl bg-[#111827] text-sm text-[#94A3B8]">
            검색 조건에 맞는 도구가 없습니다. 다른 키워드나 카테고리를 선택해 주세요.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="p-6 bg-[#111827] border border-[#1E293B] rounded-xl flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold text-[#F8FAFC]">{tool.name}</h2>
                    <span className="text-xs text-[#94A3B8] whitespace-nowrap shrink-0">
                      {tool.categoryLabel} · {tool.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{tool.purpose}</p>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{tool.howItWorks}</p>

                  <div className="space-y-2 pt-2">
                    {tool.commands.map((c) => (
                      <div
                        key={c.cmd}
                        className="p-3 bg-[#070C17] border border-[#1E293B] rounded-lg space-y-1"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <code className="text-xs text-[#38BDF8] break-all">{c.cmd}</code>
                          <button
                            type="button"
                            onClick={() => handleCopy(c.cmd)}
                            aria-label={`${c.cmd} 복사`}
                            className="text-[#64748B] hover:text-[#E2E8F0] transition-colors shrink-0 p-0.5"
                          >
                            {copiedCmd === c.cmd ? (
                              <Check className="w-3.5 h-3.5 text-[#34D399]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <p className="text-[11.5px] text-[#94A3B8]">{c.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E293B] flex flex-col gap-1.5">
                  <span className="text-xs font-medium text-[#6EE7B7]">방어 및 탐지 관점</span>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{tool.defenseNote}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Setup Checklist & Legal Platforms */}
      <section className="space-y-6 pt-6 border-t border-[#1E293B]">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="text-2xl font-bold text-[#F8FAFC]">
              해킹 학습 준비물 &amp; 합법 실습 플랫폼
            </h2>
            <p className="text-sm text-[#94A3B8]">
              준비한 항목을 체크해 나만의 실습 환경 구성을 추적하세요. 브라우저에 자동 저장됩니다.
            </p>
          </div>
          <span className="text-sm text-[#38BDF8] tabular-nums font-medium">
            {progress.checkedSetupItems.length} / {SETUP_CHECKLIST.length} 준비 완료
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {groups.map((groupName) => {
            const items = SETUP_CHECKLIST.filter((i) => i.group === groupName);
            return (
              <div
                key={groupName}
                className="bg-[#111827] border border-[#1E293B] rounded-xl divide-y divide-[#1E293B]"
              >
                <div className="px-5 py-4">
                  <h3 className="text-base font-semibold text-[#F8FAFC]">{groupName}</h3>
                </div>
                {items.map((item) => {
                  const checked = progress.checkedSetupItems.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onToggleSetupItem(item.id)}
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
                        <p
                          className={`text-sm font-medium ${
                            checked ? 'text-[#94A3B8] line-through' : 'text-[#F8FAFC]'
                          }`}
                        >
                          {item.title}
                        </p>
                        <p className="text-xs text-[#94A3B8] leading-relaxed">{item.detail}</p>
                        <p className="text-xs text-[#38BDF8]">{item.recommended}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
