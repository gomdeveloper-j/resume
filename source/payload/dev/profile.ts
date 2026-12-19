import { ProfilePayload } from '../../types/profile';
import base from '../profile';

const profile: ProfilePayload = {
  ...base,
  tagline: 'Android Developer',
  headings: [
    { value: '10년', label: '총 경력' },
    { value: 'SK 인텔릭스', label: '현 소속' },
    { value: 'Android · AOSP', label: '직무' },
    { value: '로보틱스 · IoT · 물류 · 커머스', label: '도메인' },
  ],
};

export default profile;
