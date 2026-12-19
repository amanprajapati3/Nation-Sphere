import BreadcrumbBanner from "@/components/common/Breadcrumb";
import CtaBanner from "@/components/common/Ctabanner";
import Process from "@/components/sections/process/Process";
import { site } from "@/data";

export default function ProcessPage() {
  const breadcrumb = site.process.breadcrumb;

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
      <Process />
      <CtaBanner />
    </>
  );
}
