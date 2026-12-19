import { site } from "@/data";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import Assessment from "@/components/sections/assessment/Assessment";

export default function AssessmentPage() {
  const breadcrumb = site.assessment.breadcrumb;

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
      <Assessment/>
    </>
  );
}
