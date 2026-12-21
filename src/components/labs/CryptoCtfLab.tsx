import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface CryptoCtfLabProps {
  solvedPuzzles: string[];
  onSolvePuzzle: (id: string) => void;
  onComplete: () => void;
  isCompleted: boolean;
}

interface CtfPuzzle {
  id: string;
  title: string;
  encoding: string;
  cipher: string;
  answer: string;
  hint: string;
}

const PUZZLES: CtfPuzzle[] = [
  {
    id: 'ctf-b64',
    title: '01. Base64 인코딩 해석',
    encoding: 'Base64',
    cipher: 'RkxBR3tCQVNFNjRfSVNfTk9UX0VOQ1JZUFRJT059',
    answer: 'FLAG{BASE64_IS_NOT_ENCRYPTION}',
    hint: 'Base64는 암호화가 아니라 텍스트 전송용 인코딩입니다. 오른쪽 변환기에 그대로 넣어보세요.',
  },
  {
    id: 'ctf-hex',
    title: '02. 16진수(Hex) 바이트 변환',
    encoding: 'Hex',
    cipher: '46 4c 41 47 7b 48 45 58 5f 44 45 43 4f 44 45 52 7d',
    answer: 'FLAG{HEX_DECODER}',
    hint: '패킷 분석(Wireshark)에서는 ASCII 문자가 16진수 두 자리씩 표시됩니다. 0x46 = "F".',
  },
  {
    id: 'ctf-rot13',
    title: '03. 고전 카이사르 치환 (ROT13)',
    encoding: 'ROT13',
    cipher: 'SYNT{PNHFR_FVZCYR_FUVSG}',
    answer: 'FLAG{CAUSE_SIMPLE_SHIFT}',
    hint: '알파벳을 13칸 밀면 원문이 나옵니다. S→F, Y→L, N→A, T→G.',
  },
];

function rot13(str: string): string {
  return str.replace(/[a-zA-Z]/g, (ch) => {
    const base = ch <= 'Z' ? 65 : 97;
    return String.fromCharCode(((ch.charCodeAt(0) - base + 13) % 26) + base);
  });
}

function decodeHex(str: string): string {
  const clean = str.replace(/\s+/g, '');
  if (!clean || clean.length % 2 !== 0 || !/^[0-9a-fA-F]+$/.test(clean)) {
    return '(유효한 16진수 문자열을 입력하세요)';
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    bytes[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return new TextDecoder().decode(bytes);
}

function encodeHex(str: string): string {
  const bytes = new TextEncoder().encode(str);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join(' ');
}

export function CryptoCtfLab({
  solvedPuzzles,
  onSolvePuzzle,
  onComplete,
  isCompleted,
}: CryptoCtfLabProps) {
  const [codec, setCodec] = useState<'base64' | 'hex' | 'rot13'>('base64');
  const [toolInput, setToolInput] = useState('RkxBR3tCQVNFNjRfSVNfTk9UX0VOQ1JZUFRJT059');
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  let decodedOutput = '';
  let encodedOutput = '';
  try {
    if (codec === 'base64') {
      decodedOutput = atob(toolInput.trim());
    } else if (codec === 'hex') {
      decodedOutput = decodeHex(toolInput);
    } else {
      decodedOutput = rot13(toolInput);
    }
  } catch {
    decodedOutput = '(유효한 Base64 형식이 아닙니다)';
  }

  try {
    if (codec === 'base64') {
      encodedOutput = btoa(unescape(encodeURIComponent(toolInput)));
    } else if (codec === 'hex') {
      encodedOutput = encodeHex(toolInput);
    } else {
      encodedOutput = rot13(toolInput);
    }
  } catch {
    encodedOutput = '(인코딩 변환 불가)';
  }

  const checkAnswer = (puzzle: CtfPuzzle) => {
    const guess = (inputs[puzzle.id] || '').trim();
    if (guess === puzzle.answer) {
      setFeedback((prev) => ({ ...prev, [puzzle.id]: '정답입니다! 플래그를 확보했습니다.' }));
      onSolvePuzzle(puzzle.id);
      const nextCount = new Set([...solvedPuzzles, puzzle.id]).size;
      if (nextCount >= PUZZLES.length) {
        onComplete();
      }
    } else {
      setFeedback((prev) => ({ ...prev, [puzzle.id]: '일치하지 않습니다. 변환기를 사용해 다시 확인해 보세요.' }));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: 3 CTF Puzzles */}
      <div className="lg:col-span-7 space-y-4">
        {PUZZLES.map((puzzle) => {
          const solved = solvedPuzzles.includes(puzzle.id);
          return (
            <div
              key={puzzle.id}
              className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#F8FAFC]">{puzzle.title}</h3>
                <span className={`text-xs ${solved ? 'text-[#34D399]' : 'text-[#94A3B8]'}`}>
                  {solved ? '해결 완료' : puzzle.encoding}
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-[#070C17] border border-[#1E293B] rounded-lg">
                <code className="text-xs text-[#38BDF8] break-all">{puzzle.cipher}</code>
                <button
                  type="button"
                  onClick={() => {
                    setCodec(
                      puzzle.encoding === 'Base64'
                        ? 'base64'
                        : puzzle.encoding === 'Hex'
                        ? 'hex'
                        : 'rot13'
                    );
                    setToolInput(puzzle.cipher);
                  }}
                  className="text-xs text-[#CBD5E1] hover:text-white underline whitespace-nowrap shrink-0"
                >
                  변환기로 보내기
                </button>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={inputs[puzzle.id] || ''}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [puzzle.id]: e.target.value }))
                  }
                  placeholder="FLAG{...} 형식으로 입력"
                  className="flex-1 px-3 py-2 text-xs font-mono bg-[#0B1120] border border-[#334155] rounded-lg text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none min-w-0"
                />
                <button
                  type="button"
                  onClick={() => checkAnswer(puzzle)}
                  className="px-3.5 py-2 text-xs font-medium bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#04101B] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {solved ? (
                    <span className="inline-flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> 확인됨
                    </span>
                  ) : (
                    '제출'
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className={solved ? 'text-[#34D399]' : 'text-[#94A3B8]'}>
                  {feedback[puzzle.id] || ''}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setHintsOpen((prev) => ({ ...prev, [puzzle.id]: !prev[puzzle.id] }))
                  }
                  className="text-[#94A3B8] hover:text-[#E2E8F0] whitespace-nowrap shrink-0"
                >
                  {hintsOpen[puzzle.id] ? '힌트 숨기기' : '힌트 보기'}
                </button>
              </div>
              {hintsOpen[puzzle.id] && (
                <p className="text-xs text-[#CBD5E1] pt-2 border-t border-[#1E293B]">
                  힌트: {puzzle.hint}
                </p>
              )}
            </div>
          );
        })}
        {isCompleted && (
          <p className="text-xs text-[#34D399] px-1">
            [완료] 모든 기초 인코딩·암호 해독 챌린지를 통과했습니다.
          </p>
        )}
      </div>

      {/* Right: Interactive Encoder/Decoder Workbench */}
      <div className="lg:col-span-5 p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-4">
        <h3 className="text-base font-semibold text-[#F8FAFC]">인코딩 · 디코딩 변환기</h3>
        <div className="flex items-center gap-1 p-1 bg-[#0B1120] border border-[#1E293B] rounded-lg">
          {(['base64', 'hex', 'rot13'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCodec(item)}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                codec === item
                  ? 'bg-[#1E293B] text-[#F8FAFC]'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              {item === 'base64' ? 'Base64' : item === 'hex' ? 'Hex' : 'ROT13'}
            </button>
          ))}
        </div>

        <label className="block space-y-1.5">
          <span className="text-xs text-[#94A3B8]">입력 문자열</span>
          <textarea
            rows={3}
            value={toolInput}
            onChange={(e) => setToolInput(e.target.value)}
            className="w-full p-3 text-xs font-mono bg-[#070C17] border border-[#334155] rounded-lg text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none resize-none"
          />
        </label>

        <div className="space-y-1.5">
          <span className="text-xs text-[#94A3B8]">디코딩 결과 ({codec.toUpperCase()} → 텍스트)</span>
          <div className="p-3 bg-[#070C17] border border-[#1E293B] rounded-lg text-xs font-mono text-[#6EE7B7] break-all min-h-[44px]">
            {decodedOutput}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs text-[#94A3B8]">인코딩 결과 (텍스트 → {codec.toUpperCase()})</span>
          <div className="p-3 bg-[#070C17] border border-[#1E293B] rounded-lg text-xs font-mono text-[#CBD5E1] break-all min-h-[44px]">
            {encodedOutput}
          </div>
        </div>

        <p className="text-xs text-[#94A3B8] leading-relaxed pt-2 border-t border-[#1E293B]">
          핵심 구분: Base64·Hex·ROT13은 비밀키 없이 누구나 즉시 되돌릴 수 있으므로 비밀번호나 토큰 보호 수단이 아닙니다.
        </p>
      </div>
    </div>
  );
}
