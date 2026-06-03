import useReveal from './hooks/useReveal'
import Navbar from './components/Navbar'
import BannerSlider from './components/BannerSlider'
import Hero from './components/Hero'
import ServiceFeatures from './components/ServiceFeatures'
import ShopByCategory from './components/ShopByCategory'
import PromoBanners from './components/PromoBanners'
import Services from './components/Services'
import ShopDeals from './components/ShopDeals'
import SaleCountdown from './components/SaleCountdown'
import Products from './components/Products'
import Wheels from './components/Wheels'
import Stats from './components/Stats'
import Process from './components/Process'
import Testimonials from './components/Testimonials'
import Journey from './components/Journey'
import Blog from './components/Blog'
import News from './components/News'
import WhyWorkWithUs from './components/WhyWorkWithUs'
import Reels from './components/Reels'
import Brands from './components/Brands'
import Footer from './components/Footer'
import ScrollTop from './components/ScrollTop'

export default function App() {
  useReveal()

  return (
    <div className="bg-mist text-ink">
      <Navbar />
      <main>
        <BannerSlider />
        <ServiceFeatures />
        <Hero />
        <ShopByCategory />
        <PromoBanners />
        <Services />
        <ShopDeals />
        <SaleCountdown />
        <Products />
        <Wheels />
        <Stats />
        <Process />
        <Testimonials />
        <Journey />
        <Blog />
        <News />
        <WhyWorkWithUs />
        <Reels />
        <Brands />
      </main>
      <Footer />
      <ScrollTop />
    </div>
  )
}
