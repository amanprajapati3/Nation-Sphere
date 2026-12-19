import BreadcrumbBanner from '@/components/common/Breadcrumb';
import CtaBanner from '@/components/common/Ctabanner';
import Services from '@/components/homesection/Services';
import { site } from '@/data';

export default function ServicesPage() {
  const breadcrumb = site.services.breadcrumb;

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
      <Services variant="page" />
      <CtaBanner/>
    </>
  );
}
