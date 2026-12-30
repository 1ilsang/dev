import type { Metadata, NextPage } from 'next';

import { PostListContainer } from '~/posts/Container';
import { type PostType } from '~/posts/models';
import { Footer } from '~/shared/components/Footer';
import { MainLayout } from '~/shared/components/MainLayout';
import { Navbar } from '~/shared/components/nav/Navbar';
import { getAllPost } from '~/shared/helpers/mdx/getPost';
import { createPageMetadata } from '~/shared/helpers/metadata';

export const metadata: Metadata = createPageMetadata({
  title: '1ilsang | Posts',
  description: '기술 블로그 글 목록',
  path: '/posts',
});

export type ServerPost = Omit<PostType, 'MDX'>;

const PostHome: NextPage = async () => {
  const posts: Omit<PostType, 'MDX'>[] = (await getAllPost()).map(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ({ MDX, ...rest }) => ({
      ...rest,
    }),
  );

  return (
    <MainLayout className="flex min-h-dvh flex-col">
      <Navbar showPrint />
      <PostListContainer posts={posts} />
      <Footer showPrint />
    </MainLayout>
  );
};

export default PostHome;
