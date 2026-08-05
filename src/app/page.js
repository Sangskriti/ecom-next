

import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import PopularProducts from "@/components/PopularProducts";
import LatestProducts from "@/components/LatestProducts";
import FeaturedProducts from "@/components/FeaturedProducts";
import Dairy from "@/components/Dairy";


export default function Home() {
  return (
    <>
      
      
      <Hero />
      <Categories />
      <PopularProducts />
      <LatestProducts />
      <FeaturedProducts />
      <Dairy />
    </>
  );
}