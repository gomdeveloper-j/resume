import { IEducation } from '../component/education/IEducation';

const education: IEducation.Payload = {
  disable: false,

  list: [
    {
      title: '세종대학교',
      subTitle: '컴퓨터공학과 졸업',
      startedAt: '2010-03',
      endedAt: '2018-02',
    },
    {
      title: '2017 NCIA 스마트콘텐츠ICT융합 SW인력양성과정',
      subTitle: '수료',
      startedAt: '2016-07',
      endedAt: '2016-11',
    },
  ],
};

export default education;
