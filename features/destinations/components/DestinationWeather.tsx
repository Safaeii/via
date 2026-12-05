
import {
  Cloud,
  CloudSun,
  Sun,
  CloudFog,
  CloudRain,
  CloudSnow,
  CloudLightning,
  Droplets,
  Wind,
  Gauge,
} from "lucide-react";

import { getDestinationWeather } from "../services/weatherService";

type Props = {
  latitude: number;
  longitude: number;
};

function getWeatherInfo(code: number) {
  if (code === 0) {
    return { label: "آسمان صاف", icon: Sun };
  }

  if ([1, 2, 3].includes(code)) {
    return { label: "نیمه‌ابری", icon: CloudSun };
  }

  if ([45, 48].includes(code)) {
    return { label: "مه‌آلود", icon: CloudFog };
  }

  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) {
    return { label: "بارانی", icon: CloudRain };
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return { label: "برفی", icon: CloudSnow };
  }

  if ([95, 96, 99].includes(code)) {
    return { label: "طوفانی", icon: CloudLightning };
  }

  return { label: "وضعیت نامشخص", icon: Cloud };
}

function formatDay(date: string) {
  return new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

export default async function DestinationWeather({
  latitude,
  longitude,
}: Props) {
  try {
    const weather = await getDestinationWeather(latitude, longitude);

    const weatherInfo = getWeatherInfo(weather.weatherCode);
    const WeatherIcon = weatherInfo.icon;

    return (
      <section className="mt-12 overflow-hidden rounded-3xl border border-[#D8BD83]/30 bg-gradient-to-br from-[#344B67] via-[#2D425C] to-[#263A53] text-[#F4EFE5] shadow-xl shadow-[#1E3045]/10">

        {/* عنوان و دمای فعلی */}
        <div className="flex flex-wrap items-center justify-between gap-6 p-6 md:p-8">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-[#D8BD83]">
              VIA WEATHER
            </span>

            <h2 className="mt-3 text-2xl font-bold text-[#F4EFE5] md:text-3xl">
              آب‌وهوای مقصد
            </h2>

            <p className="mt-2 text-sm text-[#D5DCE5]">
              وضعیت فعلی و پیش‌بینی روزهای آینده
            </p>
          </div>

          <div className="flex items-center gap-4">
            <WeatherIcon
              size={64}
              strokeWidth={1.5}
              className="text-[#D8BD83]"
            />

            <div>
              <p className="text-5xl font-bold tracking-tight text-[#F4EFE5]">
                {Math.round(weather.temperature)}°
                <span className="text-2xl">C</span>
              </p>

              <p className="mt-2 text-sm text-[#D5DCE5]">
                {weatherInfo.label}
              </p>
            </div>
          </div>
        </div>

        {/* اطلاعات تکمیلی */}
        <div className="grid grid-cols-3 gap-3 border-y border-[#D8BD83]/20 bg-[#20334A]/35 px-4 py-6 md:px-8">

          <div className="flex flex-col items-center gap-2">
            <Wind className="text-[#D8BD83]" size={25} />

            <span className="text-lg font-semibold text-[#F4EFE5]">
              {Math.round(weather.windSpeed)}
            </span>

            <span className="text-xs text-[#D5DCE5]">
              سرعت باد (km/h)
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Droplets className="text-[#D8BD83]" size={25} />

            <span className="text-lg font-semibold text-[#F4EFE5]">
              {Math.round(weather.humidity)}٪
            </span>

            <span className="text-xs text-[#D5DCE5]">
              رطوبت
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Gauge className="text-[#D8BD83]" size={25} />

            <span className="text-lg font-semibold text-[#F4EFE5]">
              {Math.round(weather.pressure)}
            </span>

            <span className="text-xs text-[#D5DCE5]">
              فشار هوا (hPa)
            </span>
          </div>
        </div>

        {/* پیش‌بینی پنج روز آینده */}
        <div className="p-6 md:p-8">
          <h3 className="mb-6 text-lg font-bold text-[#F4EFE5]">
            پیش‌بینی آب‌وهوا
            <span className="mr-2 text-sm font-normal text-[#D5DCE5]">
              پنج روز آینده
            </span>
          </h3>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {weather.forecast.map((day) => {
              const info = getWeatherInfo(day.weatherCode);
              const DayIcon = info.icon;

              return (
                <div
                  key={day.date}
                  className="flex flex-col items-center gap-3 rounded-2xl border border-[#D8BD83]/20 bg-[#F4EFE5]/[0.07] p-4 transition duration-300 hover:-translate-y-1 hover:border-[#D8BD83]/50 hover:bg-[#F4EFE5]/[0.12]"
                >
                  <span className="text-sm font-medium text-[#F4EFE5]">
                    {formatDay(day.date)}
                  </span>

                  <DayIcon
                    size={34}
                    strokeWidth={1.5}
                    className="text-[#D8BD83]"
                  />

                  <span className="text-xs text-[#D5DCE5]">
                    {info.label}
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-[#F4EFE5]">
                      {Math.round(day.maxTemperature)}°
                    </span>

                    <span className="text-sm text-[#C2CCD8]">
                      {Math.round(day.minTemperature)}°
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* منبع اطلاعات */}
        <div className="border-t border-[#D8BD83]/20 px-6 py-4 text-center">
          <p className="text-xs text-[#C2CCD8]">
            اطلاعات آب‌وهوا از Open-Meteo دریافت می‌شود.
          </p>
        </div>
      </section>
    );
  } catch {
    return (
      <section className="mt-12 rounded-3xl border border-[#D8BD83]/30 bg-[#344B67] p-8 text-[#F4EFE5]">
        <h2 className="text-xl font-bold text-[#F4EFE5]">
          آب‌وهوای مقصد
        </h2>

        <p className="mt-3 text-sm text-[#D5DCE5]">
          در حال حاضر دریافت اطلاعات آب‌وهوا امکان‌پذیر نیست.
        </p>
      </section>
    );
  }
}
