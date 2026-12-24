export interface Property {
  documentId: string;
  title: string;
  slug: string;
  price: string;
  purpose: string;
  areaSize: number;
  areaUnit: string;
  bedrooms: number | null;
  bathrooms: number | null;
  city: { name: string } | null;
  address: { area: string } | null;
  images: { url: string }[] | null;
};

export interface City {
  documentId: string;
  name: string;
  slug: string;
}

export interface Setting{
  siteName: string;
  logo: { url: string } | null;
  navLinks: { id: number; label: string; url: string }[];
};
export interface InputFieldProps {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  icon: React.ReactNode;
  rightElement?: React.ReactNode;
};