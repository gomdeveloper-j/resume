import { ProjectPayload } from '../../types/project';
import base from '../project';

// AOSP · 임베디드 프로젝트는 PM용과 같은 내용을 쓴다.
const aosp = base.list.find((item) => item.title.startsWith('NAMUHˣ A1 AOSP'));
const embedded = base.list.find((item) => item.title.startsWith('임베디드'));

const project: ProjectPayload = {
  disable: false,
  list: [
    {
      title: 'Hi NAMUH — 클린 아키텍처 전환',
      where: 'SK Intellix · 설계 · 구현 100% 담당',
      startedAt: '2025-11',
      endedAt: '2026-09',
      descriptions: [
        {
          content:
            '싱글톤 하나에 API · 상태 · 비즈니스 로직이 몰린 구조를 계층형 멀티모듈 클린 아키텍처로 전환. 운영 중인 서비스를 멈추지 않고 3번의 정기 배포에 나눠 단계적으로 적용',
        },
        {
          content: '기존 구조의 문제',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'ApiManager 하나에 API · 상태 · 비즈니스 로직 집중' },
            { content: '전역 ViewModel로 생명주기 미준수 · 메모리 릭, 옵저빙 패턴 남용' },
          ],
        },
        {
          content: '운영 무중단 3단계 전환',
          weight: 'MEDIUM',
          descriptions: [
            { content: '1단계 : 모듈 1개 → 5개 계층 분리, Hilt · convention plugin 도입' },
            { content: '2단계 : DTO · Mapper 분리(15개 영역), domain 모델의 MutableState 제거' },
            { content: '3단계 : domain의 Android 의존 31건 제거 → 순수 JVM 모듈' },
          ],
        },
        {
          content: '결과 (2.0.7 → 2.3.0)',
          weight: 'MEDIUM',
          descriptions: [
            { content: '앱 안정성(Firebase) 80% → 99.8%' },
            { content: '싱글톤 getInstance() 호출 1,836회 · 367파일 → 29회' },
            { content: 'ApiManager 직접 호출 217회 · 58파일 → 0' },
            { content: '생명주기 준수 ViewModel 0 → 144개' },
            { content: 'EventBus 의존 85곳 → 5곳' },
          ],
        },
      ],
      skillKeywords: ['Kotlin', 'Hilt', 'Coroutines', 'Compose', 'Gradle', 'R8'],
    },
    {
      title: 'Hi NAMUH — 기기 제어 · 맵 편집',
      where: 'SK Intellix · 안드로이드 앱 개발 100%',
      startedAt: '2025-07',
      descriptions: [
        {
          content:
            '로봇(NAMUHˣ A1)을 앱에서 등록하고 실시간으로 제어하며, 로봇이 만든 지도를 편집하는 기능을 담당',
        },
        {
          content: '기기 제어',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '맵핑 · 청정 · 이동 · 스케줄 명령을 앱 API + MQTT로 실시간 전달, 로봇 상태 동기화',
            },
            { content: 'Android Geofencing API로 귀가 시 동작하는 웰컴 스케줄 구현' },
          ],
        },
        {
          content: '맵 편집',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '맵 업로드 · 받기, 금지공간 이동 · 회전 · 크기 조절, 공간 할당, 스캐닝 포인트',
            },
          ],
        },
        {
          content: '기기 등록',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'BLE GATT Read/Write, 시리얼 검증, Wi-Fi 정보 전달(프로비저닝)' },
            { content: '서버 발급 키로 BLE 통신 구간 암호화' },
            {
              content:
                '저사양 단말 등록 실패의 원인을 requestMtu · discoverServices 호출 스레드 문제로 규명해 수정',
            },
          ],
        },
        {
          content: '다양한 단말 대응',
          weight: 'MEDIUM',
          descriptions: [
            { content: '폴더블 가로 화면 조작부 재배치, 저해상도(667dp) 단말 화면 분기' },
          ],
        },
      ],
      skillKeywords: ['Kotlin', 'MQTT', 'BLE', 'Coroutines', 'Compose'],
    },
    {
      title: 'Hi NAMUH — 정기 배포 운영',
      where: 'SK Intellix · 안드로이드 개발 리드 · 앱 오너',
      startedAt: '2025-07',
      descriptions: [
        {
          content:
            '협력사가 개발하던 앱을 인수해 전체 기능을 재개발하고, 2~3개월 주기의 정기 배포(MR)로 서비스를 확장하며 운영 장애 없이 운영',
        },
        {
          content: '역할',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '기획 · 서버 · Firmware · QA와 사양 조율, 일정 · 범위 산정, 운영 배포 책임',
            },
            { content: '협력사 구현분의 사양 정의 · 코드 리뷰 · 배포 판단' },
          ],
        },
        {
          content: '배포 체계',
          weight: 'MEDIUM',
          descriptions: [
            { content: '협력사 인수인계 이후 미구현 Jira Ticket 약 2,200건 처리' },
            { content: '개발 → SQE 검증 빌드 → 운영 배포 → Hotfix 당일 대응의 릴리즈 체계' },
            { content: '배포별 운영 브랜치 고정으로 운영본 보존, 2개 버전 라인 병행 배포' },
            { content: 'R8 · 난독화 검증 환경을 추가해 릴리즈 빌드 결함 사전 차단' },
          ],
        },
        {
          content: '결과',
          weight: 'MEDIUM',
          descriptions: [
            { content: '정기 배포 9회(25.10 ~ 26.10) 일정 지연 0건 · 운영 장애 0건' },
            { content: '기능 · 결함 약 900건 개발 · 배포 (SQE 결함 358건 포함)' },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=com.magic.android.iot&hl=ko',
        },
      ],
      skillKeywords: ['Kotlin', 'Compose', 'Firebase', 'GitLab', 'Jira'],
    },
    {
      title: 'Hi NAMUH — 웰니스 서비스 출시',
      where: 'SK Intellix · Live View · Safe Care · My Healthcare',
      startedAt: '2026-02',
      endedAt: '2026-10',
      descriptions: [
        {
          content:
            '로봇 카메라 실시간 영상(Live View), 에스원 긴급출동(Safe Care), 바이탈 연동 LLM 건강 상담(My Healthcare)을 2.1.0으로 오픈하고 이후 정기 배포에서 안정화',
        },
        {
          content: '스트리밍 연결',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'WebRTC PoC → 구현 가이드 작성 → Signaling · TURN 연동' },
            { content: 'Data Channel로 기기 제어 (조이스틱 원격 이동, 회전, 주행영역 판단)' },
            { content: '네트워크 전환 · 시그널링 단절을 감지해 12초 내 강제 재연결' },
            { content: 'Amazon KVS 전환, R8 난독화 대응' },
          ],
        },
        {
          content: '이용 정책 · 보안',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '90초 연결 제한 · 30초 미사용 자동 종료, 홈잠금 · 프라이버시 모드 중 진입 제한',
            },
            { content: '개인정보 보호를 위한 영상 암호화' },
          ],
        },
        {
          content: 'LLM 건강 상담',
          weight: 'MEDIUM',
          descriptions: [{ content: 'LLM 서버 연동, 대화형 UI와 상담 결과 표시 구현' }],
        },
      ],
      skillKeywords: ['Kotlin', 'WebRTC', 'KVS', 'MQTT', 'Compose'],
    },
    {
      title: 'Hi NAMUH — 앱 보안 강화',
      where: 'SK Intellix · App 측 조치 100% 담당 (백엔드 3명과 협업)',
      startedAt: '2026-01',
      endedAt: '2026-10',
      descriptions: [
        {
          content:
            '헬스케어 데이터를 다루는 앱으로서 ISMS-P 인증 심사와 외부 보안 감사 지적사항을 조치하고, 기기 위변조 검증을 서버 검증 구조로 재설계',
        },
        {
          content: '감사 대응',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '보안성 검토 전용 빌드 환경, allowBackup=false, R8 난독화 규칙, 루팅 · Frida 탐지',
            },
            { content: 'Cognito 토큰 참조 제거, 관리자 기능 진입 권한 재검증 3건' },
          ],
        },
        {
          content: 'Play Integrity 서버 검증 이관',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'AS-IS : 앱 리소스에 서비스 계정 키를 포함해 기기에서 토큰 복호화 → 키 유출 시 검증 무력화',
            },
            {
              content:
                'TO-BE : 백엔드에서 토큰 검증, 1회용 nonce 발급 · 검증, 요청 제한(Redis) 적용',
            },
          ],
        },
        {
          content: '제3자 SDK 정리',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'Datadog SDK 제거, ONNX Runtime 텔레메트리 자동 초기화 탐지 · 차단' },
          ],
        },
      ],
      skillKeywords: ['Kotlin', 'Play Integrity', 'R8', 'Spring Boot', 'Cognito'],
    },
    {
      title: 'Hi NAMUH — Compose 디자인 시스템 · PoC',
      where: 'SK Intellix · App 탑재 담당',
      startedAt: '2026-07',
      descriptions: [
        {
          content: 'UIUX 2.0',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'Compose 디자인 시스템 구축 (공통 컴포넌트 · 테마 토큰)' },
            {
              content:
                '글라스모피즘 backdrop blur, edge-to-edge, 기능 플래그로 1.0 / 2.0 화면 전환',
            },
          ],
        },
        {
          content: 'PoC 탑재',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'Live View 동작 중 제어, 음성 기기제어, 커뮤니케이터, 에어케어 에이전트' },
          ],
        },
      ],
      skillKeywords: ['Kotlin', 'Compose', 'Figma'],
    },
    ...(aosp ? [aosp] : []),
    {
      title: '새벽시장 — 식자재 유통 플랫폼 앱',
      where: '팀프레시 · 앱 개발 리더(Android, iOS 통합) · 안드로이드 개발 50%',
      startedAt: '2022-09',
      endedAt: '2023-09',
      descriptions: [
        {
          content:
            '11명(백엔드 4, 안드로이드 3, iOS 1, 기획 1, 디자이너 2) 프로젝트에서 일정관리, 개발범위 산정, 아키텍처 설계 담당',
        },
        {
          content: '설계',
          weight: 'MEDIUM',
          descriptions: [
            { content: '클린 아키텍처 도입 : App · Presentation · Domain · Data 모듈 분리' },
            {
              content:
                '신규 프로젝트에도 재사용할 수 있는 베이스 프로젝트 제작, Generic Function으로 보일러플레이트 제거',
            },
            {
              content:
                '디자이너와 컴포넌트를 미리 정의한 디자인 시스템 도입, 파라미터로 일관된 뷰 생성',
            },
            { content: 'Mocking API로 백엔드 진척도와 무관하게 사전 정의한 도메인으로 개발' },
          ],
        },
        {
          content: '결제 · 인증',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'PG 결제 모듈 2종 연동, 간편결제와 보안 키패드 연동' },
            { content: 'JWT OAuth 2.0 기반 토큰 인증과 자동로그인 구현' },
            {
              content:
                'TokenAuthenticator로 만료 토큰 갱신 : 토큰이 필요한 API가 동시에 호출돼도 재발급은 한 번만 일어나도록 처리',
            },
          ],
        },
        {
          content: 'Server Driven UI',
          weight: 'MEDIUM',
          descriptions: [
            {
              content: '서버 파라미터로 뷰를 동적으로 그리는 프로토콜 구성, 레이아웃별 도메인 정의',
            },
            {
              content:
                '어드민 웹에서 수정한 메인 화면을 앱 배포 없이 반영, Android · iOS · Frontend 공통 명칭 사용',
            },
          ],
        },
        {
          content: '딥링크',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '딥링크 도메인 설계, NavGraph 커스텀과 PathSegment 파싱으로 앱 내 모든 화면 진입 지원',
            },
          ],
        },
        {
          content: '보안 · 검증',
          weight: 'MEDIUM',
          descriptions: [
            { content: '루트 유저 · 개발자 모드 차단, 난독화, Cipher를 이용한 내부 DB 암호화' },
            {
              content:
                '헬스체크 API 기반 최소 버전 검증, 재고 · 가격 · 할인율 등 주문 단계별 검증 로직',
            },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=com.teamfresh.dawn_market',
        },
      ],
      skillKeywords: ['Kotlin', 'Clean Architecture', 'MVVM', 'DI', 'One Activity-Multi Fragments'],
    },
    {
      title: 'TMS 매니저앱 — 배송 관리 시스템',
      where: '팀프레시 · 안드로이드 앱 개발 100%',
      startedAt: '2020-12',
      endedAt: '2024-11',
      descriptions: [
        {
          content: '회차배송',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                '통합 배송 시스템을 센터별 · 시간대별로 분리, 회차배송 라우팅과 다회차 배송 로직 신설',
            },
            { content: '도입 이후 일일 배송가능 물량 20% 증가' },
          ],
        },
        {
          content: '구조 개편',
          weight: 'MEDIUM',
          descriptions: [
            {
              content:
                'MVVM 도입 : Activity 1개에 몰린 코드와 API 응답 순서에 따른 크래시를 관찰자 패턴으로 해소, 앱 안정성 83% → 95%',
            },
            {
              content:
                'V2 : 전체 MVVM, Single Activity - Multi Fragments 구조로 재작성. 기능 추가 공수 스토리포인트 기준 20% 이상 감소',
            },
            {
              content:
                'V3 : App · Domain · Data · Presentation 4계층 클린 아키텍처, UseCase와 DI로 중복 API 로직 제거',
            },
            { content: 'V4 : 다건 배송 일괄 처리, 3단 BottomSheet 기반 UI 개편, Compose 도입' },
          ],
        },
        {
          content: '음영지역 대응',
          weight: 'MEDIUM',
          descriptions: [
            { content: 'Room 내부 DB로 통신이 원활한 곳에서 업무 데이터를 미리 저장' },
            { content: '전송 실패 건을 Room에 저장했다가 통신 가능한 환경에서 재전송' },
          ],
        },
        {
          content: '현장 업무 개선',
          weight: 'MEDIUM',
          descriptions: [
            { content: '촬영 화면에 상세주소 · 동/호수 표기, 직전 3개월 대비 오배송률 15% 감소' },
            { content: '지도 SDK 3종(네이버, 카카오, T맵) 연동, 다음 → 카카오 SDK 마이그레이션' },
            { content: '회원가입 기능 추가 : 유효성 검증, 네이버 OCR을 이용한 사업자 자동 등록' },
            { content: 'Crashlytics 도입, 폴더블 생명주기 대응, 비속어 필터' },
          ],
        },
        {
          content: 'Google Play',
          weight: 'MEDIUM',
          postHref: 'https://play.google.com/store/apps/details?id=kr.teamfresh.tms_manager',
        },
      ],
      skillKeywords: ['Kotlin', 'Clean Architecture', 'MVVM', 'Room', 'Compose', 'Crashlytics'],
    },
    ...(embedded ? [embedded] : []),
  ],
};

export default project;
