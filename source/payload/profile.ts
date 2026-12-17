import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { ProfilePayload } from '../types/profile';

const profile: ProfilePayload = {
  disable: false,

  // GitHub Pages 하위 경로(/resume)에서 서비스되므로 경로를 포함해 적는다.
  image: '/resume/profile.png',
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
    { value: '10년', label: '총 경력' },
    { value: 'SK 인텔릭스', label: '현 소속' },
    { value: 'Android / AOSP / 기술\u00a0PM', label: '직무' },
    { value: '로보틱스 · IoT · 물류 · 커머스', label: '도메인' },
  ],
};

export default profile;
