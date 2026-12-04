import { getServicesPageMetadata, ServicesPage } from '@/components/service/ServicesPage';


export const generateMetadata = () => getServicesPageMetadata('btl', '/btlServices');

export default function BTLServices() {
  return <ServicesPage category="btl" />;
}
