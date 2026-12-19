import BreadcrumbBanner from '@/components/common/Breadcrumb';
import CtaBanner from '@/components/common/Ctabanner';
import Testimonial from '@/components/homesection/Testimonial';
import { site } from '@/data';

export default function TestimonialPage() {
  const breadcrumb = site.testimonial.breadcrumb;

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
      <Testimonial variant="page" />
      <CtaBanner/>
    </>
  );
}
