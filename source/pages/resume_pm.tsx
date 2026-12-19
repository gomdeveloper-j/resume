import { ResumePage } from '../component/page/ResumePage';
import { pmPayload } from '../payload';

/** PM 관점 이력서 */
export default function ResumePm() {
  return <ResumePage payload={pmPayload} />;
}
