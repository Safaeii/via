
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
      <section className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 text-slate-800 shadow-lg">

        {/* عنوان و دمای فعلی */}
        <div className="flex flex-wrap items-center justify-between gap-6 p-6 md:p-8">
          <div>
            <span className="text-sm font-bold text-sky-600">
              VIA WEATHER
            </span>

            <h2 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
              آب‌وهوای مقصد
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              وضعیت فعلی و پیش‌بینی روزهای آینده
            </p>
          </div>

          <div className="flex items-center gap-4">
            <WeatherIcon
              size={64}
              strokeWidth={1.5}
              className="text-amber-500"
            />

            <div>
              <p className="text-5xl font-bold tracking-tight text-slate-900">
                {Math.round(weather.temperature)}°
                <span className="text-2xl">C</span>
              </p>

              <p className="mt-2 text-sm text-slate-600">
                {weatherInfo.label}
              </p>
            </div>
          </div>
        </div>

        {/* اطلاعات تکمیلی */}
        <div className="grid grid-cols-3 gap-3 border-y border-slate-200 bg-white/40 px-4 py-6 md:px-8">

          <div className="flex flex-col items-center gap-2">
            <Wind className="text-sky-600" size={25} />

            <span className="text-lg font-semibold text-slate-900">
              {Math.round(weather.windSpeed)}
            </span>

            <span className="text-xs text-slate-500">
              سرعت باد (km/h)
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Droplets className="text-sky-600" size={25} />

            <span className="text-lg font-semibold text-slate-900">
              {Math.round(weather.humidity)}٪
            </span>

            <span className="text-xs text-slate-500">
              رطوبت
            </span>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Gauge className="text-sky-600" size={25} />

            <span className="text-lg font-semibold text-slate-900">
              {Math.round(weather.pressure)}
            </span>

            <span className="text-xs text-slate-500">
              فشار هوا (hPa)
            </span>
          </div>
        </div>

        {/* پیش‌بینی پنج روز آینده */}
        <div className="p-6 md:p-8">
          <h3 className="mb-6 text-lg font-bold text-slate-900">
            پیش‌بینی آب‌وهوا
            <span className="mr-2 text-sm font-normal text-slate-500">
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
                  className="flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white/70 p-4 transition duration-300 hover:-translate-y-1 hover:bg-white"
                >
                  <span className="text-sm font-medium text-slate-700">
                    {formatDay(day.date)}
                  </span>

                  <DayIcon
                    size={34}
                    strokeWidth={1.5}
                    className="text-amber-500"
                  />

                  <span className="text-xs text-slate-500">
                    {info.label}
                  </span>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-900">
                      {Math.round(day.maxTemperature)}°
                    </span>

                    <span className="text-sm text-slate-500">
                      {Math.round(day.minTemperature)}°
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* منبع اطلاعات */}
        <div className="border-t border-slate-200 px-6 py-4 text-center">
          <p className="text-xs text-slate-500">
            اطلاعات آب‌وهوا از Open-Meteo دریافت می‌شود.
          </p>
        </div>
      </section>
    );
  } catch {
    return (
      <section className="mt-12 rounded-3xl border border-slate-200 bg-slate-100 p-8 text-slate-800">
        <h2 className="text-xl font-bold text-slate-900">
          آب‌وهوای مقصد
        </h2>

        <p className="mt-3 text-sm text-slate-500">
          در حال حاضر دریافت اطلاعات آب‌وهوا امکان‌پذیر نیست.
        </p>
      </section>
    );
  }
}
