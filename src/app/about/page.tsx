import type { Metadata, NextPage } from 'next';
import { AboutContainer } from '~/about/Container';
import { Footer } from '~/shared/components/Footer';
import { MainLayout } from '~/shared/components/MainLayout';
import { ImageModal } from '~/shared/components/modal/ImageModal';
import { Navbar } from '~/shared/components/nav/Navbar';
import { createPageMetadata } from '~/shared/helpers/metadata';
import { Portal } from '~/shared/portal/Container';

export const metadata: Metadata = createPageMetadata({
  title: '1ilsang | Software Engineer',
  description:
    '우아한형제들 Software Engineer, MDN 한국팀 Organizer, Node.js Triager',
  path: '/about',
});

const About: NextPage = () => {
  return (
    <MainLayout>
      <Navbar />
      <AboutContainer />
      <Footer />
      <Portal>
        <ImageModal />
      </Portal>
    </MainLayout>
  );
};

export default About;
