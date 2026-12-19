import { site } from "@/data";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import LegalPage from "@/components/sections/legal/LegalPage";

export default function DisclaimerPage() {
  const page = site.legal.disclaimer;
  const { breadcrumb } = page;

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
      <LegalPage data={page} />
    </>
  );
}
