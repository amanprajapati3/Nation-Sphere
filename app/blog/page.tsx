import BreadcrumbBanner from '@/components/common/Breadcrumb';
import CtaBanner from '@/components/common/Ctabanner';
import Blog from '@/components/homesection/Blog';
import { site } from '@/data';

export default function BlogPage() {
  const breadcrumb = site.blog.breadcrumb;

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
      <Blog variant="page" />
      <CtaBanner/>
    </>
  );
}
