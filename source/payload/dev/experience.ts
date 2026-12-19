import { ExperiencePayload } from '../../types/experience';
import base from '../experience';

// 회사 · 직책 · 기간은 PM용과 같이 쓰고, 설명만 개발 관점으로 다시 쓴다.
const [skIntellix, teamfresh, ...rest] = base.list;
const [frontLead, ...skRestPositions] = skIntellix.positions;
const [teamfreshPosition] = teamfresh.positions;

const experience: ExperiencePayload = {
  ...base,
  list: [
    {
      ...skIntellix,
      positions: [
        {
          ...frontLead,
          title: 'Data플랫폼 팀 / 프론트 파트 리더 · 안드로이드 개발자',
          descriptions: [
            {
              content:
                '협력사로부터 Hi NAMUH 앱을 인수해 기능 전체를 재개발, 미구현 Jira Ticket 약 2,200건 처리',
            },
            {
              content:
                '운영 무중단 멀티모듈 클린 아키텍처 전환으로 앱 안정성 80% → 99.8% 개선 (Firebase 기준)',
            },
            {
              content:
                '정기 배포 9회 일정 지연 0건 · 운영 장애 0건, 기능 · 결함 약 900건 개발 · 배포',
            },
            { content: 'BLE 기기 등록 · MQTT 실시간 제어 · 맵 편집까지 로봇 연동 전 구간 구현' },
            {
              content:
                "WebRTC 실시간 영상 'Live View' · 긴급출동 'Safe Care' · LLM 건강 상담 'My Healthcare' 출시",
            },
            {
              content:
                'ISMS-P · 외부 보안 감사 App 지적사항 조치, Play Integrity 검증을 서버 검증 구조로 이관',
            },
            { content: '정수기 제어 앱 Hi MAGIC(Flutter) 런칭 · 운영' },
          ],
          skillKeywords: [
            'Kotlin',
            'Jetpack Compose',
            'Hilt',
            'Coroutines',
            'Multi-Module',
            'MQTT',
            'BLE',
            'WebRTC',
          ],
        },
        ...skRestPositions,
      ],
    },
    {
      ...teamfresh,
      positions: [
        {
          ...teamfreshPosition,
          descriptions: [
            {
              content:
                '하루 30,000건 이상 배송을 처리하는 팀프레시 매니저앱 · 관리자앱 개발 · 운영 (안드로이드 개발 100%)',
            },
            {
              content:
                '매니저앱을 MVVM → Single Activity → 클린 아키텍처 → Compose 순으로 단계적 개편, 앱 안정성 83% → 95%',
            },
            {
              content:
                '회차배송 도입으로 일일 배송가능 물량 20% 증가, 촬영 화면 주소 표기로 오배송률 15% 감소',
            },
            {
              content:
                '식자재 유통 앱 새벽시장의 앱 전반을 리딩, 아키텍처 · 베이스 프로젝트 · 디자인 시스템 설계부터 런칭',
            },
            { content: '화물주선 앱, 식자재 플랫폼 앱, 창고관리 시스템 앱 개발 참여' },
          ],
          skillKeywords: ['Kotlin', 'Clean Architecture', 'MVVM', 'Room', 'Compose', 'Crashlytics'],
        },
      ],
    },
    ...rest,
  ],
};

export default experience;
