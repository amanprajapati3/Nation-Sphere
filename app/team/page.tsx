import BreadcrumbBanner from '@/components/common/Breadcrumb';
import CtaBanner from '@/components/common/Ctabanner';
import Team from '@/components/sections/team/Team';
import { site } from '@/data';

export default function TeamPage() {
  const breadcrumb = site.team.breadcrumb;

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
      <Team />
      <CtaBanner/>
    </>
  );
}
