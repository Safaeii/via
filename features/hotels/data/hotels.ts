// داده‌های نمونه رابط کاربری؛ در مرحله بعد با سرویس واقعی جایگزین می‌شوند.
import type { Hotel } from "../types/hotel";

export const hotels: Hotel[] = [
  {
    id: 1,
    name: 'اقامتگاه صخره‌ای آبی',
    location: 'سانتورینی، یونان',
    image:
      '/images/Marble_Rocks_Jabalpur.jpg',
    price: 3200000,
    rating: 4.9,
    reviews: 412,
    tags: ['صبحانه رایگان', 'دید دریا', 'استخر'],
  },
  {
    id: 2,
    name: 'مسافرخانه باغ ساکورا',
    location: 'کیوتو، ژاپن',
    image:
      '/images/img-momijiya-hotel-6168289-kyoto-27.jpeg',
    price: 2100000,
    rating: 4.8,
    reviews: 358,
    tags: ['باغ', 'چشمه آب‌گرم', 'اتاق چای'],
  },
  {
    id: 3,
    name: 'میزون لومیر',
    location: 'پاریس، فرانسه',
    image:
         '/images/61b61741-7076-44bb-bbd9-4020e991d765.jpg',
    price: 2850000,
    rating: 4.7,
    reviews: 521,
    tags: ['بوتیک', 'مرکز شهر', 'بار'],
  },
  {
    id: 4,
    name: 'ویلای تگالالانگ',
    location: 'بالی، اندونزی',
    image:
        '/images/46da2fb6e58f09fdec09189b.jpg',
    price: 1750000,
    rating: 4.9,
    reviews: 289,
    tags: ['استخر خصوصی', 'دید شالیزار', 'اسپا'],
  },
  {
    id: 5,
    name: 'سوئیت‌های آسمان مارینا',
    location: 'دبی، امارات',
    image:
       '/images/An-aerial-view-of-the-Lower-and-Upper-Skyloop-1_credit-to-Safdie-Architects.jpg',
    price: 4100000,
    rating: 4.8,
    reviews: 673,
    tags: ['دید آسمان‌خط', 'استخر پشت‌بام', 'باشگاه'],
  },
  {
    id: 6,
    name: 'لج آلپن‌روز',
    location: 'کوه‌های آلپ، سوئیس',
    image:
      '/images/235fa7c735e3f05b5ea022cf.jpg',
    price: 2950000,
    rating: 4.9,
    reviews: 198,
    tags: ['دید کوهستان', 'شومینه', 'سونا'],
  },
];
