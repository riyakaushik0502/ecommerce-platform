import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import Category from "../components/Category/Category";
import FeaturedProducts from "../components/FeaturedProducts/FeaturedProducts";
import TopDeals from "../components/TopDeals/TopDeals";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";
import Footer from "../components/Footer/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <Category />

      <FeaturedProducts />

      <TopDeals />

      <WhyChooseUs />

      <Footer />
    </>
  );
}

export default Home;