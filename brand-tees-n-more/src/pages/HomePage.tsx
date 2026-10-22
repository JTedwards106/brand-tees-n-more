import { Footer } from "../components/Home/Footer";
import { Header } from "../components/Home/Header";
import { HeroHeader } from "../components/Home/HeroHeader";
import { TwoColGridLayout } from "../components/Home/TwoColGridLayout";

export function HomePage() {
  return (
    <>
      <div className="bg-surface font-body-md text-on-surface antialiased">
        <Header />
      </div>
      <main className="w-full pt-[112px] xl:pt-20 bg-surface min-h-[calc(100vh-80px)]">
        <div className="flex flex-col w-full">
          <HeroHeader />
          <TwoColGridLayout />
        </div>
      </main>
      <footer className="w-full bg-[#FFF8E7] border-t border-primary-container/30">
        <Footer />
      </footer>
    </>
  );
}
