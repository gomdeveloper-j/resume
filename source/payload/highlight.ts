import { HighlightPayload } from '../types/highlight';

const highlight: HighlightPayload = {
  disable: false,
  list: [
    {
      title: '기획 · 사양',
      description:
        '기획·사양 단계부터 참여해 임원·사업부서와 함께 사양을 구체화합니다. 플랫폼 제약, 스토어 정책, 연동 시스템의 조건을 검토해 구현 가능한 기능 사양으로 정리하고, 의사결정이 필요한 사항은 대안과 일정, 리스크를 정리해 협의합니다.',
      keywords: ['사양 정의', '이해관계자 협의'],
    },
    {
      title: 'PoC · 설계',
      description:
        'PoC로 먼저 검증한 뒤 본 개발로 연결합니다. 기술적 실현 가능성과 사용자 경험을 작은 범위에서 확인하고, 그 결과를 바탕으로 출시 범위를 조율하며 앱과 연동 시스템의 구조를 설계합니다.',
      keywords: ['PoC', '시스템 설계'],
    },
    {
      title: '개발 관리',
      description:
        '개발 과정에서는 PO 역할을 함께 수행합니다. 초기 출시 기능과 고도화 기능을 나누어 우선순위를 정하고, 과제별 진척도와 의존성, 리스크를 추적해 일정에 영향을 주는 이슈를 조기에 공유합니다.',
      keywords: ['우선순위', '일정 · 리스크 관리'],
    },
    {
      title: '검증 · 보고',
      description:
        '구현 결과는 기능 사양 기준으로 검증해 사업팀과 임원진에게 보고합니다. 개발자와 협력사의 PR을 사양서와 대조해 검토하고, AI Agent를 활용한 QA로 검증 범위를 넓히고 있습니다.',
      keywords: ['PR 리뷰', 'AI Agent QA'],
    },
  ],
};

export default highlight;
