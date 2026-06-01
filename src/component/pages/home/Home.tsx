import Categories from "./Categories";
import FeaturedProducts from "./FeaturedProducts";
import HeroSlider from "./HeroSlider";
import HomeStats from "./HomeStats";
import PromoFeatures from "./PromoFeatures";
import Testimonials from "./Testimonial";

export default function Home() {
    return (
        <>
            {/* Slider */}
            <HeroSlider/>
            {/* Stats */}
            <HomeStats/>
            {/* Categories */}
            <Categories/>
            {/* Featured Products */}
            <FeaturedProducts/>
            {/* Promo Features */}
            <PromoFeatures/>
            {/* Testimonails */}
            <Testimonials/>
        </>
    )
}