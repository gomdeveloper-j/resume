import { HighlightPayload } from '../../types/highlight';

const highlight: HighlightPayload = {
  disable: false,
  list: [
    {
      title: '무너지지 않는 구조',
      description:
        '운영 중인 서비스를 멈추지 않고 3번의 배포에 나눠 멀티모듈 클린 아키텍처로 전환했습니다. API · Repository · UseCase · ViewModel을 계층화하고 domain을 순수 JVM 모듈로 분리해, 싱글톤 호출은 1,836회에서 29회로 줄고 생명주기를 따르는 ViewModel은 0개에서 144개가 됐습니다.',
      keywords: ['Clean Architecture', 'Multi-Module', 'Hilt'],
    },
    {
      title: '빠르고 안전한 배포',
      description:
        '정기 배포 9회를 일정 지연 0건 · 운영 장애 0건으로 진행했고, Hotfix는 당일 대응했습니다. SQE 검증 빌드, 운영 브랜치 고정, R8 검증 환경, 2개 버전 라인 병행 배포로 릴리즈 체계를 잡았습니다.',
      keywords: ['릴리즈 관리', 'R8', 'Hotfix'],
    },
    {
      title: '기기를 제어하는 앱',
      description:
        'MQTT 실시간 제어, BLE 기기 등록, 맵 편집, AOSP 서비스 탑재까지 로봇 연동 전 구간을 구현했습니다. 폴더블 · 저해상도 · 저사양 단말까지 대응했고, MCU 펌웨어 4년 경험으로 펌웨어 · 서버 팀과 연동 사양을 맞추는 데 익숙합니다.',
      keywords: ['MQTT', 'BLE', 'AOSP'],
    },
    {
      title: 'AI 에이전트 워크플로우',
      description:
        '에이전트 기반 아키텍처 감사로 결함 18건(Critical 5)을 분류해 전환 순서의 근거로 썼습니다. 사양 질문을 코드 · API · 이력 기준으로 답하고 문서로 남기는 위키를 운영하며, AI 코딩 가이드라인(AGENTS.md)을 Android · iOS · 백오피스 저장소에 적용했습니다.',
      keywords: ['Claude Code', 'AGENTS.md', '문서화'],
    },
  ],
};

export default highlight;
