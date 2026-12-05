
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
  Thermometer,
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

  if ([51, 53, 55, 61, 63, 65].includes(code)) {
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

export default async function DestinationWeather({
  latitude,
  longitude,
}: Props) {
  try {
    const weather = await getDestinationWeather(latitude, longitude);

    const weatherInfo = getWeatherInfo(weather.weatherCode);
    const WeatherIcon = weatherInfo.icon;

    return (
      <section
        className="mt-10 rounded-3xl border border-sky-200/70 bg-sky-100/60 p-6 shadow-sm backdrop-blur-md md:p-8"
      >
        {/* عنوان */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
            آب‌وهوای مقصد
          </h2>

          <span className="rounded-full bg-white/70 px-4 py-1.5 text-sm text-sky-700">
            وضعیت فعلی
          </span>
        </div>

        {/* دما و وضعیت هوا */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
          <WeatherIcon
            size={48}
            strokeWidth={1.5}
            className="text-sky-600"
          />

          <span className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            {Math.round(weather.temperature)}°C
          </span>

          <span className="text-base text-slate-600">
            {weatherInfo.label}
          </span>
        </div>

        {/* اطلاعات تکمیلی */}
        <div className="mt-8 border-t border-sky-200/80 pt-6">
          <div className="grid grid-cols-3 gap-3">

            {/* رطوبت */}
            <div className="flex flex-col items-center gap-2">
              <Droplets
                size={25}
                strokeWidth={1.7}
                className="text-sky-600"
              />

              <span className="text-lg font-bold text-slate-900">
                {weather.humidity}٪
              </span>

              <span className="text-xs text-slate-500 sm:text-sm">
                رطوبت
              </span>
            </div>

            {/* سرعت باد */}
            <div className="flex flex-col items-center gap-2">
              <Wind
                size={25}
                strokeWidth={1.7}
                className="text-sky-600"
              />

              <span className="text-lg font-bold text-slate-900">
                {weather.windSpeed} km/h
              </span>

              <span className="text-xs text-slate-500 sm:text-sm">
                سرعت باد
              </span>
            </div>

            {/* دما */}
            <div className="flex flex-col items-center gap-2">
              <Thermometer
                size={25}
                strokeWidth={1.7}
                className="text-sky-600"
              />

              <span className="text-lg font-bold text-slate-900">
                {Math.round(weather.temperature)}°C
              </span>

              <span className="text-xs text-slate-500 sm:text-sm">
                دمای فعلی
              </span>
            </div>

          </div>
        </div>

        {/* منبع اطلاعات */}
        <p className="mt-6 text-center text-xs text-slate-500">
          اطلاعات آب‌وهوا از Open-Meteo
        </p>
      </section>
    );
  } catch {
    return (
      <section className="mt-10 rounded-3xl border border-sky-200/70 bg-sky-100/60 p-6">
        <h2 className="text-xl font-bold text-slate-900">
          آب‌وهوای مقصد
        </h2>

        <p className="mt-3 text-sm text-slate-600">
          در حال حاضر دریافت اطلاعات آب‌وهوا امکان‌پذیر نیست.
        </p>
      </section>
    );
  }
}
لهف