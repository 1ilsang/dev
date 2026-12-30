import { type Metadata, type NextPage } from 'next';

import { Footer } from '~/shared/components/Footer';
import { MainLayout } from '~/shared/components/MainLayout';
import { Navbar } from '~/shared/components/nav/Navbar';
import { getAllPost } from '~/shared/helpers/mdx/getPost';
import { createPageMetadata } from '~/shared/helpers/metadata';
import { getTagSummaries, TagListContainer } from '~/tags/tagList';

export const metadata: Metadata = createPageMetadata({
  title: '1ilsang | Tags',
  description: '태그별 글 모음',
  path: '/tags',
});

const Tags: NextPage = async () => {
  const tags = getTagSummaries(await getAllPost());

  return (
    <MainLayout>
      <Navbar />
      <TagListContainer tags={tags} />
      <Footer />
    </MainLayout>
  );
};

export default Tags;
