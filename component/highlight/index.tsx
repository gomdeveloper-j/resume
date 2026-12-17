import { Row, Col } from 'reactstrap';
import { PropsWithChildren } from 'react';
import { IHighlight } from './IHighlight';
import { Style } from '../common/Style';
import { PreProcessingComponent } from '../common/PreProcessingComponent';

type Payload = IHighlight.Payload;

export const Highlight = {
  Component: ({ payload }: PropsWithChildren<{ payload: Payload }>) => {
    return PreProcessingComponent<Payload>({
      payload,
      component: Component,
    });
  },
};

function Component({ payload }: PropsWithChildren<{ payload: Payload }>) {
  return (
    <Row className="mt-4">
      {payload.list.map((item, index) => (
        <Col xs={6} md={3} key={index.toString()} className="mb-3">
          <div
            className="text-center h-100"
            style={{ backgroundColor: '#f5f7fb', borderRadius: '12px', padding: '18px 8px' }}
          >
            <div style={{ ...Style.blue, fontSize: '1.9em', fontWeight: 700, lineHeight: 1.2 }}>
              {item.value}
            </div>
            <div style={{ ...Style.gray, fontSize: '0.85em', lineHeight: 1.4, marginTop: '6px' }}>
              {item.label}
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
}
