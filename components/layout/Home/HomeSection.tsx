import CtaBanner from "@/components/common/Ctabanner";
import About from "@/components/homesection/About";
import Banner from "@/components/homesection/Banner";
import Blog from "@/components/homesection/Blog";
import Destinations from "@/components/homesection/Destination";
import Services from "@/components/homesection/Services";
import StatusTracker from "@/components/homesection/StatusTracker";
import Testimonial from "@/components/homesection/Testimonial";

export default function HomeSection(){
    return(
        <>
        <Banner/>
        <About/>
        <Services/>
        <StatusTracker/>
        <Destinations/>
        <Testimonial/>
        <Blog/>
        <CtaBanner/>
        </>
    )
}