import { site } from "@/data";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import Enquiry from "@/components/sections/enquiry/Enquiry";
import CtaBanner from "@/components/common/Ctabanner";

export default function EnquiryPage() {
  const breadcrumb = site.enquiry.breadcrumb;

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
      <Enquiry/>
      <CtaBanner/>
    </>
  );
}
