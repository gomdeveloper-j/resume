import { ICommon } from '../common/ICommon';

export declare namespace IHighlight {
  export interface Payload extends ICommon.Payload {
    list: Item[];
  }

  export interface Item {
    /** 크게 표시되는 수치 */
    value: string;
    /** 수치 아래 설명 */
    label: string;
  }
}
