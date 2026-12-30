import type { Metadata } from 'next';
import { ImageUrl, MetaTitle } from '~/shared/constants/blog';

type PageMetadataParams = {
  title: string;
  description: string;
  path: string;
};

export const RSS_ALTERNATE = {
  'application/rss+xml': '/feed.xml',
} as const;

/**
 * Next.js는 하위 페이지의 openGraph, twitter, alternates를 레이아웃 값과 합치지 않고 통째로 바꾼다.
 * 일부만 적으면 나머지가 빠지고, 적지 않으면 홈의 값이 나오므로 한곳에서 모두 채운다.
 */
export const createPageMetadata = ({
  title,
  description,
  path,
}: PageMetadataParams): Metadata => ({
  title,
  description,
  alternates: { canonical: path, types: RSS_ALTERNATE },
  openGraph: {
    type: 'website',
    siteName: MetaTitle.HOME,
    title,
    description,
    url: path,
    images: [{ url: ImageUrl.HOME, alt: 'home' }],
    locale: 'ko_KR',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [ImageUrl.HOME],
  },
});
