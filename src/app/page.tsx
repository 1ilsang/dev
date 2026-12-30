import type { Metadata, NextPage } from 'next';

import { HomeContainer } from '~/home/Container';
import { MainLayout } from '~/shared/components/MainLayout';
import { Navbar } from '~/shared/components/nav/Navbar';
import { MetaDescription, MetaTitle } from '~/shared/constants/blog';
import { createPageMetadata } from '~/shared/helpers/metadata';

export const metadata: Metadata = createPageMetadata({
  title: MetaTitle.HOME,
  description: MetaDescription.HOME,
  path: '/',
});

const Home: NextPage = () => {
  return (
    <MainLayout>
      <Navbar />
      <HomeContainer />
    </MainLayout>
  );
};

export default Home;
