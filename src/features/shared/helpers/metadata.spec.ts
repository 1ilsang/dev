import { createPageMetadata } from './metadata';

describe('createPageMetadata', () => {
  const metadata = createPageMetadata({
    title: '1ilsang | #nodejs',
    description: 'nodejs 태그의 글 목록',
    path: '/tags/nodejs',
  });

  test('공유 정보에 홈이 아닌 페이지의 값을 넣는다', () => {
    expect(metadata.openGraph).toMatchObject({
      title: '1ilsang | #nodejs',
      description: 'nodejs 태그의 글 목록',
      url: '/tags/nodejs',
    });
    expect(metadata.twitter).toMatchObject({
      title: '1ilsang | #nodejs',
      description: 'nodejs 태그의 글 목록',
    });
  });

  test('canonical과 RSS 링크를 함께 넣는다', () => {
    expect(metadata.alternates).toEqual({
      canonical: '/tags/nodejs',
      types: { 'application/rss+xml': '/feed.xml' },
    });
  });
});
