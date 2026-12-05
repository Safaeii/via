
import {
  Star,
  UserRound,
  MessageCircle,
  Send,
} from "lucide-react";

type Props = {
  destinationName: string;
};

const reviews = [
  {
    id: 1,
    name: "سارا محمدی",
    rating: 5,
    date: "۲ روز پیش",
    text: "تجربه فوق‌العاده‌ای از سفر به این شهر داشتم. جاذبه‌های گردشگری و فضای شهر واقعاً دیدنی بود.",
  },
  {
    id: 2,
    name: "علی رضایی",
    rating: 4,
    date: "۵ روز پیش",
    text: "شهر زیبایی بود و مکان‌های زیادی برای بازدید داشت. قطعاً ارزش سفر کردن داره.",
  },
  {
    id: 3,
    name: "نگار احمدی",
    rating: 5,
    date: "یک هفته پیش",
    text: "یکی از بهترین تجربه‌های سفرم بود. پیشنهاد می‌کنم حتماً از این شهر دیدن کنید.",
  },
];

export default function DestinationReviews({
  destinationName,
}: Props) {
  return (
    <section className="mt-12 rounded-3xl border border-[#D8BD83]/30 bg-gradient-to-br from-[#344B67] via-[#2D425C] to-[#263A53] p-6 text-[#F4EFE5] shadow-xl shadow-[#1E3045]/10 md:p-8">

      {/* عنوان */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <MessageCircle
              className="text-[#D8BD83]"
              size={24}
            />

            <h2 className="text-2xl font-bold text-[#F4EFE5]">
              نظرات مسافران
            </h2>
          </div>

          <p className="mt-2 text-sm text-[#D5DCE5]">
            تجربه مسافران از سفر به {destinationName}
          </p>
        </div>

        <div className="rounded-2xl border border-[#D8BD83]/30 bg-[#20334A]/50 px-5 py-3 text-center">
          <div className="flex items-center justify-center gap-1">
            <Star
              size={20}
              className="fill-[#D8BD83] text-[#D8BD83]"
            />

            <span className="text-2xl font-bold text-[#F4EFE5]">
              ۴.۸
            </span>
          </div>

          <p className="mt-1 text-xs text-[#D5DCE5]">
            امتیاز نمونه
          </p>
        </div>
      </div>

      {/* لیست نظرات */}
      <div className="mt-8 space-y-4">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="rounded-2xl border border-[#D8BD83]/20 bg-[#F4EFE5]/[0.07] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#D8BD83]/45 hover:bg-[#F4EFE5]/[0.10]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8BD83]/30 bg-[#D8BD83]/15 text-[#E8D3A5]">
                  <UserRound size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#F4EFE5]">
                    {review.name}
                  </h3>

                  <p className="mt-1 text-xs text-[#BFCBD8]">
                    {review.date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    size={16}
                    className={
                      index < review.rating
                        ? "fill-[#D8BD83] text-[#D8BD83]"
                        : "text-[#8190A2]"
                    }
                  />
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-7 text-[#E0E5EA]">
              {review.text}
            </p>
          </article>
        ))}
      </div>

      {/* فرم نمایشی */}
      <div className="mt-8 rounded-2xl border border-[#D8BD83]/25 bg-[#20334A]/45 p-5">
        <h3 className="text-lg font-bold text-[#F4EFE5]">
          تجربه خودت رو به اشتراک بذار
        </h3>

        <p className="mt-2 text-sm text-[#C2CCD8]">
          به‌زودی می‌تونی نظر و امتیازت رو برای این مقصد ثبت کنی.
        </p>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-[#E8DCC2]">
            نظر شما
          </label>

          <textarea
            disabled
            rows={4}
            placeholder="تجربه سفرت رو بنویس..."
            className="w-full resize-none rounded-xl border border-[#D8BD83]/20 bg-[#263A53] p-4 text-sm text-[#F4EFE5] outline-none placeholder:text-[#AAB6C5] disabled:cursor-not-allowed"
          />
        </div>

        <button
          type="button"
          disabled
          className="mt-4 flex cursor-not-allowed items-center gap-2 rounded-xl bg-[#D8BD83] px-5 py-3 text-sm font-semibold text-[#263A53] opacity-60"
        >
          <Send size={17} />
          ثبت نظر (به‌زودی)
        </button>
      </div>
    </section>
  );
}
