import { SecurityTool, SetupChecklistItem } from '../types';

export const SECURITY_TOOLS: SecurityTool[] = [
  {
    id: 'nmap',
    name: 'Nmap',
    category: 'network',
    categoryLabel: '네트워크',
    purpose: '허가된 IP 대역의 열린 포트, 실행 중인 서비스 버전, 운영체제를 탐지하는 네트워크 감사 도구',
    difficulty: '입문',
    howItWorks:
      'TCP/UDP 프로토콜의 응답 패턴(SYN+ACK, RST, 무응답)과 서비스 배너 문자열을 분석해 네트워크 공격 표면을 지도화합니다.',
    commands: [
      { cmd: 'nmap -sV 10.0.2.15', desc: '기본 1,000개 포트 스캔 및 서비스 버전 탐지' },
      { cmd: 'nmap -p- -T4 10.0.2.15', desc: '1~65535 전체 TCP 포트 빠른 스캔' },
      { cmd: 'nmap -sV -sC -oA scan 10.0.2.15', desc: '기본 점검 스크립트 실행 및 증적 파일 저장' },
    ],
    defenseNote: '불필요한 포트를 방화벽에서 차단하고 IDS/IPS에서 대량 SYN 프로브를 탐지·속도 제한합니다.',
    officialSite: 'https://nmap.org',
  },
  {
    id: 'wireshark',
    name: 'Wireshark',
    category: 'network',
    categoryLabel: '네트워크',
    purpose: '네트워크 인터페이스로 오가는 패킷을 캡처해 프로토콜 단위로 정밀 분석하는 도구',
    difficulty: '초급',
    howItWorks:
      '이더넷 프레임부터 IP, TCP/UDP, DNS, HTTP/TLS 계층까지 계층별로 패킷을 디코딩해 평문 노출과 비정상 트래픽을 찾습니다.',
    commands: [
      { cmd: 'http.request.method == "POST"', desc: '디스플레이 필터: HTTP POST 요청만 추출' },
      { cmd: 'dns.qry.name contains "local"', desc: '디스플레이 필터: 특정 도메인 DNS 질의 확인' },
      { cmd: 'tcp.flags.syn == 1 && tcp.flags.ack == 0', desc: '디스플레이 필터: TCP 연결 시도(SYN) 추적' },
    ],
    defenseNote: '모든 중요 통신에 TLS 1.3 암호화를 적용해 패킷이 캡처되어도 평문 데이터가 노출되지 않도록 보호합니다.',
    officialSite: 'https://www.wireshark.org',
  },
  {
    id: 'burpsuite',
    name: 'Burp Suite',
    category: 'web',
    categoryLabel: '웹 보안',
    purpose: '브라우저와 서버 사이에 위치해 HTTP/HTTPS 요청과 응답을 가로채고 재전송·비교 분석하는 웹 프록시',
    difficulty: '초급',
    howItWorks:
      '로컬 프록시(127.0.0.1:8080)를 통해 오가는 트래픽을 시각화하여 숨겨진 파라미터, 헤더 누락, 인가 우회 가능성을 수동 검증합니다.',
    commands: [
      { cmd: 'Proxy → Intercept', desc: '전송 직전 HTTP 요청을 일시 정지해 파라미터 구조 확인' },
      { cmd: 'Repeater (Ctrl+R)', desc: '단일 요청을 반복 전송하며 서버 응답 차이를 정밀 비교' },
      { cmd: 'Decoder', desc: 'Base64, URL, Hex 인코딩 문자열을 즉시 변환·해석' },
    ],
    defenseNote: '클라이언트 조작 가능 데이터를 절대 신뢰하지 말고 모든 인증·인가·유효성 검증을 서버에서 수행합니다.',
    officialSite: 'https://portswigger.net/burp',
  },
  {
    id: 'ffuf',
    name: 'Gobuster / ffuf',
    category: 'web',
    categoryLabel: '웹 보안',
    purpose: '허가된 웹 애플리케이션의 숨겨진 디렉터리, 백업 파일, API 경로 노출 여부를 점검하는 퍼징 도구',
    difficulty: '초급',
    howItWorks:
      '사전 파일(Wordlist)의 단어를 URL 경로에 대입해 HTTP 상태 코드(200, 301, 403 등)와 응답 크기로 존재하는 엔드포인트를 찾습니다.',
    commands: [
      { cmd: 'ffuf -u http://10.0.2.15/FUZZ -w common.txt', desc: '기본 디렉터리 경로 열거 테스트' },
      { cmd: 'ffuf -u http://10.0.2.15/FUZZ -w api.txt -mc 200,403', desc: '200, 403 응답만 필터링해 출력' },
      { cmd: 'gobuster dir -u http://10.0.2.15 -w common.txt', desc: 'Gobuster로 디렉터리 구조 점검' },
    ],
    defenseNote: '웹 루트에 .env, .git, .bak 백업 파일을 두지 말고 민감 경로는 인증 및 IP 화이트리스트로 차단합니다.',
    officialSite: 'https://github.com/ffuf/ffuf',
  },
  {
    id: 'sqlmap',
    name: 'SQLmap (방어 점검 개념)',
    category: 'web',
    categoryLabel: '웹 보안',
    purpose: '허가된 스테이징 환경에서 SQL 인젝션 취약점 존재 여부를 자동 검증하는 오픈소스 도구',
    difficulty: '중급',
    howItWorks:
      '파라미터의 응답 시간 변화나 에러 차이를 비교해 쿼리 인젝션 가능성을 진단하며, 반드시 사전 서면 승인된 대상에만 사용합니다.',
    commands: [
      { cmd: 'sqlmap -u "http://10.0.2.15/item?id=1" --batch', desc: '격리 실습 URL 대상 기본 검증 실행' },
      { cmd: 'sqlmap -r request.txt --level=2', desc: 'Burp 등에서 저장한 HTTP 요청 파일 기반 점검' },
    ],
    defenseNote: '100% Prepared Statement 적용으로 자동화 스캐너의 모든 페이로드를 근본적으로 무력화할 수 있습니다.',
    officialSite: 'https://sqlmap.org',
  },
  {
    id: 'john-hashcat',
    name: 'John the Ripper / Hashcat',
    category: 'crypto',
    categoryLabel: '암호/인증',
    purpose: '자사 시스템의 비밀번호 해시 정책이 얼마나 견고한지 오프라인 강도를 감사하는 도구',
    difficulty: '중급',
    howItWorks:
      '유출 모의 테스트용 해시값에 사전 단어와 규칙을 조합해 추측 가능한 약한 비밀번호(예: Password123!)가 쓰였는지 확인합니다.',
    commands: [
      { cmd: 'john --wordlist=rockyou.txt hashes.txt', desc: '사전 파일 기반 해시 강도 점검' },
      { cmd: 'john --show hashes.txt', desc: '약한 비밀번호로 식별된 항목 요약 확인' },
    ],
    defenseNote: 'Argon2id 또는 bcrypt와 사용자별 고유 솔트(Salt)를 사용하고 최소 12자 이상 비밀번호 및 MFA를 적용합니다.',
    officialSite: 'https://www.openwall.com/john/',
  },
  {
    id: 'metasploit',
    name: 'Metasploit Framework',
    category: 'system',
    categoryLabel: '리눅스/환경',
    purpose: '알려진 취약점(CVE)이 실제 패치되었는지 재현 검증하는 모듈형 보안 점검 프레임워크',
    difficulty: '중급',
    howItWorks:
      '취약점 스캐너, 보조 모듈(Auxiliary), 검증용 페이로드가 통합되어 있어 기업 환경의 패치 누락 여부를 표준화된 방식으로 확인합니다.',
    commands: [
      { cmd: 'msfconsole -q', desc: '배너 없이 깔끔한 대화형 콘솔 시작' },
      { cmd: 'search type:auxiliary http_version', desc: '특정 서비스 점검용 보조 모듈 검색' },
    ],
    defenseNote: '운영체제와 오픈소스 라이브러리의 정기 보안 패치(CVSS Critical/High 우선)와 자산 인벤토리 관리가 핵심입니다.',
    officialSite: 'https://www.metasploit.com',
  },
  {
    id: 'kali-docker',
    name: 'Kali Linux & Docker',
    category: 'system',
    categoryLabel: '리눅스/환경',
    purpose: '보안 도구가 기본 탑재된 실습 OS와 몇 초 만에 띄우고 버리는 격리 취약점 컨테이너 환경',
    difficulty: '입문',
    howItWorks:
      '호스트 PC를 오염시키지 않고 가상머신이나 Docker 브리지 네트워크 안에서 안전하게 공격·방어 실험을 반복할 수 있게 해줍니다.',
    commands: [
      { cmd: 'docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop', desc: '로컬 전용으로 OWASP Juice Shop 실행' },
      { cmd: 'sudo apt update && sudo apt upgrade -y', desc: 'Kali Linux 도구 및 보안 패치 최신 유지' },
    ],
    defenseNote: '실습 컨테이너는 항상 127.0.0.1 루프백 주소에만 바인딩해 공용 네트워크로 노출되지 않도록 설정합니다.',
    officialSite: 'https://www.kali.org',
  },
];

export const SETUP_CHECKLIST: SetupChecklistItem[] = [
  {
    id: 'setup-1',
    group: '지식 및 환경',
    title: '권장 PC 사양 및 가상화 활성화',
    detail: '가상머신(Kali + 타깃 1대)을 동시에 안정적으로 돌리기 위한 최소 환경입니다.',
    recommended: 'RAM 16GB (최소 8GB), 여유 SSD 60GB+, BIOS/UEFI VT-x/AMD-V 켜기',
  },
  {
    id: 'setup-2',
    group: '지식 및 환경',
    title: '가상화 도구 & Docker 설치',
    detail: '호스트 OS와 완전히 분리된 실험 환경을 만들고 스냅샷으로 언제든 복구합니다.',
    recommended: 'VirtualBox / VMware / UTM (macOS) + Docker Desktop',
  },
  {
    id: 'setup-3',
    group: '지식 및 환경',
    title: '기초 프로그래밍 및 리눅스 학습',
    detail: '단순한 도구 사용자가 아닌 원리를 이해하는 보안가가 되기 위한 핵심 언어입니다.',
    recommended: 'Linux Bash, Python 3 (requests, socket), HTML/JavaScript/SQL 기초',
  },
  {
    id: 'setup-4',
    group: '지식 및 환경',
    title: '브라우저 프록시 & 분석 도구 준비',
    detail: '웹 요청을 한 줄씩 읽고 헤더·쿠키 동작을 관찰하기 위한 기본 워크벤치입니다.',
    recommended: 'Chrome/Firefox 개발자 도구 + Burp Suite Community Edition',
  },
  {
    id: 'plat-1',
    group: '합법 실습 플랫폼',
    title: 'PortSwigger Web Security Academy',
    detail: 'Burp Suite 제작사가 무료로 제공하는 세계 최고 수준의 웹 보안 실습 랩입니다.',
    recommended: '웹 해킹(SQLi, XSS, CSRF, SSRF, OAuth) 입문~실전 필수',
  },
  {
    id: 'plat-2',
    group: '합법 실습 플랫폼',
    title: 'TryHackMe',
    detail: '브라우저 안에서 가이드와 함께 단계별로 리눅스·네트워크·모의해킹을 배우는 플랫폼입니다.',
    recommended: '완전 초보자의 첫 번째 guided 모의해킹 실습 코스로 추천',
  },
  {
    id: 'plat-3',
    group: '합법 실습 플랫폼',
    title: 'OverTheWire (Bandit)',
    detail: 'SSH로 접속해 숨겨진 비밀번호를 찾으며 리눅스 명령어를 체득하는 무료 워게임입니다.',
    recommended: '리눅스 터미널 기초 체력을 기르기에 가장 효율적인 코스',
  },
  {
    id: 'plat-4',
    group: '합법 실습 플랫폼',
    title: 'OWASP Juice Shop (로컬 Docker)',
    detail: '현대적 SPA 웹 애플리케이션에 의도적으로 다양한 OWASP 취약점을 심은 오픈소스 앱입니다.',
    recommended: '외부 인터넷 없이 127.0.0.1에서 무제한 안전하게 실습 가능',
  },
];
