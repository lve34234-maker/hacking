import { QuizQuestion, ReportChecklistItem } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    domain: '윤리 및 법규',
    question: '사전 서면 동의가 없는 상태에서 유명 서비스의 보안 취약점을 찾기 위해 자동 스캐너를 실행했다. 이에 대한 올바른 설명은?',
    options: [
      '금전적 피해를 주지 않았다면 법적으로 문제없다.',
      '정보통신망법상 정당한 접근 권한 없는 침입 시도로 간주되어 처벌될 수 있다.',
      '나중에 메일로 제보하면 항상 합법으로 인정된다.',
      '무료 오픈소스 도구를 쓰면 처벌 대상에서 제외된다.',
    ],
    correctIndex: 1,
    explanation:
      '의도가 선의여도 소유자의 사전 허가(RoE 또는 버그 바운티 정책) 범위를 벗어나 점검하면 불법 침입·업무방해로 처벌받을 수 있습니다.',
  },
  {
    id: 'q-2',
    domain: '네트워크',
    question: '다음 중 포트 번호와 기본 서비스의 연결이 잘못된 것은?',
    options: ['22 — SSH', '53 — DNS', '443 — HTTPS', '3306 — FTP'],
    correctIndex: 3,
    explanation: '3306번은 MySQL/MariaDB 기본 포트이며, FTP 제어 포트는 21번입니다.',
  },
  {
    id: 'q-3',
    domain: '네트워크',
    question: 'TCP 3-Way Handshake에서 두 번째로 서버가 클라이언트에 보내는 플래그 조합은?',
    options: ['SYN', 'SYN+ACK', 'FIN+ACK', 'RST'],
    correctIndex: 1,
    explanation: '클라이언트의 SYN 요청을 받은 열린 포트는 SYN+ACK로 응답합니다.',
  },
  {
    id: 'q-4',
    domain: '정찰 및 스캐닝',
    question: 'Nmap에서 열린 포트에 프로브를 보내 Apache, OpenSSH 같은 서비스의 정확한 버전을 알아내는 옵션은?',
    options: ['-sV', '-O', '-sn', '-n'],
    correctIndex: 0,
    explanation: '-sV는 서비스 버전 탐지 옵션입니다. -sn은 호스트 생존 여부(Ping) 스캔, -O는 OS 탐지입니다.',
  },
  {
    id: 'q-5',
    domain: '웹 보안',
    question: 'SQL 인젝션을 근본적으로 차단하는 가장 안전한 개발 방법은?',
    options: [
      'Prepared Statement(매개변수화 쿼리) 사용',
      '입력값에서 작은따옴표만 1회 제거',
      '에러 화면을 하얀 페이지로 숨기기',
      'JavaScript에서 빈칸 여부만 확인',
    ],
    correctIndex: 0,
    explanation:
      'Prepared Statement는 SQL 구문 구조와 사용자 입력 데이터를 분리해 어떤 특수문자도 명령어로 해석되지 않게 합니다.',
  },
  {
    id: 'q-6',
    domain: '웹 보안',
    question: '브라우저에서 JavaScript(document.cookie)로 세션 쿠키를 읽지 못하게 차단하는 속성은?',
    options: ['SameSite=None', 'HttpOnly', 'Domain=*', 'Expires'],
    correctIndex: 1,
    explanation: 'HttpOnly 쿠키는 HTTP 요청에만 자동 포함되며 JS에서 접근할 수 없어 XSS 세션 탈취 위험을 줄입니다.',
  },
  {
    id: 'q-7',
    domain: '웹 보안',
    question: '일반 사용자가 URL의 /api/users/101을 /api/users/102로 바꾸자 타인의 개인정보가 조회되었다. 이 취약점은?',
    options: ['IDOR (접근 제어 미흡)', 'Reflected XSS', 'SSL 스트립', 'DNS 스푸핑'],
    correctIndex: 0,
    explanation: '객체 수준 인가(소유권) 검증이 빠진 IDOR 취약점입니다. 서버에서 세션 사용자 ID와 소유자를 반드시 대조해야 합니다.',
  },
  {
    id: 'q-8',
    domain: '암호 및 인증',
    question: '다음 중 사용자 비밀번호를 데이터베이스에 저장하기에 가장 적합한 방식은?',
    options: [
      'Base64 인코딩',
      '솔트 없는 SHA-256',
      '고유 솔트(Salt)가 적용된 Argon2id 또는 bcrypt',
      '대문자 변환 후 평문 저장',
    ],
    correctIndex: 2,
    explanation:
      'Base64는 보안 기능이 없고, 빠른 해시(SHA-256)는 GPU 대량 연산에 취약합니다. 고유 솔트 + 느린 해시(Argon2id/bcrypt)가 표준입니다.',
  },
  {
    id: 'q-9',
    domain: '시스템 보안',
    question: '리눅스 서버에서 SSH 개인키 파일(~/.ssh/id_rsa)을 안전하게 보호하기 위한 권장 권한 모드는?',
    options: ['777', '644', '600', '755'],
    correctIndex: 2,
    explanation: '개인키는 소유자 본인만 읽고 쓸 수 있는 600 권한을 설정해야 하며, OpenSSH도 과도한 권한의 키 사용을 거부합니다.',
  },
  {
    id: 'q-10',
    domain: '보고 및 방어',
    question: 'CVSS v3.1 점수 9.0~10.0 구간에 해당하는 심각도 등급은?',
    options: ['Low', 'Medium', 'High', 'Critical'],
    correctIndex: 3,
    explanation: 'CVSS v3.1 기준: 0.1~3.9 Low, 4.0~6.9 Medium, 7.0~8.9 High, 9.0~10.0 Critical입니다.',
  },
];

export const REPORT_CHECKLIST: ReportChecklistItem[] = [
  {
    id: 'rep-1',
    section: '1. 사전 정보 및 범위',
    label: '점검 대상 자산, 기간, 승인된 범위(In-Scope/Out-of-Scope) 명시',
    detail: '테스트에 사용한 IP/계정 정보와 금지 항목 준수 여부를 기록합니다.',
  },
  {
    id: 'rep-2',
    section: '2. 경영진 요약',
    label: '등급별 취약점 개수(Critical/High/Medium/Low) 요약',
    detail: '비즈니스 영향도와 우선 조치 일정을 비기술 직군도 이해할 수 있게 작성합니다.',
  },
  {
    id: 'rep-3',
    section: '3. 취약점 상세 및 CVSS',
    label: '각 취약점별 CVSS v3.1 점수 및 벡터 문자열 포함',
    detail: '객관적인 심각도 기준으로 개발팀의 패치 우선순위를 합의합니다.',
  },
  {
    id: 'rep-4',
    section: '4. 재현 절차 (PoC)',
    label: '최소한의 요청/응답 예시와 단계별 재현 방법 첨부',
    detail: '실제 개인정보 대량 다운로드 없이 검증 가능한 수준으로만 증적을 남깁니다.',
  },
  {
    id: 'rep-5',
    section: '5. 구체적 조치 방안',
    label: '코드 수정 예시, 보안 헤더 설정, 장기 방어 전략 제시',
    detail: '원인 코드와 안전한 대체 패턴(예: Prepared Statement)을 직접 제공합니다.',
  },
  {
    id: 'rep-6',
    section: '6. 재검증 및 보안 폐기',
    label: '패치 적용 후 재검증(Retest) 결과 기록 및 민감 보고서 암호화 전달',
    detail: '변형 페이로드 우회 여부를 확인하고 보고서는 승인된 채널로만 전달합니다.',
  },
];
