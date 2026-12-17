import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: 'Hi NAMUH — Wellness Robotics NAMUHˣ A1 모니터링 · 제어 앱',
      where: 'SK Intellix',
      startedAt: '2025-07',
      descriptions: [
        {
          content:
            '역할 : 앱 개발 PM(Android, iOS 통합), 안드로이드 개발자 / 안드로이드 앱 개발 100%',
        },
        {
          content: '앱 런칭',
          weight: 'MEDIUM',
          descriptions: [
            { content: '앱 프로젝트 매니저(PM) 수행' },
            {
              content:
                '협력사 인수인계 이후 기능 전체 재개발 및 미구현 Jira Ticket 약 2,200건 처리',
            },
            { content: 'Maintenance Release(정기 배포)를 주도하며 서비스 안정화 및 품질 개선' },
            { content: '기획, 서버, Firmware, QA와 협업하여 기능 명세 협의 및 릴리즈 관리' },
          ],
        },
        {
          content: '기기연동 구현',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'GATT Profile Read/Write, 시리얼 일치 검증, Wi-Fi 정보 연동 등 BLE 기반 프로비저닝 기능 개발',
            },
            {
              content:
                'BLE Secure 기능 개발로 서버 발급 암호화 키를 활용한 통신 구간 암호화 및 보안성 강화',
            },
            { content: 'BLE 연결 상태 관리 및 예외 처리 로직 구현으로 연결 안정성 향상' },
          ],
        },
        {
          content: '기기 제어 · LiDAR 기반 로봇 지도',
          weight: 'MEDIUM',
          descriptions: [
            { content: '맵핑, 청정, 이동, 스케줄 등 로봇 주요 기능 제어 로직 전반 개발' },
            {
              content: '앱 API와 MQTT를 연계한 실시간 명령 전달 체계 구축 및 기기 제어 안정성 향상',
            },
            { content: 'Robot 상태 동기화 및 제어 응답 처리 로직 구현' },
          ],
        },
        {
          content: '지오펜싱 서비스 : 웰컴 스케줄 기능',
          weight: 'MEDIUM',
          descriptions: [
            { content: '사용자 위치와 기기 제어를 연계하여 귀가 시 웰컴 스케줄 시나리오 구현' },
            { content: 'Android Geofencing API 기반 위치 이벤트 처리 기능 개발' },
          ],
        },
        {
          content: 'Safe Care 서비스 런칭',
          weight: 'MEDIUM',
          descriptions: [
            { content: '서비스 요구사항 분석 및 기능 명세 수립' },
            { content: '물리 보안 출동 연계 서비스 개발 및 상태 연동 기능 구현' },
            { content: '개인정보 보호를 위한 영상 암호화 기능 개발' },
            { content: '디바이스 제어 기능 개발(보안 모드 실행, 해제 및 상태 제어)' },
          ],
        },
        {
          content: 'Live View 서비스 런칭',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'WebRTC 기반 실시간 영상 스트리밍 서비스 개발' },
            { content: 'Signaling Server, TURN Server 연동 및 연결 안정화' },
            {
              content: 'Data Channel을 통한 디바이스 제어 기능 개발(이동, 회전, 주행영역 판단 등)',
            },
            { content: '실시간 영상과 디바이스 제어를 결합한 원격 제어 기능 구현' },
          ],
        },
        {
          content: 'My Health Care 서비스 런칭',
          weight: 'MEDIUM',
          descriptions: [
            { content: '개인 맞춤형 의료상담 모델을 가진 LLM 서비스를 앱 내 탑재' },
            { content: 'LLM 서버 연동 및 대화형 UI 개발' },
            { content: 'AI 상담 결과 표시 및 사용자 인터랙션 기능 구현' },
          ],
        },
        {
          content: 'Clean Architecture 적용',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'AS-IS : 올바르지 못한 MVVM 구조로 Singleton ViewModel 1개에 모든 앱 데이터 적재',
            },
            {
              content: 'TO-BE : 올바른 생명주기를 따르도록 ViewModel을 분리하고 Hilt 기반 DI 적용',
            },
            { content: 'Domain, Data, Presentation Layer 분리 및 Repository Pattern 적용' },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=com.magic.android.iot&hl=ko',
        },
      ],
    },
    {
      title: 'NAMUHˣ A1 AOSP — 자율 이동형 공기청정 로봇',
      where: 'SK Intellix',
      startedAt: '2025-02',
      endedAt: '2025-07',
      descriptions: [
        {
          content: 'On-Device MapEditor',
          weight: 'MEDIUM',
          descriptions: [
            { content: '영역 편집, 분할, 회전 등 지도 편집 기능 제공' },
            { content: 'Android ↔ AMR(로봇) 좌표계 간 변환 서비스 개발' },
            { content: '지도 데이터 관리 및 편집 기능 고도화' },
          ],
        },
        {
          content: 'Vital Sign',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'Vital Sign Service 탑재 담당' },
            { content: 'LLM / TTS 사용 Interface 설계 및 협력사 개발 가이드 제공' },
            { content: '서비스 탑재를 위한 AOSP 빌드 및 Firmware 제작' },
            { content: '서비스 연동 검증 및 기능 안정화 지원' },
          ],
        },
        {
          content: 'IoT Agent',
          weight: 'MEDIUM',
          descriptions: [
            { content: '기술 검토 및 구현 사양 협의 담당' },
            { content: '기획, 서버, Firmware와 기능 요구사항 정의 및 구현 사양 조율' },
            { content: '서비스 요구사항 분석 및 기능 명세 수립' },
          ],
        },
        {
          content: '각종 PoC 개발',
          weight: 'MEDIUM',
          descriptions: [
            { content: '신규 서비스 기술 검증 및 사업화 가능성 검토 지원' },
            { content: '스트리밍 서비스 · 명상 서비스 · 콘텐츠 재생기 PoC 개발' },
          ],
        },
        {
          content: '제품 소개',
          weight: 'MEDIUM',
          postHref: 'https://www.namuhx.com/product/',
        },
      ],
    },
    {
      title: '새벽시장 — 식자재 유통 플랫폼 앱',
      where: '팀프레시',
      startedAt: '2022-09',
      endedAt: '2023-09',
      descriptions: [
        {
          content:
            '역할 : 앱 개발 리더(Android, iOS 통합), 안드로이드 개발자 / 안드로이드 앱 개발 50%',
        },
        {
          content: '앱 런칭',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '설계 : 앱 아키텍처(클린 아키텍처), 데이터 도메인, 베이스 프로젝트, 디자인 시스템',
            },
            { content: '커스텀 인터랙션 레이아웃 개발 (Sticky Header, Pinch To Zoom 등)' },
          ],
        },
        {
          content: 'Server Driven UI',
          weight: 'MEDIUM',
          descriptions: [
            { content: '디자인시스템 기획 / 설계' },
            { content: '디자인 시스템 안드로이드 가이드 작성' },
          ],
        },
        {
          content: '딥링크 · 로그인',
          weight: 'MEDIUM',
          descriptions: [
            { content: '딥링크 도메인 설계 및 동작로직 개발' },
            { content: 'JWT OAuth 2.0 기반 토큰 인증, 자동로그인 구현' },
          ],
        },
        {
          content: '앱 보안강화',
          weight: 'MEDIUM',
          descriptions: [
            { content: '루트유저, 개발자 모드 활성화 유저 차단' },
            { content: '시큐어 코딩, 파라미터 난독화, Cipher를 이용한 내부 DB 암호화' },
          ],
        },
        {
          content: '주문 검증 프로세스',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '앱 최소버전 검증 : 헬스체크 API의 최소 이용가능 버전을 기반으로 사용자 이용 제어',
            },
            { content: '재고, 가격, 할인율 등 주문 프로세스별 검증 로직 추가' },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=com.teamfresh.dawn_market',
        },
      ],
    },
    {
      title: 'TMS 매니저앱 — 배송 관리 시스템',
      where: '팀프레시',
      startedAt: '2020-12',
      endedAt: '2024-11',
      descriptions: [
        { content: '역할 : 안드로이드 개발자 / 안드로이드 앱 개발 100%' },
        {
          content: '회차배송',
          weight: 'MEDIUM',
          descriptions: [
            { content: '통합 시스템을 각 센터별 / 시간대로 분리해 배송 시스템을 효율화' },
            { content: '회차배송 라우팅 로직, 다회차 배송 로직 신설' },
          ],
        },
        {
          content: '데이터 흐름 변경 : 실시간 처리에서 비동기 처리로',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'Room을 이용한 내부 DB 구현' },
            { content: '통신이 원활한 곳에서 모든 데이터를 미리 저장해두도록 함' },
          ],
        },
        {
          content: 'V2 : 구조 개편',
          weight: 'MEDIUM',
          descriptions: [
            { content: '전체 MVVM 패턴, OneActivity - Multi Fragments 구조 도입' },
            { content: '단일책임 원칙 준수, 재사용성을 중시한 코드 구현' },
          ],
        },
        {
          content: 'V3 : 회원가입 · 클린아키텍처',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '아이디 / 비밀번호 / 전화번호 유효성검증, 네이버 OCR을 이용한 사업자 자동 등록',
            },
            {
              content: 'UseCase 도입과 DI로 API 호출 로직 중복 제거, 변경 시 사이드 이펙트 최소화',
            },
          ],
        },
        {
          content: 'V4 : 업무처리 프로세스 / 디자인 개편',
          weight: 'MEDIUM',
          descriptions: [
            { content: '한 집의 여러 배송건을 한 번에 처리할 수 있도록 개선' },
            { content: 'BottomSheet 기반 모던 UI로 변경, Compose UI 도입' },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=kr.teamfresh.tms_manager',
        },
      ],
    },
    {
      title: '임베디드 센서 프로젝트',
      where: 'Givata Co., Ltd.',
      startedAt: '2016-12',
      endedAt: '2020-12',
      descriptions: [
        {
          content: '위치기반 센서 시스템 (Firmware, Android App)',
          weight: 'MEDIUM',
          descriptions: [
            { content: '환경 센서 개발 [위치기반 서비스]' },
            { content: 'Atmel의 32bit ARM 프로세서를 이용한 MCU 펌웨어 제작' },
            { content: '기기 연동 Android App(BLE 앱) 개발, 자체 서버 및 프론트엔드 구축' },
          ],
        },
        {
          content: '스마트팩토리 시스템 (Firmware, System)',
          weight: 'MEDIUM',
          descriptions: [
            { content: '화학공정 측정 인라인 센서 개발' },
            { content: '센서 데이터 수집 시스템 개발' },
          ],
        },
        {
          content: '바이오 센서 시스템 (Firmware, Android App)',
          weight: 'MEDIUM',
          descriptions: [
            { content: '초저전력 리더기 개발 [비콘 서비스]' },
            { content: 'Cypress Cyble 32bit 프로세스를 이용한 저전력 동작 임베디드 펌웨어 개발' },
            { content: '리더기 연동 BLE 앱 개발' },
          ],
        },
        {
          content: '헬스케어 센서 시스템 (Firmware, Android App)',
          weight: 'MEDIUM',
          descriptions: [
            { content: '모바일 휴대용 센서 개발 [스킨케어 분야]' },
            { content: '센서 개발 기획, 개발, 디바이스 검증, 인증 업무 진행' },
            { content: 'H/W 3D 모델링 제작' },
          ],
        },
      ],
    },
  ],
};

export default project;
