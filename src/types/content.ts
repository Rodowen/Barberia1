export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  active: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  active: boolean;
}

export interface SiteInfo {
  name: string;
  address: string;
  phone: string;
  hours: {
    weekdays: string;
    sunday: string;
  };
}

export interface Content {
  services: Service[];
  offers: Offer[];
  info: SiteInfo;
}
