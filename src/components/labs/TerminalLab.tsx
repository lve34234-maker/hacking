import React, { useState, useRef, useEffect } from 'react';
import { Check, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';

interface TerminalLabProps {
  onComplete: () => void;
  isCompleted: boolean;
}

interface HistoryEntry {
  id: number;
  command: string;
  output: string;
  cwd: string;
}

const VIRTUAL_FILES: Record<string, Record<string, string>> = {
  '/home/learner': {
    'readme.txt':
      '시큐어패스 격리 실습 터미널에 오신 것을 환영합니다.\n\n[미션 안내]\n1. ls -la 로 숨겨진 파일(.env 등)을 확인하세요.\n2. nmap -sV 10.0.2.15 명령으로 가상 내부 서버의 열린 포트를 점검하세요.\n3. logs 디렉터리 안의 access.log를 조사하거나 notes/flag.txt 를 읽어 플래그를 확인하세요.',
    '.env':
      'APP_ENV=lab_simulation\nDB_HOST=10.0.2.15\n# 주의: 실제 환경에서 .env 파일 권한은 600으로 제한하고 Git에 올리지 마세요.',
  },
  '/home/learner/logs': {
    'access.log':
      '10.0.2.10 - - [21/Dec/2026:10:01:12] "GET / HTTP/1.1" 200 1842\n10.0.2.10 - - [21/Dec/2026:10:01:18] "GET /robots.txt HTTP/1.1" 200 64\n10.0.2.44 - - [21/Dec/2026:10:02:05] "GET /admin HTTP/1.1" 403 312\n10.0.2.44 - - [21/Dec/2026:10:02:11] "GET /api/orders?id=101 HTTP/1.1" 200 420\n10.0.2.44 - - [21/Dec/2026:10:02:14] "GET /api/orders?id=102 HTTP/1.1" 200 418\n10.0.2.44 - - [21/Dec/2026:10:03:01] "POST /login HTTP/1.1" 401 128',
  },
  '/home/learner/notes': {
    'checklist.txt':
      '보안 점검 기본 순서:\n- 열린 포트 확인 (nmap -sV 10.0.2.15)\n- 숨겨진 파일 권한 확인 (ls -la)\n- 접근 로그 이상 징후 분석 (grep 403 logs/access.log)',
    'flag.txt':
      'FLAG{SEC_RECON_BASICS_COMPLETE}\n축하합니다! 기본 리눅스 탐색과 격리 정찰 미션을 완료했습니다.',
  },
};

const QUICK_COMMANDS = [
  'help',
  'ls -la',
  'nmap -sV 10.0.2.15',
  'grep 403 logs/access.log',
  'cat notes/flag.txt',
];

function resolvePath(cwd: string, target: string): string {
  if (!target || target === '~') return '/home/learner';
  if (target.startsWith('/')) {
    return target.replace(/\/+$/, '') || '/';
  }
  const parts = cwd.split('/').filter(Boolean);
  for (const seg of target.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') {
      parts.pop();
    } else {
      parts.push(seg);
    }
  }
  return '/' + parts.join('/');
}

export function TerminalLab({ onComplete, isCompleted }: TerminalLabProps) {
  const [cwd, setCwd] = useState('/home/learner');
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<HistoryEntry[]>([
    {
      id: 1,
      cwd: '/home/learner',
      command: 'cat readme.txt',
      output: VIRTUAL_FILES['/home/learner']['readme.txt'],
    },
  ]);
  const [missions, setMissions] = useState({
    listedHidden: false,
    scannedTarget: false,
    foundFlag: false,
  });

  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  useEffect(() => {
    if (missions.listedHidden && missions.scannedTarget && missions.foundFlag) {
      onComplete();
    }
  }, [missions, onComplete]);

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);
    let output = '';

    if (cmd === 'help') {
      output = [
        '사용 가능한 시뮬레이션 명령어:',
        '  pwd                    현재 디렉터리 경로 출력',
        '  ls [-la] [경로]        파일 및 숨김 파일 목록 확인',
        '  cd [경로]              디렉터리 이동 (logs, notes, ..)',
        '  cat [파일명]           파일 내용 읽기',
        '  grep [패턴] [파일명]   로그에서 특정 문자열 검색',
        '  whoami / id            현재 계정 및 권한 정보 확인',
        '  uname -a               가상 커널 버전 출력',
        '  ss -tulnp              로컬 리스닝 포트 점검',
        '  dig academy.local      가상 DNS 레코드 조회',
        '  whois academy.local    가상 도메인 등록 정보 확인',
        '  nmap -sV 10.0.2.15     격리 실습 IP 서비스 스캔',
        '  clear                  터미널 화면 지우기',
      ].join('\n');
    } else if (cmd === 'pwd') {
      output = cwd;
    } else if (cmd === 'whoami') {
      output = 'learner';
    } else if (cmd === 'id') {
      output = 'uid=1000(learner) gid=1000(learner) groups=1000(learner),27(sudo-readonly)';
    } else if (cmd === 'uname') {
      output =
        'Linux securepath-sandbox 6.8.0-45-generic #45-Ubuntu SMP x86_64 GNU/Linux (Simulated)';
    } else if (cmd === 'ls') {
      const showAll = args.some((a) => a.startsWith('-') && a.includes('a'));
      const showLong = args.some((a) => a.startsWith('-') && a.includes('l'));
      const targetArg = args.find((a) => !a.startsWith('-'));
      const dir = targetArg ? resolvePath(cwd, targetArg) : cwd;

      if (showAll) {
        setMissions((prev) => ({ ...prev, listedHidden: true }));
      }

      if (!VIRTUAL_FILES[dir]) {
        output = `ls: '${targetArg || dir}'에 접근할 수 없습니다: 그런 파일이나 디렉터리가 없습니다.`;
      } else {
        const subdirs =
          dir === '/home/learner' ? ['logs', 'notes'] : [];
        const files = Object.keys(VIRTUAL_FILES[dir]).filter(
          (f) => showAll || !f.startsWith('.')
        );
        if (showLong) {
          const rows = [
            ...subdirs.map((d) => `drwxr-xr-x 2 learner learner  4096 Dec 21 09:50 ${d}/`),
            ...files.map((f) => {
              const perm = f === '.env' ? '-rw-------' : '-rw-r--r--';
              const size = VIRTUAL_FILES[dir][f].length;
              return `${perm} 1 learner learner ${String(size).padStart(5, ' ')} Dec 21 10:00 ${f}`;
            }),
          ];
          output = rows.join('\n') || '(비어 있음)';
        } else {
          output = [...subdirs.map((d) => `${d}/`), ...files].join('  ');
        }
      }
    } else if (cmd === 'cd') {
      const next = resolvePath(cwd, args[0] || '~');
      if (VIRTUAL_FILES[next]) {
        setCwd(next);
        output = '';
      } else {
        output = `cd: ${args[0]}: 그런 디렉터리가 없습니다.`;
      }
    } else if (cmd === 'cat') {
      const target = args[0];
      if (!target) {
        output = '사용법: cat <파일명>';
      } else {
        const full = resolvePath(cwd, target);
        const lastSlash = full.lastIndexOf('/');
        const dir = full.slice(0, lastSlash) || '/';
        const file = full.slice(lastSlash + 1);
        const content = VIRTUAL_FILES[dir]?.[file];
        if (content) {
          output = content;
          if (file === 'flag.txt') {
            setMissions((prev) => ({ ...prev, foundFlag: true }));
          }
        } else {
          output = `cat: ${target}: 그런 파일이 없습니다.`;
        }
      }
    } else if (cmd === 'grep') {
      const pattern = args[0];
      const target = args[1];
      if (!pattern || !target) {
        output = '사용법: grep <패턴> <파일명>';
      } else {
        const full = resolvePath(cwd, target);
        const lastSlash = full.lastIndexOf('/');
        const dir = full.slice(0, lastSlash) || '/';
        const file = full.slice(lastSlash + 1);
        const content = VIRTUAL_FILES[dir]?.[file];
        if (!content) {
          output = `grep: ${target}: 그런 파일이 없습니다.`;
        } else {
          const matches = content
            .split('\n')
            .filter((line) => line.toLowerCase().includes(pattern.toLowerCase()));
          output = matches.length ? matches.join('\n') : '(일치하는 줄이 없습니다)';
        }
      }
    } else if (cmd === 'ss') {
      output = [
        'Netid  State   Local Address:Port   Process',
        'tcp    LISTEN  127.0.0.1:5432       postgres (내부 전용)',
        'tcp    LISTEN  0.0.0.0:22           sshd',
        'tcp    LISTEN  0.0.0.0:80           nginx',
        'tcp    LISTEN  0.0.0.0:443          nginx',
      ].join('\n');
    } else if (cmd === 'dig') {
      output = [
        ';; QUESTION SECTION:',
        'academy.local.        IN    A',
        '',
        ';; ANSWER SECTION:',
        'academy.local.  300   IN    A    10.0.2.15',
        'academy.local.  300   IN    TXT  "v=spf1 -all"',
      ].join('\n');
    } else if (cmd === 'whois') {
      output = [
        'Domain Name: ACADEMY.LOCAL',
        'Registry: SecurePath Isolated Sandbox',
        'Scope: Authorized Offline Educational Lab Only',
        'Name Server: ns1.academy.local',
      ].join('\n');
    } else if (cmd === 'nmap') {
      const target = args.find((a) => !a.startsWith('-'));
      if (!target || (target !== '10.0.2.15' && target !== 'academy.local')) {
        output =
          '안전 정책: 이 시뮬레이터는 격리 실습 대상(10.0.2.15 또는 academy.local)만 스캔할 수 있습니다.\n예시: nmap -sV 10.0.2.15';
      } else {
        setMissions((prev) => ({ ...prev, scannedTarget: true }));
        output = [
          `Starting Nmap 7.94 ( Simulated Isolated Scan )`,
          `Nmap scan report for academy.local (10.0.2.15)`,
          `Host is up (0.0004s latency).`,
          `Not shown: 996 closed tcp ports`,
          `PORT     STATE    SERVICE    VERSION`,
          `22/tcp   open     ssh        OpenSSH 9.6p1 Ubuntu`,
          `80/tcp   open     http       nginx 1.24.0`,
          `443/tcp  open     ssl/http   nginx 1.24.0`,
          `3306/tcp filtered mysql      (방화벽으로 외부 차단됨)`,
          '',
          `[분석 힌트] 3306 DB 포트는 filtered 상태로 적절히 보호되고 있습니다.`,
          `           nginx 버전 정보(1.24.0)는 server_tokens off로 숨기는 것이 좋습니다.`,
        ].join('\n');
      }
    } else {
      output = `명령어를 찾을 수 없습니다: ${cmd}\n도움말을 보려면 help 를 입력하세요.`;
    }

    setHistory((prev) => [
      ...prev,
      { id: idRef.current++, cwd, command: trimmed, output },
    ]);
    setInput('');
  };

  const handleReset = () => {
    setCwd('/home/learner');
    setHistory([
      {
        id: idRef.current++,
        cwd: '/home/learner',
        command: 'cat readme.txt',
        output: VIRTUAL_FILES['/home/learner']['readme.txt'],
      },
    ]);
    setMissions({ listedHidden: false, scannedTarget: false, foundFlag: false });
  };

  const missionItems = [
    { done: missions.listedHidden, label: '숨김 파일 확인하기 (ls -la)' },
    { done: missions.scannedTarget, label: '가상 대상 포트 스캔 (nmap -sV 10.0.2.15)' },
    { done: missions.foundFlag, label: '플래그 파일 읽기 (cat notes/flag.txt)' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Interactive Stage */}
      <div className="lg:col-span-8 bg-[#070C17] border border-[#1E293B] rounded-xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#1E293B] bg-[#0F172A]">
          <div className="flex items-center gap-2 text-xs text-[#CBD5E1] font-mono">
            <TerminalIcon className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>learner@securepath:{cwd}</span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        </div>

        <div
          ref={scrollRef}
          className="lab-scroll h-[380px] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed space-y-3"
        >
          {history.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[#38BDF8] font-medium">learner@securepath</span>
                <span className="text-[#64748B]">:</span>
                <span className="text-[#94A3B8]">{item.cwd}$</span>
                <span className="text-[#F8FAFC]">{item.command}</span>
              </div>
              {item.output && (
                <pre className="whitespace-pre-wrap text-[#CBD5E1] font-mono text-[12.5px] pl-1">
                  {item.output}
                </pre>
              )}
            </div>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            executeCommand(input);
          }}
          className="flex items-center gap-2 px-4 py-3 border-t border-[#1E293B] bg-[#0B1120]"
        >
          <span className="font-mono text-xs text-[#38BDF8] shrink-0">{cwd}$</span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="명령어를 입력하세요 (예: help, ls -la, nmap -sV 10.0.2.15)"
            className="flex-1 bg-transparent text-[#F8FAFC] placeholder-[#475569] font-mono text-sm focus:outline-none min-w-0"
            aria-label="시뮬레이션 터미널 명령 입력"
          />
          <button
            type="submit"
            className="px-3.5 py-1.5 text-xs font-medium bg-[#0EA5E9] hover:bg-[#38BDF8] text-[#04101B] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            실행
          </button>
        </form>

        <div className="px-4 py-3 border-t border-[#1E293B] bg-[#0F172A]/60 flex flex-wrap items-center gap-2">
          <span className="text-xs text-[#64748B] mr-1">빠른 입력:</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="px-2.5 py-1 text-xs font-mono text-[#CBD5E1] bg-[#1E293B] hover:bg-[#334155] rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Right Control & Concept Deck */}
      <div className="lg:col-span-4 space-y-5">
        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-[#F8FAFC]">실습 미션</h3>
            <span className="text-xs text-[#94A3B8] tabular-nums">
              {missionItems.filter((m) => m.done).length} / {missionItems.length} 완료
            </span>
          </div>
          <ul className="space-y-3">
            {missionItems.map((m) => (
              <li key={m.label} className="flex items-start gap-2.5 text-sm">
                <span
                  className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    m.done
                      ? 'bg-[#10B981]/20 border-[#10B981] text-[#34D399]'
                      : 'border-[#334155] text-transparent'
                  }`}
                >
                  <Check className="w-3 h-3" />
                </span>
                <span className={m.done ? 'text-[#94A3B8] line-through' : 'text-[#E2E8F0]'}>
                  {m.label}
                </span>
              </li>
            ))}
          </ul>
          {isCompleted && (
            <p className="text-xs text-[#34D399] pt-2 border-t border-[#1E293B]">
              [완료] 리눅스 정찰 랩을 성공적으로 통과했습니다.
            </p>
          )}
        </div>

        <div className="p-5 bg-[#111827] border border-[#1E293B] rounded-xl space-y-3">
          <h3 className="text-base font-semibold text-[#F8FAFC]">핵심 방어 포인트</h3>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            모든 정찰과 포트 스캔은 반드시 격리된 개인 실습망이나 서면 승인된 대상에만 실행해야 합니다.
          </p>
          <ul className="space-y-2 text-xs text-[#CBD5E1] leading-relaxed">
            <li>· <span className="font-mono text-[#38BDF8]">.env</span> 파일은 권한 600으로 제한하고 웹 루트 밖에 저장하세요.</li>
            <li>· DB 포트(3306, 5432)는 방화벽으로 외부 접근을 차단하세요.</li>
            <li>· 웹 서버 응답 헤더의 세부 버전 정보는 숨기는 것이 안전합니다.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
