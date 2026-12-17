import { IntroducePayload } from '../types/introduce';
import { latestUpdatedAt } from '../package.json';

const introduce: IntroducePayload = {
  disable: false,

  contents: [
    '안녕하세요, 정우재입니다. 임베디드 센서 펌웨어 개발자로 커리어를 시작해, 현재는 10년차 안드로이드 개발자이자 기술 PM으로 일하고 있습니다.',
    "NAMUHˣ A1 AOSP 개발자로 SK Intellix에 합류해, 현재는 로봇(NAMUHˣ A1)을 등록하고 제어하는 'Hi NAMUH' 앱의 프론트 파트를 리딩하고 있습니다. 개발 PM 역할을 맡아 초기 구상을 사양으로 구체화하고, PoC부터 실제 서비스화까지 전 과정을 전담하고 있습니다.",
    '고민보다는 행동을 통한 빠른 실패를 추구합니다. 신기술을 두려움 없이 프로덕트에 적용하며, 최근에는 음성 LLM 서비스와 로보틱스 선행과제로 영역을 넓히고 있습니다. 다양한 직군과 협업하며 유저 편의성을 고려한 프로덕트 개선을 위해 노력하고 있습니다.',
  ],
  sign: '정우재',
  latestUpdated: latestUpdatedAt,
};

export default introduce;
