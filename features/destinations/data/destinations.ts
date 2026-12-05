// داده‌های نمونه رابط کاربری؛ در مرحله بعد با سرویس واقعی جایگزین می‌شوند.
import type { Destination } from "../types/destination";

export const destinations: Destination[] = [
  {
    id: 1,
    name: 'سانتورینی',
    country: 'یونان',
    image:
      '/images/Boracay_Island_-_Sunset.jpg',
    stays: 184,
    tag: 'جزیره‌ای',
  },
  {
    id: 2,
    name: 'کیوتو',
    country: 'ژاپن',
    image:
      '/images/800px-Kinkaku3402CBcropped.jpg',
    stays: 126,
    tag: 'فرهنگی',
  },
  {
    id: 3,
    name: 'پاریس',
    country: 'فرانسه',
    image:
   '/images/paeis.jpg',
    stays: 312,
    tag: 'شهری',
  },
  {
    id: 4,
    name: 'بالی',
    country: 'اندونزی',
    image:
'/images/Wilkes_Island_Wake_Atoll_(170410).jpg',
    stays: 247,
    tag: 'حاره‌ای',
  },
  {
    id: 5,
    name: 'دبی',
    country: 'امارات',
    image:
    '/images/Burj-Al-Arab-Hotel-Dubai-United-Arab-Emirates1.jpg',
    stays: 198,
    tag: 'شهری',
  },
  {
    id: 6,
    name: 'کوه‌های آلپ',
    country: 'سوئیس',
    image:
     '/images/2281000.jpg',
    stays: 92,
    tag: 'کوهستانی',
  },
];
