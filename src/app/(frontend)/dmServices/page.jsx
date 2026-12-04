import { getServicesPageMetadata, ServicesPage } from '@/components/service/ServicesPage';


export const generateMetadata = () => getServicesPageMetadata('digital', '/dmServices');

export default function DMServices() {
  return <ServicesPage category="digital" simpleHeading />;
}
