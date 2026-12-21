import { RoadmapStage } from '../types';

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1',
    number: '01',
    title: '입문과 법적 윤리',
    subtitle: '윤리적 해킹의 정의, 법적 경계, 모의해킹(PTES) 전체 흐름',
    level: '입문',
    estimatedTime: '30분',
    overview:
      '해킹 기술을 익히기 전 가장 먼저 이해해야 할 것은 "무엇이 합법적인 보안 점검인가"입니다. 권한 없는 시스템 접근은 정보통신망법 위반으로 형사 처벌 대상이 되며, 윤리적 해커는 사전 서면 허가와 명확한 범위(Scope) 안에서만 점검합니다.',
    objectives: [
      '화이트해커·그레이해커·블랙해커의 차이를 명확히 구분할 수 있습니다.',
      '대한민국 정보통신망법상 금지되는 행위와 합법적 실습 경계를 압니다.',
      '실무 모의해킹 표준 절차(PTES) 5단계의 흐름을 이해합니다.',
    ],
    lessons: [
      {
        id: 'l-1-1',
        title: '윤리적 해킹의 개념과 해커 분류',
        duration: '12분',
        summary:
          '해킹은 본래 시스템의 동작 원리를 깊이 이해하고 한계를 탐구하는 기술입니다. 악의적 침해와 달리 윤리적 해킹은 조직의 동의를 얻어 취약점을 먼저 발견하고 방어책을 제시합니다.',
        keyPoints: [
          '화이트해커(White Hat): 기업·기관과 계약을 맺거나 버그 바운티 프로그램 범위 내에서 취약점을 찾아 제보하는 보안 전문가입니다.',
          '블랙해커(Black Hat): 허가 없이 시스템에 침입해 금전적 이득, 데이터 유출, 서비스 마비를 일으키는 불법 행위자입니다.',
          '그레이해커(Gray Hat): 악의는 없으나 사전 동의 없이 점검하는 경우로, 실정법상 동일하게 처벌받을 수 있으므로 절대 피해야 합니다.',
          '레드팀(Red Team) vs 블루팀(Blue Team): 공격 시나리오를 모의하는 팀과 탐지·대응을 수행하는 팀이 협력해 전체 보안을 강화합니다.',
        ],
        procedure: [
          {
            step: '1. 사전 합의 및 범위 확정 (Pre-Engagement)',
            detail: '점검 대상 도메인·IP, 허용 시간, 금지 행위(DoS 등), 비상 연락망을 문서(RoE, Rules of Engagement)로 확정합니다.',
          },
          {
            step: '2. 정보 수집 및 위협 모델링 (Reconnaissance)',
            detail: '공개된 정보와 허용된 스캐닝으로 공격 표면(Attack Surface)을 파악합니다.',
          },
          {
            step: '3. 취약점 분석 및 검증 (Vulnerability Analysis)',
            detail: '오탐을 줄이기 위해 발견된 약점이 실제 위험으로 이어지는지 안전한 환경에서 재현합니다.',
          },
          {
            step: '4. 위험도 평가 및 보고 (Reporting)',
            detail: 'CVSS 점수와 재현 절차, 근본적인 코드·설정 수정 방법을 경영진과 개발팀이 이해할 수 있게 정리합니다.',
          },
        ],
        defenseTips: [
          '모든 실습은 본인이 직접 소유한 가상머신, Docker 컨테이너, 또는 공식 허가된 CTF 플랫폼에서만 진행하세요.',
          '타인의 웹사이트에 포트 스캔이나 취약점 점검 도구를 실행하는 것만으로도 침입 시도로 간주되어 법적 책임을 질 수 있습니다.',
          '실제 서비스에서 우연히 취약점을 발견했다면 추가 탐색을 즉시 멈추고 KISA 보안취약점 신고포상제 또는 공식 보안 채널로 제보하세요.',
        ],
        check: {
          question: '다음 중 법적으로 안전한 보안 점검 행동은 무엇인가요?',
          options: [
            '평소 자주 쓰는 쇼핑몰의 로그인 창에 SQL 인젝션을 시험해 본다.',
            '사전 서면 계약 및 범위(RoE)가 확정된 대상 또는 본인 로컬 가상 랩에서 점검한다.',
            '취약점을 알릴 목적이라면 허가 없이 관리자 페이지에 접속해 화면만 캡처한다.',
          ],
          correctIndex: 1,
          explanation:
            '좋은 의도라 하더라도 소유자의 사전 허가 없이 시스템을 점검하거나 접속하는 행위는 정보통신망법 위반입니다. 항상 허가된 범위(RoE) 또는 격리된 개인 실습 환경을 사용해야 합니다.',
        },
      },
      {
        id: 'l-1-2',
        title: '모의해킹(PTES)과 정보통신망법 핵심',
        duration: '15분',
        summary:
          '한국의 정보통신망 이용촉진 및 정보보호 등에 관한 법률 제48조는 정당한 접근 권한 없이 정보통신망에 침입하는 행위와 악성 프로그램 전달을 엄격히 금지합니다.',
        keyPoints: [
          '정보통신망법 제48조 1항: 정당한 접근권한 없이 또는 허용된 권한을 넘어 정보통신망에 침입해서는 안 됩니다.',
          '버그 바운티(Bug Bounty): 기업이 사전에 공개한 자산 목록과 테스트 규칙을 따르는 조건으로 취약점 제보에 보상을 지급하는 합법적 제도입니다.',
          'PTES 7단계 요약: 사전 교류 → 정보 수집 → 위협 모델링 → 취약점 분석 → 익스플로잇 검증 → 사후 활동 개념 → 보고서 작성.',
          '모든 테스트 기록(요청/응답 로그, 수행 시각)은 감사를 위해 타임스탬프와 함께 투명하게 보관합니다.',
        ],
        procedure: [
          {
            step: '대상 범위(In-Scope) 확인',
            detail: 'example.com이 허용돼도 third-party.example.com이나 결제 외부 모듈은 범위 제외(Out-of-Scope)일 수 있습니다.',
          },
          {
            step: '파괴적 테스트 금지 원칙',
            detail: '데이터 삭제, 계정 대량 잠금, 트래픽 폭주(DoS)는 업무 장애를 유발하므로 원칙적으로 제외합니다.',
          },
          {
            step: '증거 수집 최소화',
            detail: '개인정보 원본을 대량 다운로드하지 않고 본인 테스트 계정 또는 최소한의 증적 화면만 확보합니다.',
          },
        ],
        defenseTips: [
          '기업은 security.txt 파일을 웹 루트(/.well-known/security.txt)에 배치해 화이트해커가 안전하게 제보할 수 있는 공식 연락처를 제공하세요.',
          'Vulnerability Disclosure Program(VDP)을 운영하면 외부 보안 연구원과의 오해를 줄이고 선제적으로 패치할 수 있습니다.',
        ],
        check: {
          question: '버그 바운티 참가 시 가장 먼저 확인해야 할 문서는 무엇인가요?',
          options: [
            '범위(In-Scope / Out-of-Scope) 및 허용 테스트 규칙 정책',
            '회사 대표의 개인 SNS 계정 목록',
            '다른 해커가 공개한 유출 비밀번호 파일',
          ],
          correctIndex: 0,
          explanation:
            '허용된 도메인과 금지된 공격 기법을 명시한 Scope 정책을 벗어나면 버그 바운티라도 법적 보호를 받지 못합니다.',
        },
      },
    ],
  },
  {
    id: 'stage-2',
    number: '02',
    title: '필수 기초와 환경 준비',
    subtitle: '네트워크(TCP/IP), HTTP, 리눅스 명령어, 안전한 가상 실습 환경',
    level: '기초',
    estimatedTime: '60분',
    overview:
      '해킹 도구만 외우는 학습은 금방 한계에 부딪힙니다. 네트워크 패킷이 어떻게 오가는지, 리눅스 권한 구조가 어떻게 작동하는지, 브라우저와 서버가 HTTP로 어떤 데이터를 주고받는지 이해해야 진짜 취약점이 보입니다.',
    objectives: [
      'TCP 3-Way Handshake와 주요 포트 번호(22, 53, 80, 443, 3306 등)를 압니다.',
      'HTTP 요청 메서드, 헤더, 상태 코드, 쿠키·세션의 동작을 설명할 수 있습니다.',
      '호스트 OS와 완전히 분리된 가상머신(Kali Linux) 실습 환경을 설계할 수 있습니다.',
    ],
    lessons: [
      {
        id: 'l-2-1',
        title: '네트워크 기초: IP, 포트, TCP 3-Way Handshake',
        duration: '20분',
        summary:
          '모든 원격 서비스 점검은 IP 주소(컴퓨터 위치)와 포트 번호(실행 중인 프로그램 창구)의 조합을 이해하는 것에서 출발합니다.',
        keyPoints: [
          '잘 알려진 포트: SSH(22), DNS(53), HTTP(80), HTTPS(443), SMB(445), MySQL(3306), PostgreSQL(5432), RDP(3389).',
          'TCP 3-Way Handshake: 클라이언트가 SYN 전송 → 서버가 SYN+ACK 응답 → 클라이언트가 ACK 전송으로 연결이 수립됩니다.',
          '포트 스캔(SYN 스캔)은 바로 이 과정에서 서버가 SYN+ACK(열림)를 보내는지 RST(닫힘)를 보내는지 확인하는 원리입니다.',
          '공인 IP vs 사설 IP(10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16): 내부 실습 네트워크는 항상 사설 IP 대역과 Host-Only 모드로 격리합니다.',
        ],
        procedure: [
          {
            step: '1. DNS 질의로 IP 확인',
            detail: '브라우저에 도메인을 입력하면 DNS 서버(UDP/TCP 53)가 해당 이름을 숫자 IP 주소로 변환해 줍니다.',
          },
          {
            step: '2. TCP 연결 수립',
            detail: 'SYN → SYN+ACK → ACK 세 번의 패킷 교환으로 신뢰성 있는 양방향 통신 채널을 엽니다.',
          },
          {
            step: '3. TLS 암호화 협상 (HTTPS)',
            detail: '443 포트에서는 TLS 핸드셰이크를 통해 서버 인증서를 검증하고 대칭키를 교환해 중간자 도청을 방지합니다.',
          },
        ],
        codeExample: {
          title: '네트워크 연결 및 포트 상태 확인 예시',
          language: 'bash',
          secureLabel: '로컬 환경에서 열린 포트 점검 (리눅스)',
          secureCode: `# 현재 내 PC에서 리스닝 중인 TCP/UDP 포트와 프로세스 확인
ss -tulnp

# 특정 도메인의 DNS 레코드 조회
dig academy.local A

# HTTP 응답 헤더만 빠르게 확인
curl -I https://example.com`,
          explanation:
            '실제 공격자뿐 아니라 방어자(시스템 관리자)도 ss -tulnp 명령으로 의도치 않게 외부에 열린 서비스가 없는지 수시로 점검합니다.',
        },
        defenseTips: [
          '데이터베이스 포트(3306, 5432, 6379)는 절대 인터넷(0.0.0.0)에 직접 노출하지 말고 내부망 또는 SSH 터널로만 접근하게 설정하세요.',
          '방화벽은 기본 차단(Default Deny) 정책을 적용하고 꼭 필요한 서비스 포트만 허용합니다.',
        ],
        check: {
          question: 'TCP 3-Way Handshake의 올바른 패킷 순서는 무엇인가요?',
          options: ['ACK → SYN → FIN', 'SYN → SYN+ACK → ACK', 'GET → 200 OK → FIN'],
          correctIndex: 1,
          explanation:
            'TCP 연결은 클라이언트의 SYN, 서버의 SYN+ACK, 클라이언트의 ACK 순서로 수립됩니다.',
        },
        relatedLabId: 'terminal',
      },
      {
        id: 'l-2-2',
        title: '리눅스 필수 명령어와 격리 실습 환경 구성',
        duration: '20분',
        summary:
          '보안 도구의 대부분은 리눅스 환경에서 가장 잘 동작합니다. 파일 시스템 탐색, 권한 비트(rwx), 파이프라인(|), 가상머신 네트워크 격리는 필수 기본기입니다.',
        keyPoints: [
          '핵심 파일 탐색 명령어: pwd, ls -la, cd, cat, less, find, grep, chmod, chown, ps aux.',
          '리눅스 파일 권한: r(4, 읽기), w(2, 쓰기), x(1, 실행). 예를 들어 755는 소유자 rwx, 그룹 r-x, 기타 r-x입니다.',
          '실습 환경 3요소: 호스트 PC + 가상화 도구(VirtualBox/VMware/UTM) + 공격용 VM(Kali Linux) 및 취약 실습 컨테이너(OWASP Juice Shop, DVWA).',
          '스냅샷(Snapshot) 기능: 실험 중 설정이 망가져도 10초 만에 깨끗한 상태로 복구할 수 있습니다.',
        ],
        procedure: [
          {
            step: '1. 가상화 소프트웨어 설치',
            detail: 'CPU 가상화(VT-x/AMD-V)를 활성화하고 VirtualBox, VMware Workstation, 또는 Apple Silicon에서는 UTM/Docker를 설치합니다.',
          },
          {
            step: '2. 네트워크 어댑터 격리',
            detail: '취약한 실습 VM(DVWA 등)은 절대 외부와 통신되는 Bridged 모드로 두지 말고 Host-Only 또는 내부 전용 Docker 브리지 네트워크에 둡니다.',
          },
          {
            step: '3. 리눅스 터미널 숙달',
            detail: 'ls, grep, awk, pipe(|) 조합으로 로그 파일에서 원하는 IP와 에러 패턴을 빠르게 추출하는 습관을 들입니다.',
          },
        ],
        codeExample: {
          title: '자주 쓰는 리눅스 로그 분석 명령 조합',
          language: 'bash',
          secureLabel: '웹 서버 접근 로그에서 에러 요청 찾기',
          secureCode: `# 권한 포함 전체 파일 목록 확인
ls -la /var/www/html

# 로그에서 404 또는 500 에러가 발생한 줄만 필터링
grep -E " (404|500) " access.log | head -n 20

# 상위 요청 IP 빈도 집계
awk '{print $1}' access.log | sort | uniq -c | sort -rn | head -n 10`,
          explanation:
            '파이프(|)는 앞 명령의 출력을 다음 명령의 입력으로 넘겨줍니다. 로그 분석, 정찰 결과 정리, 침해 사고 조사 모두에 활용됩니다.',
        },
        defenseTips: [
          '최소 권한 원칙: 웹 서버 프로세스나 실습 스크립트는 절대 root 계정으로 상시 실행하지 마세요.',
          '취약한 실습 컨테이너(OWASP Juice Shop 등)는 127.0.0.1:3000처럼 루프백 주소에만 바인딩해 외부 네트워크 노출을 막으세요.',
        ],
        check: {
          question: '취약한 실습용 웹 서버(예: DVWA)를 가상머신에 띄울 때 가장 안전한 네트워크 모드는?',
          options: [
            '공유기 포트포워딩으로 외부에 전체 공개',
            'Host-Only 또는 내부 전용 격리 네트워크',
            '공용 카페 와이파이 Bridged 모드',
          ],
          correctIndex: 1,
          explanation:
            '의도적으로 취약하게 만든 실습 서버를 외부망에 노출하면 실제 공격자에게 그대로 장악당할 수 있으므로 반드시 Host-Only 등으로 격리해야 합니다.',
        },
        relatedLabId: 'terminal',
      },
      {
        id: 'l-2-3',
        title: 'HTTP 프로토콜과 보안 헤더의 역할',
        duration: '20분',
        summary:
          '웹 해킹의 90%는 브라우저가 보내는 HTTP 요청과 서버가 돌려주는 응답의 구조를 읽고 변조하는 원리에서 시작됩니다.',
        keyPoints: [
          '요청 구성: 시작 줄(GET /login HTTP/1.1), 헤더(Host, Cookie, User-Agent, Authorization), 본문(Body).',
          '주요 상태 코드: 200(성공), 301/302(리다이렉트), 401(인증 필요), 403(권한 거부), 404(없음), 500(서버 오류).',
          '쿠키 보안 속성: HttpOnly(JS 접근 차단), Secure(HTTPS에서만 전송), SameSite(CSRF 완화).',
          '핵심 보안 응답 헤더: Content-Security-Policy(CSP), Strict-Transport-Security(HSTS), X-Frame-Options, X-Content-Type-Options.',
        ],
        procedure: [
          {
            step: '1. 개발자 도구(F12) Network 탭 열기',
            detail: '버튼을 누를 때마다 실제로 어떤 URL, 메서드, JSON 페이로드가 서버로 전송되는지 관찰합니다.',
          },
          {
            step: '2. 서버 응답 헤더 확인',
            detail: 'Set-Cookie에 HttpOnly와 Secure 플래그가 빠졌는지, Server 헤더에 버전 정보가 과도하게 노출되는지 점검합니다.',
          },
          {
            step: '3. 인증·인가 분리 점검',
            detail: '클라이언트가 보낸 user_id 파라미터만 믿지 않고 서버 세션에서 실제 소유권을 검증하는지 확인합니다.',
          },
        ],
        defenseTips: [
          '모든 인증 쿠키에는 HttpOnly; Secure; SameSite=Lax(또는 Strict)를 기본 적용하세요.',
          'HTTPS 전환 후 HSTS 헤더를 내려 SSL 스트립(다운그레이드) 공격을 예방합니다.',
        ],
        check: {
          question: '자바스크립트(document.cookie)로 세션 쿠키를 탈취하지 못하도록 막는 쿠키 속성은?',
          options: ['HttpOnly', 'Path=/', 'Max-Age=3600'],
          correctIndex: 0,
          explanation:
            'HttpOnly 속성이 지정된 쿠키는 HTTP 통신에만 실리며 브라우저 내 JavaScript에서 접근할 수 없어 XSS로 인한 세션 탈취 피해를 크게 줄입니다.',
        },
        relatedLabId: 'http',
      },
    ],
  },
  {
    id: 'stage-3',
    number: '03',
    title: '정찰과 정보 수집',
    subtitle: '수동 정찰(OSINT), 능동 스캐닝(Nmap), 공격 표면 지도 그리기',
    level: '중급',
    estimatedTime: '45분',
    overview:
      '실제 보안 점검에서 가장 많은 시간을 투자하는 단계가 바로 정찰(Reconnaissance)입니다. 대상이 어떤 기술 스택과 포트, 서브도메인을 외부에 노출하고 있는지 파악하면 점검 우선순위가 명확해집니다.',
    objectives: [
      '수동 정찰(Passive Recon)과 능동 스캐닝(Active Scanning)의 차이를 구분합니다.',
      'Nmap 주요 옵션(-sS, -sV, -p-, -O)의 동작 원리를 이해합니다.',
      '불필요한 정보 노출을 줄이는 방어 관점의 하드닝 방법을 제시할 수 있습니다.',
    ],
    lessons: [
      {
        id: 'l-3-1',
        title: '수동 정찰(OSINT)과 공격 표면 식별',
        duration: '20분',
        summary:
          '대상 서버에 직접 패킷을 보내지 않고 공개된 기록만으로 인프라 구조를 파악하는 기법을 수동 정찰(Passive Reconnaissance)이라고 합니다.',
        keyPoints: [
          'WHOIS 및 DNS 기록: 도메인 등록 기관, 네임서버, 메일 서버(MX), SPF/DMARC 설정(TXT)을 확인합니다.',
          '인증서 투명성 로그(Certificate Transparency): 공개 발급된 TLS 인증서 목록에서 잊혀진 개발·스테이징 서브도메인을 찾을 수 있습니다.',
          '검색 연산자(Google Dorking): site:, inurl:, filetype: 등으로 의도치 않게 색인된 설정 파일이나 문서가 없는지 자기 자산을 점검합니다.',
          '기술 스택 지문 식별(Fingerprinting): HTTP 응답 헤더, HTML 구조, JS 라이브러리 버전으로 구버전 프레임워크 사용 여부를 판단합니다.',
        ],
        procedure: [
          {
            step: '1. 도메인 및 서브도메인 인벤토리 작성',
            detail: '공식 소유 도메인 목록과 오래된 테스트 서버가 남아 있는지 대조합니다.',
          },
          {
            step: '2. 공개 저장소 비밀정보 점검',
            detail: 'Git 커밋 이력에 API 키, DB 비밀번호, .env 파일이 실수로 올라가지 않았는지 스캔합니다.',
          },
          {
            step: '3. 방어적 우선순위 정리',
            detail: '외부에 불필요하게 노출된 관리자 콘솔이나 개발 서버부터 즉시 접근 제어를 적용합니다.',
          },
        ],
        defenseTips: [
          '로봇 배제 표준(robots.txt)에 /admin 같은 민감 경로를 적어두면 오히려 경로를 알려주는 셈이 되므로 인증/IP 제한으로 보호하세요.',
          '개발·스테이징 환경은 VPN 또는 IP 화이트리스트 뒤에 배치해 검색엔진에 노출되지 않게 합니다.',
        ],
        check: {
          question: '대상 서버와 직접 네트워크 패킷을 주고받지 않는 정보 수집 방식은?',
          options: [
            '수동 정찰 (Passive Reconnaissance)',
            '능동 포트 스캐닝 (Active Scanning)',
            '무차별 대입 공격 (Brute Force)',
          ],
          correctIndex: 0,
          explanation:
            '공개 DNS, 인증서 투명성 로그, 검색엔진 등 제3자 공개 정보를 활용하는 방식을 수동 정찰이라 합니다.',
        },
        relatedLabId: 'terminal',
      },
      {
        id: 'l-3-2',
        title: 'Nmap 포트 스캐닝 원리와 방어',
        duration: '25분',
        summary:
          'Nmap은 네트워크 보안 감사에서 가장 널리 쓰이는 표준 도구입니다. 열린 포트와 실행 중인 서비스 버전을 정확히 파악해 패치가 필요한 소프트웨어와 잘못 열린 창구를 찾아냅니다.',
        keyPoints: [
          '-sS (SYN 스캔): 완전한 3-Way Handshake를 맺지 않고 SYN+ACK 응답 확인 후 RST를 보내 상태를 판별합니다.',
          '-sV (버전 탐지): 열린 포트에 프로브를 보내 Apache, OpenSSH 등의 정확한 버전 배너를 수집합니다.',
          '-p- (전체 포트): 기본 1,000개 포트가 아닌 1~65535번 전체 포트를 점검해 숨겨진 서비스(예: 8080, 9200)를 놓치지 않습니다.',
          '포트 상태 3분류: open(서비스 수신 중), closed(도달 가능하나 서비스 없음), filtered(방화벽 등으로 응답 차단).',
        ],
        procedure: [
          {
            step: '1. 빠른 서비스 스캔 (로컬/허가 대상)',
            detail: 'nmap -sV -T4 10.0.2.15 형태로 기본 주요 포트와 서비스 버전을 먼저 파악합니다.',
          },
          {
            step: '2. 전체 TCP 포트 확인',
            detail: 'nmap -p- --min-rate 1000 10.0.2.15로 비표준 포트에 떠 있는 관리 도구를 확인합니다.',
          },
          {
            step: '3. 패치 및 노출 축소 검토',
            detail: '발견된 서비스 버전의 알려진 취약점(CVE)을 조회하고 불필요한 포트를 닫습니다.',
          },
        ],
        codeExample: {
          title: '허가된 내부 실습망에서의 Nmap 기본 사용법',
          language: 'bash',
          secureLabel: '안전한 로컬 실습 IP 대상 스캔 예시',
          secureCode: `# 서비스 버전과 기본 스크립트 점검 (사설 격리망 예시)
nmap -sV -sC 10.0.2.15

# 특정 웹·DB 포트만 지정 점검
nmap -p 22,80,443,3306,8080 10.0.2.15

# 결과를 XML/텍스트로 저장해 보고서 증적으로 활용
nmap -sV -oA recon_result 10.0.2.15`,
          explanation:
            '실무에서는 항상 계약된 IP 대역에 대해서만 실행하며, -oA 옵션으로 점검 증거를 파일로 남겨 보고서 작성과 조치 후 재검증에 사용합니다.',
        },
        defenseTips: [
          'IDS/IPS 및 방화벽에서 비정상적인 대량 SYN 패킷을 탐지하고 속도를 제한(Rate Limiting)합니다.',
          '서버 설정에서 ServerTokens Prod(Apache), server_tokens off(Nginx) 등으로 불필요한 버전 배너 노출을 최소화합니다.',
        ],
        check: {
          question: 'Nmap 결과에서 포트 상태가 "filtered"로 표시되는 가장 일반적인 이유는?',
          options: [
            '방화벽이나 패킷 필터가 프로브를 차단하여 응답이 오지 않음',
            '해당 포트에 최신 웹 서버가 정상 작동 중임',
            '서버 하드디스크가 가득 찼음',
          ],
          correctIndex: 0,
          explanation:
            'filtered는 방화벽 규칙이나 네트워크 필터링 때문에 포트가 열려 있는지 닫혀 있는지 판별할 수 없는 상태를 의미합니다.',
        },
        relatedLabId: 'terminal',
      },
    ],
  },
  {
    id: 'stage-4',
    number: '04',
    title: '웹 애플리케이션 취약점',
    subtitle: 'OWASP Top 10 핵심 원리: SQLi, XSS, 접근 제어(IDOR), CSRF',
    level: '중급',
    estimatedTime: '65분',
    overview:
      '현대 기업이 가장 많이 노출하는 공격 표면은 웹 서비스와 API입니다. OWASP Top 10은 전 세계 보안 커뮤니티가 선정한 가장 위험한 웹 취약점 목록이며, 공격 원리와 안전한 코드 작성법을 1:1로 짝지어 익히는 것이 핵심입니다.',
    objectives: [
      'SQL 인젝션이 발생하는 원리와 Prepared Statement(매개변수화 쿼리) 방어를 설명할 수 있습니다.',
      'XSS의 종류(Stored, Reflected, DOM)와 출력 이스케이프·CSP 방어를 이해합니다.',
      'IDOR(안전하지 않은 직접 객체 참조)와 CSRF를 방지하는 서버 검증 로직을 설계할 수 있습니다.',
    ],
    lessons: [
      {
        id: 'l-4-1',
        title: 'SQL 인젝션 (SQL Injection) 원리와 방어',
        duration: '25분',
        summary:
          '사용자 입력을 문자열 그대로 SQL 쿼리에 이어 붙이면 입력값이 "데이터"가 아니라 "명령어"로 해석되어 인증 우회나 데이터 유출이 발생합니다.',
        keyPoints: [
          '근본 원인: 코드(SQL 구문)와 데이터(사용자 입력)의 경계가 무너진 문자열 연결 방식.',
          '대표 증상: 로그인 창에 참(True) 조건을 만드는 특수문자 조합을 넣었을 때 비밀번호 검증이 우회됨.',
          '가장 확실한 방어: Prepared Statement(바인드 변수)를 사용하면 DB 드라이버가 입력을 순수 데이터로만 취급합니다.',
          '보조 방어: DB 계정에 최소 권한(SELECT/INSERT 등 필요한 테이블만) 부여, 오류 메시지 상세 출력 금지.',
        ],
        procedure: [
          {
            step: '1. 입력 지점 식별',
            detail: '검색창, 로그인 폼, 정렬 기준, URL 쿼리 파라미터 등 DB 조회에 관여하는 모든 입력을 나열합니다.',
          },
          {
            step: '2. 쿼리 구조 비교 (코드 리뷰)',
            detail: '문자열 템플릿(`${input}`)으로 SQL을 조립하는 패턴을 찾아 매개변수화 쿼리로 교체합니다.',
          },
          {
            step: '3. 재검증',
            detail: 'SQL 인젝션 랩에서 동일한 특수문자 페이로드를 넣어도 단순 문자열로만 검색되어 실패하는지 확인합니다.',
          },
        ],
        codeExample: {
          title: '로그인 쿼리 비교: 문자열 연결 vs Prepared Statement',
          language: 'typescript',
          vulnerableLabel: '취약한 코드 (문자열 직접 연결)',
          vulnerableCode: `const query =
  "SELECT id, role FROM users " +
  "WHERE username = '" + username + "' " +
  "AND password = '" + password + "'";
db.execute(query); // 입력이 SQL 구문 자체를 변형할 수 있음`,
          secureLabel: '안전한 코드 (Prepared Statement / 바인드 변수)',
          secureCode: `const query =
  "SELECT id, role FROM users " +
  "WHERE username = ? AND password_hash = ?";
db.execute(query, [username, hashedPassword]);
// DB가 ? 자리에 들어온 값을 명령어가 아닌 리터럴 데이터로만 처리`,
          explanation:
            '단순히 따옴표 몇 개를 replace로 지우는 블랙리스트 필터링은 쉽게 우회됩니다. 항상 매개변수화된 쿼리(또는 안전한 ORM 메서드)를 사용해야 합니다.',
        },
        defenseTips: [
          '모든 DB 조회는 Prepared Statement 또는 ORM 바인드 변수를 100% 의무화합니다.',
          '동적 정렬 컬럼(ORDER BY)처럼 바인드 변수를 쓰기 어려운 값은 허용된 문자열 화이트리스트(allowlist)로 검증합니다.',
        ],
        check: {
          question: 'SQL 인젝션을 근본적으로 차단하는 가장 올바른 방법은?',
          options: [
            'Prepared Statement(매개변수화 쿼리) 사용',
            '입력 문자열에서 "OR" 단어만 1회 삭제',
            '프론트엔드 입력창의 maxLength만 20자로 제한',
          ],
          correctIndex: 0,
          explanation:
            'Prepared Statement는 SQL 구문의 구조와 사용자 데이터를 프로토콜 수준에서 완전히 분리하므로 특수문자를 입력해도 쿼리가 변조되지 않습니다.',
        },
        relatedLabId: 'sqli',
      },
      {
        id: 'l-4-2',
        title: 'XSS (크로스 사이트 스크립팅)와 CSP',
        duration: '20분',
        summary:
          '검증되지 않은 사용자 입력이 HTML 문서에 그대로 삽입되어 다른 사용자의 브라우저에서 악성 스크립트가 실행되는 취약점입니다.',
        keyPoints: [
          'Stored XSS(저장형): 게시글·댓글처럼 DB에 저장되어 열람하는 모든 사용자에게 실행됩니다.',
          'Reflected XSS(반사형): 검색어 등 URL 파라미터가 응답 HTML에 그대로 반영될 때 발생합니다.',
          'DOM-based XSS: 서버가 아닌 클라이언트 JavaScript가 innerHTML, document.write 등으로 안전하지 않게 DOM을 조작할 때 발생합니다.',
          '피해 범위: 세션 쿠키 탈취(HttpOnly 미설정 시), 사용자 권한 도용 API 호출, 가짜 로그인 화면 변조.',
        ],
        procedure: [
          {
            step: '1. 출력 컨텍스트 파악',
            detail: '입력값이 HTML 본문, 속성값, JavaScript 변수, URL 중 어디에 삽입되는지 확인합니다.',
          },
          {
            step: '2. 문맥별 이스케이프 적용',
            detail: 'React의 기본 JSX 바인딩이나 textContent를 사용하고, 리치 HTML이 필요할 때만 검증된 새니타이저(DOMPurify 등)를 거칩니다.',
          },
          {
            step: '3. CSP(Content Security Policy) 추가',
            detail: '인라인 스크립트 실행을 제한해 설령 이스케이프 누락이 발생해도 2차 방어선 역할을 하게 합니다.',
          },
        ],
        codeExample: {
          title: '사용자 댓글 출력: 위험한 DOM 삽입 vs 안전한 텍스트 바인딩',
          language: 'typescript',
          vulnerableLabel: '취약한 코드 (HTML 원문 삽입)',
          vulnerableCode: `// 사용자가 입력한 <img src=x onerror=...> 등이 HTML로 해석됨
container.innerHTML = userComment;`,
          secureLabel: '안전한 코드 (자동 이스케이프 / textContent)',
          secureCode: `// React JSX({userComment}) 또는 textContent는 HTML 태그를 문자열로만 표시
container.textContent = userComment;
// 필요 시 응답 헤더: Content-Security-Policy: default-src 'self'`,
          explanation:
            'innerHTML이나 dangerouslySetInnerHTML은 특수한 경우가 아니면 피하고, 꼭 사용해야 한다면 DOMPurify로 허용된 태그 화이트리스트만 통과시키세요.',
        },
        defenseTips: [
          '프레임워크의 자동 이스케이프 기능을 우회하지 않도록 코드 리뷰 린트 규칙을 설정합니다.',
          'Content-Security-Policy 헤더와 HttpOnly 쿠키를 함께 구성해 다층 방어(Defense in Depth)를 구축합니다.',
        ],
        check: {
          question: '게시판 댓글에 작성한 스크립트가 DB에 저장되어 다른 방문자 브라우저에서도 실행되는 XSS 유형은?',
          options: ['Stored XSS (저장형)', 'Reflected XSS (반사형)', 'CSRF'],
          correctIndex: 0,
          explanation:
            '공격 페이로드가 서버 DB에 저장된 채로 페이지를 조회하는 여러 피해자에게 반복 실행되는 유형이 Stored XSS입니다.',
        },
        relatedLabId: 'xss',
      },
      {
        id: 'l-4-3',
        title: '접근 제어 미흡(IDOR)과 CSRF 방어',
        duration: '20분',
        summary:
          '인증(Authentication, "누구인가")을 통과했더라도 인가(Authorization, "이 데이터에 접근할 권한이 있는가")를 매 요청마다 검증하지 않으면 타인의 정보가 그대로 노출됩니다.',
        keyPoints: [
          'IDOR(Broken Object Level Authorization): /api/orders/1001을 /api/orders/1002로 바꿨을 때 타인의 주문 내역이 조회되는 취약점.',
          'CSRF(Cross-Site Request Forgery): 로그인된 사용자의 브라우저 쿠키를 악용해 의도하지 않은 상태 변경 요청(송금, 비밀번호 변경)을 보내게 하는 공격.',
          '수평적 권한 상승(타 일반 사용자 데이터 접근) vs 수직적 권한 상승(일반 사용자가 관리자 API 호출).',
        ],
        procedure: [
          {
            step: '1. 두 개의 테스트 계정 준비 (A, B)',
            detail: 'A 계정으로 리소스를 생성한 뒤 B 계정의 세션으로 동일한 ID에 조회/수정/삭제 요청을 보내봅니다.',
          },
          {
            step: '2. 서버 소유권 검증 코드 확인',
            detail: 'WHERE id = ? 가 아니라 WHERE id = ? AND owner_id = ? 처럼 세션 사용자 ID를 반드시 조건에 포함합니다.',
          },
          {
            step: '3. 예측 불가능한 ID 및 CSRF 토큰 적용',
            detail: '외부 노출 식별자에 UUID를 사용하고, 쿠키 기반 상태 변경 요청에는 SameSite + CSRF 토큰을 검증합니다.',
          },
        ],
        defenseTips: [
          '프론트엔드에서 버튼을 숨기는 것은 보안이 아닙니다. 모든 권한 검사는 반드시 서버 API 계층에서 수행하세요.',
          '상태 변경 작업은 절대 GET 요청으로 처리하지 말고 POST/PUT/PATCH/DELETE 메서드를 사용합니다.',
        ],
        check: {
          question: 'API가 /api/invoices/1025 요청을 받을 때 IDOR을 막기 위한 필수 서버 검사는?',
          options: [
            '로그인 세션의 사용자 ID가 invoice 1025의 소유자인지 DB 조건에서 검증',
            '클라이언트 화면에서 다른 번호 링크를 숨기기',
            'HTTP 응답을 JSON 대신 XML로 반환하기',
          ],
          correctIndex: 0,
          explanation:
            'UUID만 쓰더라도 추측만 어려워질 뿐 근본 해결책은 아닙니다. 반드시 서버에서 현재 요청자가 해당 객체의 소유자인지 검증해야 합니다.',
        },
        relatedLabId: 'http',
      },
    ],
  },
  {
    id: 'stage-5',
    number: '05',
    title: '시스템·인증 보안과 권한 상승 개념',
    subtitle: '패스워드 해시 강도, 솔팅, 리눅스 권한 상승 점검, 탐지 로그',
    level: '실전',
    estimatedTime: '50분',
    overview:
      '초기 침투가 발생한 뒤 피해가 치명적으로 커지는 이유는 취약한 비밀번호 저장 방식과 과도한 시스템 권한 설정 때문입니다. 해시 암호화 원리와 대표적인 권한 상승(Privilege Escalation) 점검 포인트를 배웁니다.',
    objectives: [
      '인코딩·암호화·해시의 차이와 솔트(Salt)·느린 해시(Argon2/bcrypt)의 필요성을 이해합니다.',
      '엔트로피(Entropy) 개념으로 안전한 비밀번호 정책을 설계할 수 있습니다.',
      '리눅스 환경에서 자주 발견되는 권한 상승 설정 오류(sudo, SUID, 파일 권한)를 식별할 수 있습니다.',
    ],
    lessons: [
      {
        id: 'l-5-1',
        title: '비밀번호 저장, 해시와 솔트(Salt) 방어',
        duration: '25분',
        summary:
          'DB가 유출되었을 때 평문이나 단순 MD5/SHA-256으로 저장된 비밀번호는 최신 GPU 환경에서 순식간에 사전·무차별 대입 공격으로 복원될 수 있습니다.',
        keyPoints: [
          '인코딩(Base64/Hex): 누구나 되돌릴 수 있는 표현 변환으로, 보안 기능이 전혀 없습니다.',
          '단방향 해시(SHA-256): 복호화는 불가능하나 속도가 매우 빨라 오프라인 비밀번호 추측에 취약합니다.',
          '전용 비밀번호 해시(Argon2id, bcrypt, scrypt): 의도적으로 계산을 느리게 만들고 메모리를 사용해 GPU 대량 연산 비용을 폭증시킵니다.',
          '솔트(Salt): 사용자마다 고유한 난수를 비밀번호에 섞어 해싱하여 레인보우 테이블과 동일 비밀번호 노출을 차단합니다.',
        ],
        procedure: [
          {
            step: '1. 엔트로피 계산',
            detail: '문자 집합 크기(R)와 길이(L)에 대해 L × log₂(R) 비트로 무차별 대입 난이도를 추정합니다.',
          },
          {
            step: '2. 해시 알고리즘 점검',
            detail: '코드베이스에서 MD5, SHA-1, 솔트 없는 SHA-256으로 비밀번호를 저장하는지 검색합니다.',
          },
          {
            step: '3. 다중 요소 인증(MFA) 결합',
            detail: '비밀번호가 유출되더라도 TOTP/Passkey(FIDO2)로 계정 탈취를 차단합니다.',
          },
        ],
        defenseTips: [
          '신규 서비스의 비밀번호 해싱은 Argon2id 또는 bcrypt(cost 10~12 이상)를 표준으로 채택하세요.',
          '로그인 실패 횟수 제한(Rate Limiting) 및 점진적 대기 시간을 적용해 온라인 대입 공격을 억제합니다.',
        ],
        check: {
          question: '동일한 비밀번호를 쓰는 두 사용자의 DB 해시값이 서로 다르게 저장되도록 만드는 기법은?',
          options: ['사용자별 고유 솔트(Salt) 적용', 'Base64 두 번 인코딩', 'MD5로 길이 줄이기'],
          correctIndex: 0,
          explanation:
            '사용자마다 무작위로 생성한 고유 솔트(Salt)를 결합해 해싱하면 같은 비밀번호라도 해시값이 완전히 달라져 레인보우 테이블 공격을 무력화합니다.',
        },
        relatedLabId: 'password',
      },
      {
        id: 'l-5-2',
        title: '권한 상승 점검 포인트와 로그 감사',
        duration: '25분',
        summary:
          '보안 사고의 대부분은 낮은 권한의 계정이 잘못된 sudo 규칙, 위험한 SUID 바이너리, 미패치 커널을 통해 root/Administrator 권한으로 올라갈 때 발생합니다.',
        keyPoints: [
          'sudo 오설정 점검: sudo -l로 특정 계정이 비밀번호 없이 과도한 명령(편집기, 스크립트 인터프리터 등)을 root로 실행 가능한지 확인합니다.',
          'SUID/SGID 파일 감사: 실행 시 파일 소유자(주로 root) 권한으로 동작하는 비표준 바이너리를 최소화합니다.',
          '중요 파일 권한: /etc/shadow, SSH 개인키(~/.ssh/id_rsa, 600), 환경변수 파일(.env, 600)이 다른 사용자에게 열려 있지 않아야 합니다.',
          '로그 중앙화: 공격자가 로컬 로그를 지우지 못하도록 별도 SIEM/중앙 로그 서버로 실시간 전송합니다.',
        ],
        procedure: [
          {
            step: '1. 현재 권한 및 그룹 확인',
            detail: 'whoami, id, sudo -l 명령으로 계정에 부여된 실제 권한 범위를 감사(Audit)합니다.',
          },
          {
            step: '2. 커널 및 패키지 업데이트 점검',
            detail: 'uname -a로 운영체제 커널 버전을 확인하고 알려진 로컬 권한 상승(LPE) 패치 여부를 대조합니다.',
          },
          {
            step: '3. 정기 점검 자동화',
            detail: 'Lynis 같은 합법적 보안 감사 도구를 주기적으로 실행해 설정 약점을 점진적으로 줄여갑니다.',
          },
        ],
        codeExample: {
          title: '리눅스 서버 권한 하드닝 점검 명령 예시',
          language: 'bash',
          secureLabel: '관리자 자체 보안 감사 명령어',
          secureCode: `# 현재 계정의 id와 sudo 허용 규칙 확인
id && sudo -l

# SUID 비트가 설정된 실행 파일 목록 점검
find / -perm -4000 -type f 2>/dev/null

# SSH 개인키 및 환경설정 파일 권한 최소화
chmod 600 ~/.ssh/id_rsa .env`,
          explanation:
            '권한 상승 방지 핵심은 불필요한 SUID 제거, 엄격한 sudoers 화이트리스트, 정기 보안 패치, 그리고 중앙 로그 감시입니다.',
        },
        defenseTips: [
          'SSH root 직접 로그인(PermitRootLogin no)과 비밀번호 인증을 끄고 SSH 키 기반 인증을 사용하세요.',
          '컨테이너 환경에서는 privileged 모드 실행을 금지하고 읽기 전용 루트 파일시스템을 적용합니다.',
        ],
        check: {
          question: '리눅스 SSH 개인키 파일(~/.ssh/id_rsa)에 가장 적절한 권한 설정은?',
          options: ['600 (소유자만 읽기/쓰기)', '777 (모든 사용자 전체 허용)', '644 (모든 사용자 읽기 허용)'],
          correctIndex: 0,
          explanation:
            '개인키가 다른 계정에 노출되면 누구나 인증을 우회할 수 있으므로 소유자만 접근 가능한 600 권한을 적용해야 합니다.',
        },
        relatedLabId: 'crypto',
      },
    ],
  },
  {
    id: 'stage-6',
    number: '06',
    title: '위험도 평가와 결과 보고서 작성',
    subtitle: 'CVSS v3.1 점수 산정, 재현 절차 문서화, 패치 재검증(Retest)',
    level: '실전',
    estimatedTime: '40분',
    overview:
      '취약점을 찾아냈다고 보안 점검이 끝나지 않습니다. 개발팀이 원인을 정확히 이해하고 수정할 수 있도록 객관적 위험도(CVSS), 최소 재현 절차, 구체적인 코드 수정 방안을 담은 보고서를 작성할 때 비로소 윤리적 해킹이 완성됩니다.',
    objectives: [
      'CVSS v3.1 기본 지표(AV, AC, PR, UI, C, I, A)로 위험도를 계산할 수 있습니다.',
      '경영진 요약(Executive Summary)과 기술 상세(Technical Findings)를 분리해 작성합니다.',
      '조치 완료 후 패치 우회 가능성을 재검증(Retest)하는 절차를 이해합니다.',
    ],
    lessons: [
      {
        id: 'l-6-1',
        title: 'CVSS v3.1 위험도 평가와 실무 보고서 구조',
        duration: '20분',
        summary:
          '모든 취약점을 한꺼번에 고칠 수는 없습니다. 객관적인 국제 표준 CVSS v3.1 점수와 비즈니스 영향도를 결합해 무엇부터 패치할지 우선순위를 정합니다.',
        keyPoints: [
          '등급 구간: Critical(9.0~10.0), High(7.0~8.9), Medium(4.0~6.9), Low(0.1~3.9), None(0.0).',
          '경영진 요약: 기술 용어를 최소화하고 핵심 위험 개수, 비즈니스 파급효과, 권고 조치 일정을 1페이지로 압축합니다.',
          '개별 취약점 항목 필수 6요소: 제목 및 CVSS 점수, 영향받는 자산(URL/API), 취약점 요약, 단계별 재현 절차(PoC), 피해 영향, 구체적 조치 방안.',
          '재현 가능한 최소 PoC: 민감 데이터 대량 탈취 없이도 위험을 증명할 수 있는 깔끔한 요청/응답 캡처를 제공합니다.',
        ],
        procedure: [
          {
            step: '1. CVSS 지표 산정',
            detail: '원격 공격 가능 여부(Network/Local), 권한 필요 여부(None/Low/High), 기밀성·무결성·가용성 파급력을 선택합니다.',
          },
          {
            step: '2. 수정 코드 예시 포함',
            detail: '"보안을 강화하세요" 같은 추상적 문구 대신 Prepared Statement 코드 예시처럼 개발자가 바로 적용할 수 있는 가이드를 제공합니다.',
          },
          {
            step: '3. 조치 후 재검증(Retest)',
            detail: '패치 반영 후 기존 PoC와 변형 페이로드를 다시 검증해 "해결 완료 / 미흡" 상태를 최종 확정합니다.',
          },
        ],
        defenseTips: [
          '보고서 파일 자체에 민감 정보와 PoC가 담기므로 전달 시 암호화(PGP 또는 비밀번호 압축)하고 보관 기간 후 안전하게 파기하세요.',
          '동일한 유형의 취약점이 다른 API 엔드포인트에도 퍼져 있지 않은지 전수 수평 점검을 함께 권고하세요.',
        ],
        check: {
          question: '보안 점검 보고서의 조치 방안(Remediation) 섹션으로 가장 좋은 문장은?',
          options: [
            '"/api/login의 문자열 연결 SQL을 Prepared Statement 바인드 변수로 교체하고, DB 계정에서 불필요한 DROP 권한을 회수하세요."',
            '"해킹 위험이 있으니 코드를 더 안전하게 작성하세요."',
            '"서버를 껐다 켜서 문제가 사라지는지 확인하세요."',
          ],
          correctIndex: 0,
          explanation:
            '실무 보고서는 대상 위치, 근본 원인, 그리고 개발자가 즉시 구현 가능한 구체적 수정 방법을 제시해야 합니다.',
        },
      },
      {
        id: 'l-6-2',
        title: '계속 성장하는 보안 학습 루틴',
        duration: '20분',
        summary:
          '해킹과 보안 방어는 한 번에 끝나는 암기가 아니라 시스템 구조를 깊이 파고드는 습관입니다. 꾸준한 합법 실습과 코드 읽기를 결합하면 누구나 탄탄한 역량을 갖출 수 있습니다.',
        keyPoints: [
          '이론(30%) + 실습(50%) + 글쓰기(20%): 푼 문제의 풀이 과정(Write-up)을 본인 언어로 정리하면 지식이 장기 기억으로 남습니다.',
          '개발 경험 병행: 직접 작은 웹 서버나 API를 만들어 본 뒤 스스로 취약점을 심고 고쳐보면 이해 속도가 몇 배 빨라집니다.',
          '커뮤니티 윤리: 공식 CTF, PortSwigger Web Security Academy, KISA 보안 공지 등을 통해 최신 위협과 방어 기법을 꾸준히 따라갑니다.',
        ],
        procedure: [
          {
            step: '1단계 (1~4주): 기초 다지기',
            detail: '리눅스 기본 명령어, HTTP 구조, OverTheWire Bandit 레벨 클리어.',
          },
          {
            step: '2단계 (5~12주): 웹 보안 집중',
            detail: 'PortSwigger Web Security Academy에서 SQLi, XSS, IDOR, CSRF 랩을 손으로 직접 풀기.',
          },
          {
            step: '3단계 (13주~): 종합 시나리오 & 방어',
            detail: 'TryHackMe / Hack The Box 기초 머신 풀이 + 본인만의 보안 점검 체크리스트와 Write-up 축적.',
          },
        ],
        defenseTips: [
          '새로운 공격 도구를 접할 때마다 반드시 "이 공격이 서버 로그에 어떤 흔적을 남기고, 어떤 설정으로 막을 수 있는가"를 함께 메모하세요.',
        ],
        check: {
          question: '실전 보안 학습에서 배운 내용을 가장 확실하게 자기 것으로 만드는 방법은?',
          options: [
            '직접 합법 실습 랩을 풀고, 원리와 방어책을 정리한 Write-up을 작성한다.',
            '유명 해킹 도구 실행 화면 영상만 반복 시청한다.',
            '명령어 옵션 100개를 의미도 모른 채 암기한다.',
          ],
          correctIndex: 0,
          explanation:
            '직접 재현해 보고 원인과 방어 방법을 자신의 문장으로 문서화할 때 실무 문제 해결 능력이 빠르게 성장합니다.',
        },
      },
    ],
  },
];

export const TOTAL_LESSONS = ROADMAP_STAGES.reduce(
  (sum, stage) => sum + stage.lessons.length,
  0
);
