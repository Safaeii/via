
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  CreditCard,
} from "lucide-react";

type CheckoutPageProps = {
  searchParams: Promise<{
    destination?: string;
    checkIn?: string;
    checkOut?: string;
    guests?: string;
  }>;
};

export default async function CheckoutPage({
  searchParams,
}: CheckoutPageProps) {
  const params = await searchParams;

  const destination = params.destination || "";
  const checkIn = params.checkIn || "";
  const checkOut = params.checkOut || "";
  const guests = Number(params.guests) || 1;

  const hasValidData =
    destination.trim() !== "" &&
    /^\d{4}-\d{2}-\d{2}$/.test(checkIn) &&
    /^\d{4}-\d{2}-\d{2}$/.test(checkOut) &&
    Number.isInteger(guests) &&
    guests >= 1 &&
    guests <= 20 &&
    new Date(checkOut) > new Date(checkIn);

  if (!hasValidData) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6">
        <div className="w-full max-w-md rounded-3xl border bg-white p-8 text-center shadow-lg">
          <h1 className="text-2xl font-bold text-gray-900">
            اطلاعات سفر معتبر نیست
          </h1>

          <p className="mt-4 text-sm text-gray-600">
            لطفاً ابتدا مقصد و تاریخ سفر خود را انتخاب کن.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-semibold text-white"
          >
            <ArrowRight size={18} />
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </main>
    );
  }

  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${date}T12:00:00Z`));

  return (
    <main className="min-h-screen bg-background px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent"
        >
          <ArrowRight size={18} />
          بازگشت
        </Link>

        <div className="mt-10">
          <p className="text-sm font-semibold text-accent">
            VIA TRAVEL
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            بررسی اطلاعات سفر
          </h1>

          <p className="mt-3 text-gray-600">
            اطلاعات سفر خود را قبل از ادامه بررسی کن.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">
            خلاصه رزرو
          </h2>

          <div className="mt-8 space-y-7">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-accent">
                <MapPin />
              </div>

              <div>
                <p className="text-sm text-gray-500">مقصد سفر</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {destination}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-accent">
                <CalendarDays />
              </div>

              <div>
                <p className="text-sm text-gray-500">تاریخ ورود</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {formatDate(checkIn)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-accent">
                <CalendarDays />
              </div>

              <div>
                <p className="text-sm text-gray-500">تاریخ خروج</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {formatDate(checkOut)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-accent">
                <Users />
              </div>

              <div>
                <p className="text-sm text-gray-500">تعداد مسافران</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {guests.toLocaleString("fa-IR")} بزرگسال
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-200 pt-8">
            <button
              type="button"
              disabled
              className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 font-semibold text-white opacity-60"
            >
              <CreditCard size={20} />
              ادامه به پرداخت (به‌زودی)
            </button>

            <p className="mt-4 text-center text-xs text-gray-500">
              در حال حاضر درگاه پرداخت به پروژه متصل نشده است.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
