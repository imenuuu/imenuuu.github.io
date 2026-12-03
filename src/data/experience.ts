export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  type?: '정규직' | '외주' | '인턴';
  projects: {
    title: string;
    description: string;
    period?: string;
    technologies: string[];
    achievements?: string[];
  }[];
}

export const experiences: Experience[] = [
  {
    company: '이팝콘',
    position: '웹 스크래핑 개발자 (외주)',
    period: '2022.03 - 2022.12',
    type: '외주',
    description: '해외 쇼핑몰 사이트 동적 스크래핑 시스템 개발을 담당했습니다. Puppeteer와 Cheerio를 활용하여 20개 이상의 해외 쇼핑몰 사이트에서 상품 정보를 자동으로 수집하는 시스템을 구축했습니다.',
    projects: [
      {
        title: '해외 쇼핑몰 동적 스크래핑 시스템',
        description: '20개 이상의 해외 쇼핑몰 사이트에서 상품 정보를 자동으로 수집하는 동적 스크래핑 시스템을 개발했습니다. 각 사이트의 구조에 맞춰 동적으로 스크래핑 로직을 구성하고, 안정적인 데이터 수집을 위한 에러 핸들링 및 재시도 메커니즘을 구현했습니다.',
        technologies: ['TypeScript', 'Cheerio', 'Puppeteer', 'Node.js'],
        achievements: [
          '20개 이상의 해외 쇼핑몰 사이트 동적 스크래핑 시스템 구축',
          'Puppeteer를 활용한 JavaScript 렌더링 페이지 스크래핑 구현',
          'Cheerio를 활용한 정적 HTML 파싱 및 데이터 추출',
          '각 사이트별 커스텀 스크래핑 로직 설계 및 구현',
          '에러 핸들링 및 재시도 메커니즘으로 안정성 향상',
          '대량 데이터 수집을 위한 비동기 처리 최적화'
        ]
      }
    ]
  },
  {
    company: '소프트스퀘어드 (외주팀)',
    position: '백엔드 개발자 (프리랜서)',
    period: '2023.02 - 2023.06',
    type: '외주',
    description: '교보문고 REST API 개발 외주 프로젝트를 담당했습니다. Spring Boot 기반의 회원관리 시스템을 개발하며, 안정적이고 확장 가능한 API 설계에 집중했습니다.',
    projects: [
      {
        title: '교보문고 REST API 개발',
        description: '교보문고 플랫폼을 위한 REST API 개발 프로젝트로, 회원관리 시스템을 중심으로 개발했습니다. Spring Boot와 Java를 활용하여 안정적이고 확장 가능한 백엔드 시스템을 구축했습니다.',
        technologies: ['Spring Boot', 'Java', 'REST API', 'JPA'],
        achievements: [
          '교보문고 회원관리 REST API 개발',
          'Spring Boot 기반 백엔드 아키텍처 설계 및 구현',
          'RESTful API 설계 원칙 준수 및 문서화',
          '회원 인증 및 권한 관리 시스템 구현',
          '데이터베이스 설계 및 JPA를 활용한 데이터 레이어 구축'
        ]
      }
    ]
  },
  {
    company: '매치 컴퍼니',
    position: '백엔드 개발 인턴 (현장실습)',
    period: '2023.06 - 2023.12',
    type: '인턴',
    description: '기부 플랫폼 MATCH에서 1인 백엔드 개발자로 AWS 인프라 구성과 REST API(Spring Boot, Java) 개발, React 관리자 페이지 개발을 맡아 앱스토어·플레이스토어 정식 런칭까지 수행했습니다.',
    projects: [
      {
        title: 'MATCH - 기부 플랫폼',
        description: '1인 백엔드 개발자로 서버와 AWS 인프라를 구축해 앱스토어·플레이스토어에 정식 런칭했습니다.',
        technologies: ['Spring Boot', 'Java', 'JPA', 'AWS RDS', 'Redis', 'AWS EC2', 'AWS S3', 'CloudFront', 'Beanstalk', 'React', 'TypeScript'],
        achievements: [
          'AWS Elastic Beanstalk·Load Balancer·Auto Scaling으로 무중단 배포 및 트래픽 증가 대응 체계 구성',
          'AWS RDS를 Master-Slave 구조로 구성해 읽기 부하 분산',
          'AWS S3 + CloudFront 기반 이미지 서버 구축으로 이미지 응답 지연 감소',
          'ElastiCache(Redis) 캐싱 및 분산 락 적용으로 조회 부하 완화 및 동시성 제어',
          'React 기반 관리자 페이지 구현',
          '앱스토어·플레이스토어 정식 런칭'
        ]
      }
    ]
  },
  {
    company: '소프트스퀘어드 (외주팀)',
    position: '백엔드 개발자 (프리랜서)',
    period: '2023.10 - 2024.03',
    type: '외주',
    description: '한화시스템 REST API 개발 외주 프로젝트를 담당했습니다. 주문, 공간관리, 리뷰, 1:1문의 등 다양한 비즈니스 로직을 구현하며, 복잡한 도메인 모델링과 API 설계 경험을 쌓았습니다.',
    projects: [
      {
        title: '한화시스템 REST API 개발',
        description: '한화시스템을 위한 REST API 개발 프로젝트로, 주문 관리, 공간 관리, 리뷰 시스템, 1:1 문의 등 다양한 기능을 구현했습니다. Spring Boot와 Java를 활용하여 안정적이고 확장 가능한 백엔드 시스템을 구축했습니다.',
        technologies: ['Spring Boot', 'Java', 'REST API', 'JPA', 'Spring Security'],
        achievements: [
          '주문 관리 시스템 API 개발',
          '공간 관리 시스템 API 개발',
          '리뷰 시스템 API 개발',
          '1:1 문의 시스템 API 개발',
          '복잡한 비즈니스 로직 구현 및 도메인 모델링',
          'RESTful API 설계 및 문서화',
          'Spring Security를 활용한 인증/인가 시스템 구축'
        ]
      }
    ]
  },
  {
    company: '(주)엔에스원소프트',
    position: '풀스택 개발자 (솔루션사업본부 주임)',
    period: '2024.04 - 현재',
    type: '정규직',
    description: 'P5G(이음5G) 개통관리(국방부·한수원·중부발전)와 IoT 모니터링(무인역사·스마트 맨홀·철탑기울기) 시스템의 백엔드 API 설계·개발과 프론트엔드 개발을 담당합니다. 외부 코어(my5G, Nokia UDR)·SIM 제조사(코나아이) 연동 어댑터, 멱등 오케스트레이터, 예약·재시도 스케줄러를 설계했고, 국방부 P5G 준공 후 동일 구조를 재사용해 한수원·중부발전 후속 사업으로 확장했습니다.',
    projects: [
      {
        title: '중부발전 P5G 개통관리 시스템',
        period: '2026.08 - 현재',
        description: '한수원 P5G 개통관리 코드베이스를 기준으로 업무 로직·화면을 동기화하고, 코어 연동을 Nokia UDR 단일 구성으로 정리해 중부발전 환경에 맞춘 개통관리 시스템을 구축하고 있습니다. MDM 연동과 SIM 제작 파일 변환 도구까지 함께 개발했습니다.',
        technologies: ['Spring Boot', 'Java', 'QueryDSL', 'MariaDB', 'Next.js', 'TypeScript', 'React Query', 'AG Grid', 'Electron'],
        achievements: [
          '한수원 P5G 기준으로 업무 로직·화면 전체를 이식하고 코어 연동을 Nokia UDR 단일로 정리해 신규 사업 착수 비용 절감',
          'Nokia UDR OpenAPI(mTLS) 연동 어댑터와 모의 UDR 서버로 실장비 없이 연동 검증',
          'MDM 단말·부서·사용자 연동, 오류 유형 분류, 연동 현황 조회 및 재전송 기능 개발',
          'SIM 제조사별 IMSI·인증값 등록 처리와 서비스구분 기반 번호체계 검증 구현',
          'SIM 제작 INP → OUT 변환 데스크톱 도구 개발 (18자리 ICCID·Luhn 체크 디지트 지원)',
          '번호할당현황 매트릭스 시각화, SIM 상태별 수량·엑셀 다운로드, IMEI 없는 단말 등록 등 운영 요구사항 반영'
        ]
      },
      {
        title: '한수원 P5G 개통관리 시스템',
        period: '2026.07 - 현재',
        description: '코어 연동부를 어댑터 구조로 추상화해 my5G 신규 연동을 기존 개통 로직 수정 없이 추가하고, 착수 2개월 내 개통·해지 연동을 완료했습니다.',
        technologies: ['Spring Boot', 'Java', 'Spring Security', 'QueryDSL', 'OpenFeign', 'MariaDB', 'Next.js', 'TypeScript', 'React Query', 'AG Grid', 'Docker'],
        achievements: [
          'CoreVendor 기반 어댑터 라우팅(NetworkProvisioningAdapter·AdapterResolver) 설계로 코어 벤더별 연동 영향 범위 격리',
          'my5G SMP 호출 직렬화 게이트(계정당 단일 실행)와 HTML·리다이렉트 대응 디코더로 세션·토큰 충돌 제거',
          '개통·해지·변경 오케스트레이터를 멱등 처리로 구현, 코어 조회를 3-state로 구분해 재시도가 영구 실패로 남던 문제 해결',
          '예약 개통·해지 스케줄러와 실패 건 재시도, IP 자동할당·고정 IP 반납, HFR 동기화 인터페이스 구현',
          '코나아이 SIM Input/Output 파일 작성기(제조사별 Writer 분기·배치 채번·Luhn 검증)와 OpenPGP(ZIP) 암복호화, PGP 키 관리 기능 구현',
          'MSISDN 조립·파싱 유틸과 망별 PLMN(LTE/5G) 기반 IMSI 생성, 국번 그룹 검증으로 수기 채번 제거',
          '대시보드 코어망 연동 상태 실시간 점검·토폴로지 시각화 개발',
          '프론트 API 호출을 서버 프록시로 전환해 클라이언트 토큰 노출 제거, AOP 기반 사용자 활동 로그 적재',
          '핵심 로직(Writer·암복호화·MSISDN·오케스트레이터) JUnit 단위 테스트 작성'
        ]
      },
      {
        title: '국방부 P5G 개통관리 시스템',
        period: '2025.10 - 2026.07',
        description: '개통·변경·해지 전 주기와 SIM·번호·단말 자원 관리를 단일 시스템으로 통합해 준공했고, 동일 구조를 재사용해 한수원 P5G 후속 사업을 수주했습니다.',
        technologies: ['Spring Boot', 'Java', 'Spring Security', 'QueryDSL', 'MariaDB', 'Next.js', 'TypeScript', 'React Query', 'Zustand', 'AG Grid'],
        achievements: [
          '개통·변경·해지 요청 및 승인/반려 워크플로 API 설계·구현',
          '비관적 락 기반 자원 선점 처리로 동시 승인 시 SIM·번호 중복 할당 차단',
          'ICCID/IMSI 접두사 계산 및 번호 자동할당 로직으로 수기 채번 제거',
          '부대별 국번 할당 현황·자원 운영 현황 대시보드 API 개발, Ehcache로 공통코드 반복 조회 제거',
          'AES-256 컬럼 암호화 및 OP_CODE·개인정보 마스킹 적용',
          '코나아이 SIM 발주 양식 파싱 및 USIM 정보 Excel/CSV 다운로드 기능 개발',
          '요청관리·승인현황·현황관리 화면 프론트엔드 개발'
        ]
      },
      {
        title: 'LTE-R 철탑기울기 모니터링 시스템',
        period: '2025.09 - 2026.01',
        description: '12개 페이지 규모 모니터링 시스템을 1인 풀스택으로 설계·개발해 납품했고, 마이크로 프론트엔드 구조를 사내 후속 프로젝트 표준 구성으로 정착시켰습니다.',
        technologies: ['Spring Boot', 'Java', 'QueryDSL', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'TurboRepo', 'Module Federation', 'OpenLayers', 'ECharts'],
        achievements: [
          'TurboRepo·Module Federation 기반 마이크로 프론트엔드 아키텍처 설계 및 통합 빌드 환경 구성',
          'Spring Boot 멀티모듈(api·domain·common·iot-api) 구조 설계로 모듈 간 의존성 최소화',
          'OpenLayers 기반 GIS 맵 서비스 구축(지도 렌더링, 라인·센서 상태별 포인트 시각화)',
          'Apache ECharts로 철탑 기울기 추이 시각화',
          '백엔드 API부터 화면까지 12개 페이지 단독 개발'
        ]
      },
      {
        title: '무인역사 시스템',
        period: '2025.03 - 2025.10',
        description: 'CCTV 전송을 HLS에서 WebSocket으로 전환해 영상 지연을 제거하고, 20개 페이지 규모 무인역사 관리 시스템을 준공했습니다.',
        technologies: ['Spring Boot', 'Java', 'WebFlux', 'SSE', 'Redis Pub/Sub', 'QueryDSL', 'MariaDB', 'React', 'TypeScript', 'WebSocket'],
        achievements: [
          'WebFlux 기반 SSE와 Redis Pub/Sub으로 실시간 제어·알림 기능 개발',
          'MistServer 기반 HLS를 WebSocket 통신으로 전환해 CCTV 스트리밍 지연 제거',
          'React 대시보드에서 CCTV 스트리밍 및 센서 데이터 시각화',
          'Redis DelayedQueue로 예약 스케줄 실행 로직 구현',
          '백엔드 API 및 화면 20개 페이지 개발'
        ]
      },
      {
        title: '스마트 맨홀 모니터링 시스템 (은평구청·구로구청, GS 인증)',
        period: '2024.12 - 2025.02, GS 인증 대응 2025.11 - 2025.12',
        description: '맨홀 모니터링 시스템을 구축해 은평구청에 납품한 뒤 GS 인증을 획득하고 구로구청 사업으로 확대했습니다.',
        technologies: ['Spring Boot', 'Java', 'QueryDSL', 'MariaDB', 'Redis', 'React', 'TypeScript'],
        achievements: [
          '디바이스·게이트웨이 등록 화면 및 API, 에이전트 통신 기능 개발',
          '로그인 세션 처리 및 중복 로그인 방지로 계정 공유 차단',
          'IoT 센서 데이터 수집 및 자동화 연동 구조 구축',
          'GS 인증 심사 지적사항 반영 및 결함 조치'
        ]
      },
      {
        title: '재난안전망 IoT 공통플랫폼 PoC',
        period: '2024.06 - 2024.07, 2025.02 - 2025.06',
        description: 'Kafka 기반 실시간 수집 파이프라인과 모비우스(oneM2M) 연동으로 PoC를 완료했고, 이 결과를 기반으로 무인역사 시스템 사업에 착수했습니다.',
        technologies: ['Spring Boot', 'Java', 'Spring Cloud', 'Kafka', 'MariaDB', 'React', 'JavaScript'],
        achievements: [
          'Kafka Producer/Consumer로 실시간 IoT 데이터 수집·처리 파이프라인 구축',
          'IoT 디바이스 데이터 수집 API 개발',
          '모비우스(oneM2M) 플랫폼 연동으로 표준 기반 상호운용성 확보',
          'Spring Boot 기반 마이크로서비스 및 포털 프론트엔드 개발'
        ]
      },
      {
        title: '한국해양안전교통공단 통합행정업무시스템 고도화',
        period: '2024.04 - 2024.12',
        description: '기존 시스템 쿼리를 최적화해 조회 응답 지연을 해소하고, 엑셀 기반 검사원 스킬 관리를 교육 시스템 연계형으로 전환해 준공 및 후속 사업 수주로 이어졌습니다.',
        technologies: ['Spring', 'Java', 'Oracle', 'React', 'TypeScript', 'JSP'],
        achievements: [
          'Spring + Java 기반 설문조사 시스템 API 및 React 웹 UI 개발',
          '기존 시스템 분석 후 쿼리 최적화 및 인덱스 튜닝으로 조회 응답 지연 해소',
          '검사원 스킬 관리 프로세스를 엑셀 기반에서 교육 시스템 연계형으로 전환',
          'JSP 기반 교육관리 시스템 백엔드 및 화면 개발'
        ]
      }
    ]
  },
  {
    company: 'doitnow(외주팀)',
    position: '백엔드 개발자 (외주)',
    period: '2025.08 - 2025.12',
    type: '외주',
    description: 'Nia 작품 보관 서비스 개발 프로젝트를 담당했습니다. Spring Boot와 Java를 활용하여 사용자 인증 시스템과 ERD 설계를 포함한 전반적인 백엔드 시스템을 구축했습니다. 총 20개 이상의 기능 모듈을 개발했습니다.',
    projects: [
      {
        title: 'Nia 작품 보관 서비스',
        description: '작품 보관 및 관리 서비스를 위한 백엔드 시스템 개발 프로젝트입니다. Spring Boot와 Java를 활용하여 사용자 인증/인가 시스템, 작품 관리, 수장고 관리, 통계 등 다양한 기능을 구현했습니다. ERD 설계부터 API 개발까지 전 과정을 담당했습니다.',
        technologies: ['Spring Boot', 'Java', 'Spring Security', 'JPA', 'REST API'],
        achievements: [
          '사용자 인증/인가 시스템 개발 (로그인, 회원가입, 회원관리)',
          '작품 관리 시스템 개발 (작품 추가, 목록 조회, 상세 조회)',
          '개인 수장고 및 BOHO 수장고 관리 시스템 개발',
          '수장고 상세 정보 관리 API 개발',
          '마이페이지 기능 개발',
          '공지사항 및 약관 관리 시스템 개발',
          '고객센터 기능 개발',
          '알림 시스템 개발',
          '수장고 관리 및 보관현황 관리 시스템 개발',
          '수거/입고 현황 관리 시스템 개발',
          '통계 기능 개발',
          '관리자 계정 관리 시스템 개발',
          'ERD 설계 및 데이터베이스 구조 설계',
          '총 20개 이상의 기능 모듈 개발 완료'
        ]
      }
    ]
  }
];
