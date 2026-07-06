import HeroSection from '../components/HeroSection';
import LatestDropRail from '../components/LatestDropRail';
import ProductGrid from '../components/ProductGrid';
import CategoryWall from '../components/CategoryWall';
import CompleteTheLook from '../components/CompleteTheLook';
import StoreAtmosphere from '../components/StoreAtmosphere';
import CustomPrintsTeaser from '../components/CustomPrintsTeaser';
import SocialProofWall from '../components/SocialProofWall';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <LatestDropRail />
      <ProductGrid />
      <CategoryWall />
      <CompleteTheLook />
      <StoreAtmosphere />
      <CustomPrintsTeaser />
      <SocialProofWall />
    </main>
  );
}
