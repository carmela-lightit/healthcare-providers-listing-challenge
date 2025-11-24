export type Clinic = {
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  zip_code: string;
  phone: string;
};

export type Specialty = {
  id: number;
  name: string;
};

export type Provider = {
  id: number;
  name: string;
  email: string;
  phone: string;
  gender: string;
  about: string;
  languages: string[];
  profile_pic: string;
  specialty: Specialty;
  clinics: Clinic[];
  is_favorited: boolean;
};

export type ProvidersResponse = {
  data: Provider[];
  meta: {
    current_page: number;
    from: number;
    last_page: number;
    links: Array<{
      url: string | null;
      label: string;
      page: number | null;
      active: boolean;
    }>;
    path: string;
    per_page: number;
    to: number;
    total: number;
  };
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
};
