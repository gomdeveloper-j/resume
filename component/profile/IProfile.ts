import { IconDefinition } from '@fortawesome/free-solid-svg-icons';
import { ICommon } from '../common/ICommon';

export declare namespace IProfile {
  export interface Payload extends ICommon.Payload {
    /** 프로필 사진. 생략하면 사진 없이 이름 영역이 전체 폭을 차지한다. */
    image?: string;
    /** 이름 위에 표시되는 직함 */
    role?: string;
    name: {
      title: string;
      small?: string;
    };
    contact: Contact[];
    notice?: {
      title: string;
      icon?: IconDefinition;
    };
  }

  interface Contact {
    icon: IconDefinition;
    title?: string;
    link?: string;
    badge?: true;
  }
}
