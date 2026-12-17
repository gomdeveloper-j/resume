import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { ProfilePayload } from '../types/profile';

const profile: ProfilePayload = {
  disable: false,

  name: {
    title: '정우재',
    small: '(Woojae Jeong)',
  },
  tagline: 'Android Developer · Technical PM',
  contact: [
    {
      title: 'gomdeveloper_j@naver.com',
      link: 'mailto:gomdeveloper_j@naver.com',
      icon: faEnvelope,
    },
  ],
  headings: [
    { value: '10년차', label: '개발 경력' },
    { value: '2,200+', label: '3개월간 처리한 Jira 이슈' },
    { value: '5,000+', label: '운영 기기 (MR 9차)' },
    { value: '99.8%', label: '앱 안정성 (기존 80%)' },
  ],
};

export default profile;
