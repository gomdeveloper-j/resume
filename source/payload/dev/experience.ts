import { ExperiencePayload } from '../../types/experience';

// 문장은 피그마 이력서 EXPERIENCE 그대로다.
const experience: ExperiencePayload = {
  disable: false,
  disableTotalPeriod: false,
  list: [
    {
      title: 'SK Intellix',
      positions: [
        {
          title: 'AOSP / 안드로이드 개발자 · DataPlatform 팀 매니저',
          startedAt: '2025-02',
          descriptions: [
            { content: 'NAMUHˣ A1 AOSP 서비스 개발 (지도 편집기 · Vital Sign) [AOSP]' },
            {
              content:
                '프론트 파트 리더 · 안드로이드 개발, 정기 배포 9회 · 주요 기능 30건 출시 [Hi NAMUH]',
            },
            { content: '운영 무중단 클린 아키텍처 전환, 앱 안정성 80% → 99.8% [Hi NAMUH]' },
            { content: '실시간 영상 스트리밍 · LLM 상담 웰니스 서비스 출시 [Hi NAMUH]' },
            { content: '정수기 제어 앱 개발 / 운영 [Hi MAGIC]' },
          ],
        },
      ],
    },
    {
      title: '팀프레시',
      positions: [
        {
          title: '안드로이드 개발자 · 모바일 앱 팀 팀장',
          startedAt: '2020-12',
          endedAt: '2024-11',
          descriptions: [
            { content: '배송 매니저 업무 용 앱 개발 / 운영 [팀프레시 매니저앱]' },
            { content: '식자재 쇼핑 플랫폼 앱 개발 [새벽시장]' },
            { content: '기타 [화물주선 앱, 식자재 플랫폼 앱, 창고관리 시스템 앱]' },
          ],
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
            { content: '위치 기반 · 스마트팩토리 · 의료용 센서 시스템 개발 [센서, 펌웨어, 앱]' },
            { content: 'MCU 펌웨어 및 연동 Android 앱 개발 [펌웨어, 앱]' },
          ],
        },
      ],
    },
  ],
};

export default experience;
