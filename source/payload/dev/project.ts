import { ProjectPayload } from '../../types/project';

// 문장은 피그마 이력서 5~10쪽(WORK) 그대로다.
const project: ProjectPayload = {
  disable: false,
  list: [
    {
      title: 'Hi NAMUH — Wellness Robotics NAMUHˣ A1 모니터링 및 제어 어플리케이션',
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
            {
              content: '앱 프로젝트 매니저(PM) 수행',
            },
            {
              content:
                '협력사 인수인계 이후 기능 전체 재개발 및 미구현 Jira Ticket 약 2,200건 처리',
            },
            {
              content: 'Maintenance Release(정기 배포) 1~7차를 주도하며 서비스 안정화 및 품질 개선',
            },
            {
              content: '기획, 서버, Firmware, QA와 협업하여 기능 명세 협의 및 릴리즈 관리',
            },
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
            {
              content: 'BLE 연결 상태 관리 및 예외 처리 로직 구현으로 연결 안정성 향상',
            },
          ],
        },
        {
          content: '기기 제어 개발',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '맵핑, 청정, 이동, 스케줄 등 로봇 주요 기능 제어 로직 전반 개발',
            },
            {
              content: '앱 API와 MQTT를 연계한 실시간 명령 전달 체계 구축 및 기기 제어 안정성 향상',
            },
            {
              content: 'Robot 상태 동기화 및 제어 응답 처리 로직 구현',
            },
          ],
        },
        {
          content: 'LiDAR-Based 로봇 지도 제작',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '맵핑, 청정, 이동, 스케줄 등 로봇 주요 기능 제어 로직 전반 개발',
            },
            {
              content: '앱 API와 MQTT를 연계한 실시간 명령 전달 체계 구축 및 기기 제어 안정성 향상',
            },
            {
              content: 'Robot 상태 동기화 및 제어 응답 처리 로직 구현',
            },
          ],
        },
        {
          content: '지오펜싱 서비스 개발 : 웰컴 스케줄 기능',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '위치 기반 서비스 개발',
            },
            {
              content: '사용자 위치와 기기 제어를 연계하여 귀가 시 웰컴 스케줄 시나리오 구현',
            },
            {
              content: 'Android Geofencing API 기반 위치 이벤트 처리 기능 개발',
            },
          ],
        },
        {
          content: 'Safe Care 서비스 런칭',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '서비스 요구사항 분석 및 기능 명세 수립',
            },
            {
              content: '물리 보안 출동 연계 서비스 개발 및 상태 연동 기능 구현',
            },
            {
              content: '개인정보 보호를 위한 영상 암호화 기능 개발',
            },
            {
              content: '디바이스 제어 기능 개발(보안 모드 실행, 해제 및 상태 제어)',
            },
          ],
        },
        {
          content: 'Live View 서비스 런칭',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: 'WebRTC 기반 실시간 영상 스트리밍 서비스 개발',
            },
            {
              content: 'Signaling Server, TURN Server 연동 및 연결 안정화',
            },
            {
              content: '디바이스 이동 UI 개발(조이스틱)',
            },
            {
              content: 'Data Channel을 통한 디바이스 제어 기능 개발(이동, 회전, 주행영역 판단 등)',
            },
            {
              content: '실시간 영상과 디바이스 제어를 결합한 원격 제어 기능 구현',
            },
          ],
        },
        {
          content: 'My Health Care 서비스 런칭',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '개인 맞춤형 의료상담 모델을 가진 LLM 서비스를 앱 내 탑재',
            },
            {
              content: 'LLM 서버 연동 및 대화형 UI 개발',
            },
            {
              content: 'AI 상담 결과 표시 및 사용자 인터랙션 기능 구현',
            },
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
            {
              content: 'Domain, Data, Presentation Layer 분리 및 Repository Pattern 적용',
            },
            {
              content: '유지보수성과 확장성을 고려한 프로젝트 구조 개선',
            },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=com.magic.android.iot&hl=ko',
        },
      ],
      skillKeywords: ['Clean Architecture', 'DI', 'MVVM'],
    },
    {
      title: 'NAMUHˣ AOSP — AOSP 기반 자율 이동형 공기청정 로봇',
      where: 'SK Intellix',
      startedAt: '2025-02',
      endedAt: '2025-07',
      descriptions: [
        {
          content: '역할 : AOSP 개발자 / 담당파트 : Map Editor, Vital Sign',
        },
        {
          content: 'On-Device MapEditor',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: 'On-Device Map Editor 개발',
            },
            {
              content: '영역 편집, 분할, 회전 등 지도 편집 기능 제공',
            },
            {
              content: 'Android ↔ AMR(로봇) 좌표계 간 변환 서비스 개발',
            },
            {
              content: '지도 데이터 관리 및 편집 기능 고도화',
            },
          ],
        },
        {
          content: 'Vital Sign',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: 'Vital Sign Service 탑재 담당',
            },
            {
              content: 'LLM / TTS 사용 Interface 설계 및 협력사 개발 가이드 제공',
            },
            {
              content: '서비스 탑재를 위한 AOSP 빌드 및 Firmware 제작',
            },
            {
              content: '서비스 연동 검증 및 기능 안정화 지원',
            },
          ],
        },
        {
          content: 'Iot Agent',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '기술 검토 및 구현 사양 협의 담당',
            },
            {
              content: '기획, 서버, Firmware와 기능 요구사항 정의 및 구현 사양 조율',
            },
            {
              content: '서비스 요구사항 분석 및 기능 명세 수립',
            },
            {
              content: '서비스 구조 검토 및 개발 방향성 협의',
            },
          ],
        },
        {
          content: '각종 PoC 개발',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '신규 서비스 기술 검증 및 사업화 가능성 검토 지원',
            },
            {
              content: '스트리밍 서비스 PoC 개발',
            },
            {
              content: '명상 서비스 PoC 개발',
            },
            {
              content: '콘텐츠 재생기 PoC 개발',
            },
          ],
        },
        {
          content: '제품 소개',
          weight: 'MEDIUM',
          postHref: 'https://www.namuhx.com/product/',
        },
      ],
      skillKeywords: ['AOSP', 'Agent-Based System', 'MVVM'],
    },
    {
      title: '새벽시장 — 중소 상인들을 위한 식자재 유통 플랫폼 앱',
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
              content: '앱 프로젝트 리더',
            },
            {
              content:
                '설계 : 앱 아키텍처(클린 아키텍처), 데이터 도메인, 베이스 프로젝트, 디자인 시스템',
            },
            {
              content: '커스텀 인터랙션 레이아웃 개발 (Sticky Header, Pinch To Zoom 등)',
            },
          ],
        },
        {
          content: 'Server Driven UI',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '디자인시스템 기획 / 설계',
            },
            {
              content: '디자인 시스템 안드로이드 가이드 작성',
            },
          ],
        },
        {
          content: '딥링크 추가',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '딥링크 도메인 설계',
            },
            {
              content: '딥링크 동작로직 개발',
            },
          ],
        },
        {
          content: '로그인 JWT 으로 변경, 자동로그인 구현',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: 'JWT OAuth 2.0 기반 토큰 인증 구현',
            },
          ],
        },
        {
          content: '앱 보안강화 : 루트유저, 개발자 모드 활성화 유저 차단',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '주요 키 buildconfig에 숨김',
            },
            {
              content: '시큐어 코딩, 기타 파라미터들 난독화 추가',
            },
            {
              content: 'Cipher를 이용한 내부 DB 암호화',
            },
          ],
        },
        {
          content: '앱 최소버전 검증 기능 추가',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '백엔드 API 버전상승에 따른 최소 사용 버전 설정 기능 추가',
            },
            {
              content: '헬스체크 API로부터 받은 최소이용가능 버전을 기반으로 사용자 이용 제어',
            },
          ],
        },
        {
          content: '배송시간/금액 등 주문 검증 프로세스 추가',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '실시간으로 정보가 변하는 커머스 특성 상 매 스텝에서 검증 프로세스 실행',
            },
            {
              content: '재고, 가격, 할인율 등 주문 프로세스별로 검증 로직 추가',
            },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=com.teamfresh.dawn_market',
        },
      ],
      skillKeywords: ['Clean Architecture', 'DI', 'MVVM', 'One Activity-Multi Fragments'],
    },
    {
      title: 'TMS 매니저앱 — 기사님들의 새벽배송 업무처리를 위한 앱',
      where: '팀프레시',
      startedAt: '2020-12',
      endedAt: '2024-11',
      descriptions: [
        {
          content: '역할 : 안드로이드 개발자 / 안드로이드 앱 개발 100%',
        },
        {
          content: '회차배송',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '통합 시스템을 각 센터별 / 시간대로 분리해 배송 시스템을 효율화',
            },
            {
              content: '회차배송 라우팅 로직 신설',
            },
            {
              content: '기능 이용 매니저를 대상으로 하는 ‘다회차 배송 로직’ 신설',
            },
          ],
        },
        {
          content: 'MVVM',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '뷰와 로직을 분기해 필요한 데이터 흐름에 따라 UI를 업데이트하는 MVVM 로직 도입',
            },
          ],
        },
        {
          content: '데이터 흐름 변경, 실시간 처리에서 비동기 처리 변경',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: 'Room을 이용한 내부 DB 구현',
            },
            {
              content: '업무에 필요한 정보를 저장하는 내부 DB 구현',
            },
            {
              content: '통신이 원활한 곳에서 모든 데이터를 미리 저장해두도록 함.',
            },
          ],
        },
        {
          content: '매니저앱 V2',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '전체 MVVM 패턴 도입',
            },
            {
              content: 'OneActivity - Multi Fragments 구조 도입',
            },
            {
              content: '프로젝트 구조화 - 단일책임 원칙 준수, 재사용성을 중시한 코드 구현',
            },
          ],
        },
        {
          content: '회원가입기능 추가',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '회원가입 기능 추가',
            },
            {
              content: '아이디 / 비밀번호 / 전화번호 유효성검증 개발',
            },
            {
              content: '네이버 OCR을 이용한 사업자 자동 등록 기능 개발',
            },
          ],
        },
        {
          content: '클린아키텍처 도입',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'UseCase를 도입하여 하나의 명확한 역할을 하는 단위를 구성하고, DI(Dependency Injection)로 ViewModel에 주입함.',
            },
            {
              content:
                'API 호출 로직이 중복되지 않고, 여러 기능에서 동일한 API를 필요로 할 때 하나의 UseCase를 재사용할 수 있도록 함. 이렇게 함으로써 코드의 응집도를 높이고 변경 시 발생하는 사이드 이펙트를 최소화할 수 있음.',
            },
          ],
        },
        {
          content: '업무처리 프로세스 / 디자인 개편',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '한 집에 여러 배송건이 있을 때, 기존에는 각 배송을 따로 처리해야 하는 비효율 발생. 동일 건을 한 번에 처리할 수 있도록 개선.',
            },
            {
              content:
                '네이버 지도 / 구글 지도 / 카카오 지도와 유사한 형태의 BottomSheet를 가진 형태의 모던 UI로 변경',
            },
            {
              content: 'Compose UI 도입',
            },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=kr.teamfresh.tms_manager',
        },
      ],
      skillKeywords: ['Clean Architecture', 'DI', 'MVVM', 'One Activity-Multi Fragments'],
    },
    {
      title: '임베디드 프로젝트',
      where: 'Givata Co., Ltd.',
      startedAt: '2016-12',
      endedAt: '2020-12',
      descriptions: [
        {
          content: '위치기반 센서 시스템 개발 (Firmware, Android App)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '사용기술 : Embedded - C, Android | S/W개발 참여도 : 100%',
            },
            {
              content: '환경 센서 개발 [위치기반 서비스]',
            },
            {
              content: 'Atmel의 32bit ARM 프로세서를 이용한 MCU 펌웨어 제작',
            },
            {
              content: 'UART, I2C를 이용한 블루투스 사용 경험',
            },
            {
              content: '기기 연동 Android App(BLE 앱) 개발 경험',
            },
            {
              content: 'Linux 서버 운용 (동시접속 100명 수준)',
            },
            {
              content: 'Android APP 연동 자체 서버 구축',
            },
            {
              content: '프론트엔드 구축',
            },
          ],
        },
        {
          content: '스마트팩토리 시스템 개발 (Firmware, System)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '사용기술 : Embedded - C, Android | S/W개발 참여도 : 100%',
            },
            {
              content: '화학공정 OO 측정 인라인 센서 개발',
            },
            {
              content: '센서 데이터 수집 시스템 개발',
            },
          ],
        },
        {
          content: '바이오 센서 시스템 개발 (Firmware, Android App)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '사용기술 : Embedded - C, Android | S/W개발 참여도 : 100%',
            },
            {
              content: '초저전력 OO리더기 개발 [비콘 서비스]',
            },
            {
              content: 'Cypress Cyble 32bit 프로세스를 이용한 저전력 동작 임베디드 펌웨어 개발',
            },
            {
              content: '실시간 혹은 시간 주기로 동작하는 OO 리더기 개발',
            },
            {
              content: '리더기 연동 BLE 앱 개발',
            },
          ],
        },
        {
          content: '헬스케어 센서 시스템 개발 (Firmware, Android App)',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '사용기술 : Embedded - C, Android, JAVA | S/W개발 참여도 : 100%',
            },
            {
              content: '모바일 휴대용 OO 센서 개발 [스킨케어 분야]',
            },
            {
              content: 'OO 센서 개발 기획, 개발, 디바이스 검증, 인증 업무 진행',
            },
            {
              content: 'H/W 3D 모델링 제작',
            },
            {
              content: '기기 연동 Android App(BLE 앱) 개발 경험',
            },
            {
              content: 'Linux 서버 운용 (동시접속 100명 수준)',
            },
            {
              content: 'Android APP 연동 자체 서버 구축',
            },
          ],
        },
      ],
    },
  ],
};

export default project;
