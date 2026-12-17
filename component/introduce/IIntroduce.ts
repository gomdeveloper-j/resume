import { ICommon } from '../common/ICommon';

export declare namespace IIntroduce {
  export interface Payload extends ICommon.Payload {
    contents: (string | Content)[];
    sign: string;
    latestUpdated: string;
  }

  export interface Content {
    title: string;
    content: string;
  }
}
