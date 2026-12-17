import { ExperiencePayload } from '../types/experience';

const experience: ExperiencePayload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: 'SK Intellix',
      positions: [
        {
          title: 'Data플랫폼 팀 / 프론트 파트 리더',
          startedAt: '2025-07',
          descriptions: [
            { content: '수행사로부터 앱을 인계받아 코드 구조와 미비한 사양을 재정의, 3개월간 Jira 이슈 2,200여 건을 처리해 목표 일정에 맞춰 양산 출시' },
            { content: '운영 중인 5,000여 대 기기에 주요 기능 30건을 포함한 9번의 메이저 업데이트 수행' },
            { content: '운영 무중단 클린 아키텍처 전환으로 앱 안정성 80% → 99.8% 개선' },
            { content: '실시간 영상 스트리밍(Live View) · LLM 기반 상담 웰니스 솔루션 \'My HealthCare\' 서비스 출시' },
            { content: '에스원 연계 보안 서비스 \'Safe Care\' 기능 출시' },
            { content: '기획·사양 단계부터 참여해 임원·사업부서와 사양 협의, PoC부터 서비스화까지 전담' },
            { content: '정수기 제어 앱 Hi MAGIC 개발 PM 및 운영' },
          ],
          skillKeywords: [
            'Kotlin',
            'Jetpack Compose',
            'Clean Architecture',
            'BLE',
            'MQTT',
            'WebRTC',
          ],
        },
        {
          title: 'S/W개발팀 / NAMUHˣ A1 AOSP 개발자',
          startedAt: '2025-02',
          endedAt: '2025-07',
          descriptions: [
            { content: 'NAMUHˣ A1 AOSP 서비스 개발 (On-Device 지도 편집기 · Vital Sign)' },
            { content: 'LLM / TTS 사용 Interface 설계 및 협력사 개발 가이드 제공' },
            { content: '스트리밍 · 명상 · 콘텐츠 재생기 등 신규 서비스 PoC 개발' },
          ],
          skillKeywords: ['AOSP', 'Agent-Based System', 'MVVM'],
        },
      ],
    },
    {
      title: '팀프레시',
      positions: [
        {
          title: '모바일 앱 팀 / 안드로이드 개발자 (팀장)',
          startedAt: '2020-12',
          endedAt: '2024-11',
          descriptions: [
            { content: '하루 30,000건 이상 배송을 처리하는 팀프레시 매니저앱 개발 · 운영' },
            { content: '중소규모 사장님을 위한 식자재 유통 앱 새벽시장을 앱 전반 리딩, 설계부터 런칭' },
            { content: '화물주선 앱, 식자재 플랫폼 앱, 창고관리 시스템 앱 개발 참여' },
          ],
          skillKeywords: ['Kotlin', 'Clean Architecture', 'MVVM', 'Room', 'Compose'],
        },
      ],
    },
    {
      title: 'Givata Co., Ltd.',
      positions: [
        {
          title: '광학센서 연구원',
          startedAt: '2016-12',
          endedAt: '2020-12',
          descriptions: [
            { content: '위치 기반 · 스마트팩토리 · 의료용 센서 시스템 개발 (센서, 펌웨어, 앱)' },
            { content: 'MCU 펌웨어 및 연동 Android 앱 개발' },
          ],
          skillKeywords: ['Embedded C', 'BLE', 'Android'],
        },
      ],
    },
  ],
};

export default experience;
