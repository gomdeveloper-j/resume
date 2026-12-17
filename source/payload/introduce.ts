import { IntroducePayload } from '../types/introduce';
import { latestUpdatedAt } from '../package.json';

const introduce: IntroducePayload = {
  disable: false,

  contents: [
    "10년차 개발자로, SK인텔릭스 Data플랫폼 팀에서 웰니스 로봇 플랫폼 '하이나무'와 가전 IoT 서비스의 모바일 앱 출시를 총괄하고 있습니다. 개발 PM 역할을 맡아 초기 구상을 사양으로 구체화하고, PoC부터 실제 서비스화까지 전 과정을 전담하고 있습니다.",
    "A1 나무엑스 사용자 앱의 양산 출시와 이후 운영을 수행했습니다. 수행사로부터 앱을 인계받아 코드 구조와 미비한 사양을 재정의하고, 3개월간 Jira 이슈 2,200여 건을 처리해 목표 일정에 맞춰 출시했습니다. 양산 이후에는 5,000여 대 기기를 대상으로 9번의 메이저 업데이트를 진행하며 신규 기능 배포와 운영 안정화를 이어왔고, 앱 심사와 정책 대응, QA 협력사 선정, 검증 환경 구성까지 출시 전 단계 전반을 담당했습니다.",
    "최근에는 음성 LLM 서비스와 로보틱스 선행과제로 영역을 넓히고 있습니다. 디바이스와 앱에서 데이터, LLM 서비스까지 이어지는 흐름을 이해하는 기술 PM으로서, 새로운 기술이 실제 서비스로 출시되는 과정을 만들어가고 있습니다.",
  ],
  sign: '정우재',
  latestUpdated: latestUpdatedAt,
};

export default introduce;
