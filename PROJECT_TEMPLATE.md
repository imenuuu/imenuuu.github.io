# 엔에스원소프트 프로젝트 추가 양식

아래 양식에 맞춰서 작성해주세요. 작성하신 내용을 `src/data/experience.ts` 파일의 엔에스원소프트 `projects` 배열에 추가하면 됩니다.

## 프로젝트 양식

```typescript
{
  title: '프로젝트 이름',
  description: '프로젝트에 대한 간단한 설명 (1-2문장)',
  technologies: [
    'Spring Boot',
    'Java',
    // 사용한 기술 스택을 나열하세요
  ],
  achievements: [
    '주요 성과 1 (구체적인 수치나 결과 포함)',
    '주요 성과 2',
    '주요 성과 3',
    // 최소 3개 이상 작성 권장
  ]
}
```

## 작성 예시

```typescript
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
}
```

## 작성 가이드

### title (필수)
- 프로젝트의 공식 이름 또는 간단한 제목
- 예: "한국해양안전교통공단 고도화 프로젝트"

### description (필수)
- 프로젝트의 목적과 주요 기능을 설명하는 1-2문장
- 어떤 문제를 해결했는지, 어떤 시스템인지 설명
- 배포 정보나 인증 정보가 있으면 포함

### technologies (필수)
- 사용한 기술 스택을 배열로 나열
- 주요 기술부터 나열하는 것을 권장
- 예: ['Spring Boot', 'Java', 'MySQL', 'Redis']

### achievements (선택, 권장)
- 프로젝트에서 달성한 주요 성과
- 구체적인 수치나 결과를 포함하면 좋음
- 예: "응답 시간 40% 개선", "GS 인증 획득"
- 최소 3개 이상 작성 권장

## 추가 위치

작성하신 프로젝트는 `src/data/experience.ts` 파일의 다음 위치에 추가하세요:

```typescript
{
  company: '(주)엔에스원소프트',
  position: '풀스택 개발자',
  period: '2024.04 - 현재',
  description: '...',
  projects: [
    // 기존 프로젝트들...
    {
      // 여기에 새 프로젝트 추가
    }
  ]
}
```
