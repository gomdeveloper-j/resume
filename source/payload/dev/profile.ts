import { ProfilePayload } from '../../types/profile';
import base from '../profile';

const profile: ProfilePayload = {
  ...base,
  tagline: 'Android Developer',
  headings: [
    { value: '10년', label: '총 경력' },
    { value: '80% → 99.8%', label: '앱 안정성' },
    { value: '9회', label: '정기 배포' },
    { value: 'SK 인텔릭스', label: '현 소속' },
  ],
};

export default profile;
