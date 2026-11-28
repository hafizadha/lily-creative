export type ProductImage = {
  url: string;
  publicId?: string;
  alt?: string;
};

export type Product = {
  id: string;
  slug: string;
  nameMs: string;
  nameEn: string;
  descMs: string;
  descEn: string;
  categoryId: string;
  price: number;
  priceIsFrom: boolean;
  images: ProductImage[];
  tags: string[];
  featured: boolean;
  active: boolean;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
};

export type Category = {
  id: string;
  nameMs: string;
  nameEn: string;
  slug: string;
  sortOrder: number;
};

export type SiteSettings = {
  shopName: string;
  taglineMs: string;
  taglineEn: string;
  aboutMs: string;
  aboutEn: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  email: string;
  address: string;
  mapUrl: string;
  hoursMs: string;
  hoursEn: string;
  announcementMs: string;
  announcementEn: string;
};

export type CatalogData = {
  products: Product[];
  categories: Category[];
};

export type BookingStatus = "pending" | "approved" | "rejected";

export type BookingSlot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  capacity: number;
  booked: number;
  noteMs: string;
  noteEn: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type Booking = {
  id: string;
  slotId: string;
  slotDate: string;
  slotStart: string;
  slotEnd: string;
  name: string;
  phone: string;
  note: string;
  status: BookingStatus;
  createdAt?: string;
  approvedAt?: string;
};

export type AdminBookingsData = {
  slots: BookingSlot[];
  bookings: Booking[];
};
