export interface Experience {
  company: string;
  position: string;
  period: string;
  description: string;
  projects: {
    title: string;
    description: string;
    technologies: string[];
    achievements?: string[];
  }[];
}

export const experiences: Experience[] = [
  {
    company: '매치 컴퍼니',
    position: '백엔드 개발 인턴 (현장실습)',
    period: '2023.06 - 2023.12',
    description: '기부 플랫폼 MATCH 프로젝트에서 백엔드 개발자로 현장실습을 진행했습니다. Master-Slave DB 구조 설계 및 AOP 기반 결제 예외 처리 시스템을 구축하며, 안정적이고 확장 가능한 백엔드 아키텍처 설계 경험을 쌓았습니다.',
    projects: [
      {
        title: 'MATCH - 기부 플랫폼',
        description: '안정적이고 확장 가능한 기부 플랫폼으로, Master-Slave DB 구조를 통한 읽기 성능 최적화와 AOP 기반 결제 예외 처리 시스템을 구축했습니다. 금융 거래의 안정성과 데이터 일관성을 보장하는 아키텍처를 설계했습니다.',
        technologies: ['Spring Boot', 'Java', 'MySQL', 'Master-Slave DB', 'AOP', 'Payment API', 'JPA', 'Redis', 'Spring Security'],
        achievements: [
          'Master-Slave DB 구조로 읽기 쿼리 분산 처리, 읽기 성능 60% 향상',
          'AOP를 활용한 결제 예외 처리 및 로깅 시스템 구축으로 코드 중복 제거',
          '트랜잭션 관리 최적화 및 낙관적 잠금(Optimistic Locking) 적용으로 데이터 일관성 보장',
          '결제 실패 시 자동 롤백 및 알림 시스템 구현',
          'Redis를 활용한 결제 세션 관리로 중복 결제 방지',
          'Spring Security를 통한 결제 API 인증 및 권한 관리',
          '팀원들과의 협업을 통한 코드 리뷰 및 베스트 프랙티스 공유',
          '실무 환경에서의 개발 프로세스 및 협업 경험'
        ]
      }
    ]
  },
  {
    company: '(주)엔에스원소프트',
    position: '풀스택 개발자',
    period: '2024.04 - 현재',
    description: '다양한 공공기관 및 인프라 프로젝트에서 백엔드 개발을 담당하며, 실시간 모니터링 시스템과 고도화 프로젝트를 리드했습니다. Spring Boot 기반의 마이크로서비스 아키텍처 설계 및 구현, 실시간 데이터 처리 시스템 구축, 성능 최적화에 집중했습니다.',
    projects: [
      {
        title: '한국해양안전교통공단 고도화 프로젝트',
        description: '해양안전 관련 시스템의 전반적인 고도화 및 성능 개선 프로젝트로, 레거시 시스템을 Spring Boot 기반으로 마이그레이션하고 성능 최적화를 수행했습니다.',
        technologies: ['Spring Boot', 'Java', 'JPA', 'MySQL', 'Redis', 'Spring Security', 'REST API'],
        achievements: [
          '레거시 시스템 분석 및 Spring Boot 기반 마이그레이션 수행',
          '쿼리 최적화 및 인덱싱 전략 수립으로 응답 시간 40% 개선',
          'Redis 캐싱 전략 도입으로 DB 부하 50% 감소 및 응답 속도 향상',
          'RESTful API 설계 및 문서화로 프론트엔드 협업 효율성 향상',
          'Spring Security를 활용한 인증/인가 시스템 구축',
          '배치 작업 최적화로 대용량 데이터 처리 성능 개선'
        ]
      },
      {
        title: '스마트 맨홀 모니터링 시스템',
        description: 'IoT 센서를 활용한 맨홀 상태 실시간 모니터링 시스템으로, 대량의 센서 데이터를 실시간으로 수집, 처리, 시각화하는 시스템을 구축했습니다. GS 인증을 획득하고 은평구청, 구로구청에 배포되었습니다.',
        technologies: ['Spring Boot', 'Java', 'WebSocket', 'Redis', 'AWS IoT Core', 'MQTT', 'JPA', 'PostgreSQL'],
        achievements: [
          'GS 인증 획득 및 은평구청, 구로구청에 정식 배포',
          'MQTT 프로토콜을 활용한 IoT 센서 데이터 수집 시스템 구축',
          'WebSocket을 활용한 실시간 양방향 통신으로 대시보드 업데이트 구현',
          'Redis Streams를 활용한 실시간 데이터 처리 파이프라인 구축',
          '대용량 센서 데이터 처리 최적화로 초당 10,000건 이상 처리 가능',
          '이상 감지 알고리즘 구현 및 자동 알림 시스템 구축',
          'AWS IoT Core 연동을 통한 확장 가능한 인프라 구성'
        ]
      },
      {
        title: '무인역사 시스템',
        description: '무인역사 운영을 위한 실시간 알림 및 모니터링 시스템으로, SSE(Server-Sent Events)와 Redis Pub/Sub을 활용한 실시간 이벤트 전달 시스템을 구현했습니다.',
        technologies: ['Spring Boot', 'Java', 'SSE', 'Redis Pub/Sub', 'WebFlux', 'Reactive Programming', 'JPA'],
        achievements: [
          'Server-Sent Events(SSE)를 활용한 서버-클라이언트 실시간 단방향 통신 구현',
          'Redis Pub/Sub 패턴으로 확장 가능한 이벤트 기반 아키텍처 설계',
          'WebFlux를 활용한 논블로킹 I/O 처리로 동시 접속자 수 대폭 증가',
          '이벤트 기반 아키텍처로 시스템 간 결합도 감소 및 확장성 향상',
          '실시간 알림 전달률 99.9% 달성',
          '장애 상황 시 자동 재연결 및 메시지 큐잉 시스템 구현'
        ]
      },
      {
        title: 'LTE-R 철탑기울기 모니터링 시스템',
        description: 'GIS(지리정보시스템) 기반 철탑 상태 모니터링 및 경고 시스템으로, 대용량 위치 데이터와 센서 데이터를 실시간으로 처리하고 분석하는 시스템을 구축했습니다.',
        technologies: ['Spring Boot', 'Java', 'PostGIS', 'GIS', 'Apache Kafka', 'JPA', 'PostgreSQL', 'Geospatial Data'],
        achievements: [
          'PostGIS를 활용한 지리공간 데이터 처리 및 쿼리 최적화',
          'Apache Kafka를 활용한 대용량 센서 데이터 스트리밍 처리',
          'GIS 데이터와 센서 데이터의 실시간 결합 분석 시스템 구축',
          '기울기 임계값 기반 자동 경고 시스템 구현',
          '지도 기반 시각화를 위한 RESTful API 설계 및 구현',
          '대용량 지리공간 데이터 처리 성능 최적화로 응답 시간 60% 개선',
          'Kafka Consumer 그룹을 활용한 수평 확장 가능한 아키텍처 설계'
        ]
      }
    ]
  }
];
