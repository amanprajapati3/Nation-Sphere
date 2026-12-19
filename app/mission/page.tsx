import BreadcrumbBanner from "@/components/common/Breadcrumb";
import CtaBanner from "@/components/common/Ctabanner";
import Mission from "@/components/sections/mission/Mission";
import Team from "@/components/sections/team/Team";
import { site } from "@/data";

export default function MissionPage() {
  const breadcrumb = site.missionVision.breadcrumb;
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
      <Mission />
      <Team limit={4} showDots={false}/>
      <CtaBanner/>
    </>
  );
}
