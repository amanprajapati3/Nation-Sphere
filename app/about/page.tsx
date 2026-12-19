import BreadcrumbBanner from "@/components/common/Breadcrumb";
import About from "@/components/homesection/About";
import { site } from "@/data";
import WhyChooseUs from "@/components/sections/choose/Choose";
import MissionVision from "@/components/sections/mission/Mission";

export default function AboutPage() {
  const breadcrumb = site.about.breadcrumb;
  return (
    <>
      <BreadcrumbBanner
        current={breadcrumb.current}
        title={breadcrumb.title}
        image={breadcrumb.image}
        imageAlt={breadcrumb.imageAlt}
        homeLabel={breadcrumb.homeLabel}
        homeHref={breadcrumb.homeHref}
      />
      <About showButton={false} />
      <WhyChooseUs/>
      <MissionVision/>
    </>
  );
}
