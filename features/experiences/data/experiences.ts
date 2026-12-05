// داده‌های نمونه رابط کاربری؛ در مرحله بعد با سرویس واقعی جایگزین می‌شوند.
import type { Experience } from "../types/experience";

export const experiences: Experience[] = [
  {
    id: 1,
    title: 'اقامتگاه‌های روی آب',
    description:
      'بالای لاگون‌های شفاف در یک ویلا روی آب بیدار شوید و آرامش را تجربه کنید.',
    image:
        '/images/هتل ترنج کیش.jpg',
    icon: 'Waves',
  },
  {
    id: 2,
    title: 'ماجراجویی در مسیر طبیعت',
    description:
      'کفش‌های خود را ببندید و با راهنمایان محلی در مسیرهای زیبا قدم بزنید.',
    image:
         '/images/images.jpeg',
    icon: 'Mountain',
  },
  {
    id: 3,
    title: 'غواصی در مرجان‌ها',
    description:
      'به باغ‌های مرجانی رنگارنگ شیرجه بزنید و زندگی دریایی گرمسیری را از نزدیک ببینید.',
    image:
        '/images/images11.jpeg',
    icon: 'Fish',
  },
  {
    id: 4,
    title: 'شام گورمه',
    description:
      'منوهای تستینگ سرآشپزهای برنده را در فضاهایی خیره‌کننده نوش جان کنید.',
    image:
          '/images/images12.jpeg',
    icon: 'UtensilsCrossed',
  },
  {
    id: 5,
    title: 'اقامت‌های سلامت‌محور',
    description:
      'با آیین‌های اسپا، جلسات یوگا و لحظات آرامش‌بخش ذهنی، انرژی خود را دوباره به‌دست آورید.',
    image:
         '/images/images22.jpeg',
    icon: 'Flower2',
  },
];
