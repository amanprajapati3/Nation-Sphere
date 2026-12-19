import siteData from "./site.json";

export type RawSiteData = typeof siteData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

export type NationsphereHeaderData =
  typeof siteData.NationsphereEmbassies.sections.Header.variants.NationsphereEmbassiesHeader1;
export type NationsphereFooterData =
  typeof siteData.NationsphereEmbassies.sections.Footer.variants.NationsphereEmbassiesFooter1;
export type NationsphereBannerData =
  typeof siteData.NationsphereEmbassies.sections.Banner.variants.NationsphereEmbassiesBanner1;
export type NationsphereServicesData =
  typeof siteData.NationsphereEmbassies.sections.Services.variants.NationsphereEmbassiesServices1;
export type NationsphereStatusTrackerData =
  typeof siteData.NationsphereEmbassies.sections.StatusTracker.variants.NationsphereEmbassiesStatusTracker1;
export type NationsphereAboutData =
  typeof siteData.NationsphereEmbassies.sections.About.variants.NationsphereEmbassiesAbout1;
export type NationsphereTeamData =
  typeof siteData.NationsphereEmbassies.sections.Team.variants.NationsphereEmbassiesTeam1;
export type NationsphereTeamMember =
  NationsphereTeamData["members"][number];
export type NationsphereTestimonialData =
  typeof siteData.NationsphereEmbassies.sections.Testimonial.variants.NationsphereEmbassiesTestimonial1;
export type NationsphereDestinationsData =
  typeof siteData.NationsphereEmbassies.sections.Destinations.variants.NationsphereEmbassiesDestinations1;
export type NationsphereCtaBannerData =
  typeof siteData.NationsphereEmbassies.sections.CtaBanner.variants.NationsphereEmbassiesCtaBanner1;
export type NationsphereBlogData =
  typeof siteData.NationsphereEmbassies.sections.Blog.variants.NationsphereEmbassiesBlog1;
export type NationsphereWhyChooseUsData =
  typeof siteData.NationsphereEmbassies.sections.WhyChooseUs.variants.NationsphereEmbassiesWhyChooseUs1;
export type NationsphereMissionVisionData =
  typeof siteData.NationsphereEmbassies.sections.MissionVision.variants.NationsphereEmbassiesMissionVision1;
export type NationsphereProcessData =
  typeof siteData.NationsphereEmbassies.sections.Process.variants.NationsphereEmbassiesProcess1;
export type NationsphereContactData =
  typeof siteData.NationsphereEmbassies.sections.Contact.variants.NationsphereEmbassiesContact1;
export type NationsphereFaqData =
  typeof siteData.NationsphereEmbassies.sections.Faq.variants.NationsphereEmbassiesFaq1;
export type NationsphereAssessmentData =
  typeof siteData.NationsphereEmbassies.sections.Assessment.variants.NationsphereEmbassiesAssessment1;
export type NationsphereEnquiryData =
  typeof siteData.NationsphereEmbassies.sections.Enquiry.variants.NationsphereEmbassiesEnquiry1;
export type NationsphereLegalPageData =
  typeof siteData.NationsphereEmbassies.sections.Legal.variants.NationsphereEmbassiesLegal1.terms;
export type NationsphereThankYouData =
  typeof siteData.NationsphereEmbassies.sections.ThankYou.variants.NationsphereEmbassiesThankYou1;

const sec = siteData.NationsphereEmbassies.sections;

export const site = {
  header: sec.Header.variants.NationsphereEmbassiesHeader1,
  footer: sec.Footer.variants.NationsphereEmbassiesFooter1,
  banner: sec.Banner.variants.NationsphereEmbassiesBanner1,
  services: sec.Services.variants.NationsphereEmbassiesServices1,
  statusTracker: sec.StatusTracker.variants.NationsphereEmbassiesStatusTracker1,
  about: sec.About.variants.NationsphereEmbassiesAbout1,
  team: sec.Team.variants.NationsphereEmbassiesTeam1,
  testimonial: sec.Testimonial.variants.NationsphereEmbassiesTestimonial1,
  destinations: sec.Destinations.variants.NationsphereEmbassiesDestinations1,
  ctaBanner: sec.CtaBanner.variants.NationsphereEmbassiesCtaBanner1,
  blog: sec.Blog.variants.NationsphereEmbassiesBlog1,
  whyChooseUs: sec.WhyChooseUs.variants.NationsphereEmbassiesWhyChooseUs1,
  missionVision: sec.MissionVision.variants.NationsphereEmbassiesMissionVision1,
  process: sec.Process.variants.NationsphereEmbassiesProcess1,
  contact: sec.Contact.variants.NationsphereEmbassiesContact1,
  faq: sec.Faq.variants.NationsphereEmbassiesFaq1,
  assessment: sec.Assessment.variants.NationsphereEmbassiesAssessment1,
  enquiry: sec.Enquiry.variants.NationsphereEmbassiesEnquiry1,
  legal: sec.Legal.variants.NationsphereEmbassiesLegal1,
  thankYou: sec.ThankYou.variants.NationsphereEmbassiesThankYou1,
};

export default siteData;