import { site } from "@/data";
import BreadcrumbBanner from "@/components/common/Breadcrumb";
import Contact from "@/components/sections/contact/Contact";

export default function ContactPage() {
  const breadcrumb = site.contact.breadcrumb;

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
      <Contact/>
    </>
  );
}
