import Faq from "@/components/sections/faq/Faq";
import { site } from "@/data";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import CtaBanner from "@/components/common/Ctabanner";

export default function FaqPage() {
  const breadcrumb = site.faq.breadcrumb;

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
      <Faq/>
      <CtaBanner/>
    </>
  );
}
