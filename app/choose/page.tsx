import BreadcrumbBanner from "@/components/common/Breadcrumb";
import CtaBanner from "@/components/common/Ctabanner";
import Choose from "@/components/sections/choose/Choose";
import Team from "@/components/sections/team/Team";
import { site } from "@/data";

export default function ChoosePage() {
  const breadcrumb = site.whyChooseUs.breadcrumb;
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
      <Choose />
      <Team limit={4} showDots={false} />
      <CtaBanner/>
    </>
  );
}
