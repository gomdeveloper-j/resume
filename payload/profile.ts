import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { IProfile } from '../component/profile/IProfile';

const profile: IProfile.Payload = {
  disable: false,

  role: 'Android Developer · Technical PM',
  name: {
    title: '정우재',
    small: '(Woojae Jeong)',
  },
  contact: [
    {
      title: 'gomdeveloper_j@naver.com',
      link: 'mailto:gomdeveloper_j@naver.com',
      icon: faEnvelope,
    },
  ],
};

export default profile;
