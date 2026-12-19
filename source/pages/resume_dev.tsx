import { ResumePage } from '../component/page/ResumePage';
import { devPayload } from '../payload';

/** 개발자 관점 이력서 */
export default function ResumeDev() {
  return <ResumePage payload={devPayload} />;
}
