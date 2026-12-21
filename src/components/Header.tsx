import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ViewId } from '../types';

interface HeaderProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'overview', label: '개요' },
  { id: 'roadmap', label: '로드맵' },
  { id: 'tools', label: '필수 도구' },
  { id: 'labs', label: '실습 랩' },
  { id: 'assessment', label: '보안 진단' },
];

export function Header({ activeView, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (view: ViewId) => {
    onNavigate(view);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B1120]/95 backdrop-blur-md border-b border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="text-lg font-bold tracking-tight text-[#F8FAFC] hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
        >
          시큐어패스
        </button>

        {/* Zone 2: 5 clean single-line text nav links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b ${
                  active
                    ? 'text-[#F8FAFC] border-[#0EA5E9]'
                    : 'text-[#94A3B8] border-transparent hover:text-[#F8FAFC] hover:border-[#334155]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('labs')}
            className="px-4 py-2 text-xs font-semibold text-[#04101B] bg-[#0EA5E9] hover:bg-[#38BDF8] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            실습 시작하기
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
          className="md:hidden p-2 text-[#CBD5E1] hover:text-white rounded-lg"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#1E293B] bg-[#0B1120] px-5 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#172033] text-[#38BDF8]'
                    : 'text-[#CBD5E1] hover:bg-[#111827]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleSelect('labs')}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-[#04101B] bg-[#0EA5E9] rounded-lg"
          >
            실습 시작하기
          </button>
        </div>
      )}
    </header>
  );
}
