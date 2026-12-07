import { getServicesPageMetadata, ServicesPage } from '@/components/service/ServicesPage';


export const generateMetadata = () => getServicesPageMetadata('atl', '/atlServices');

export default function ATLServices() {
  return <ServicesPage category="atl" />;
}
