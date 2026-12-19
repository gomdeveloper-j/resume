import { ResumePage } from '../component/page/ResumePage';
import { pmPayload } from '../payload';

/** 루트 주소. 이미 공유된 링크가 깨지지 않도록 PM용 이력서를 그대로 보여준다. */
export default function Index() {
  return <ResumePage payload={pmPayload} />;
}
