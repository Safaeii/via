
export type DailyWeather = {
  date: string;
  weatherCode: number;
  maxTemperature: number;
  minTemperature: number;
};

export type WeatherData = {
  temperature: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  weatherCode: number;
  forecast: DailyWeather[];
};

type OpenMeteoResponse = {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    wind_speed_10m: number;
    pressure_msl: number;
    weather_code: number;
  };

  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
};

export async function getDestinationWeather(
  latitude: number,
  longitude: number
): Promise<WeatherData> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),

    current:
      "temperature_2m,relative_humidity_2m,wind_speed_10m,pressure_msl,weather_code",

    daily:
      "weather_code,temperature_2m_max,temperature_2m_min",

    forecast_days: "5",
    timezone: "auto",
  });

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params}`,
    {
      next: { revalidate: 1800 },
    }
  );

  if (!response.ok) {
    throw new Error("دریافت اطلاعات آب‌وهوا با خطا مواجه شد");
  }

  const data: OpenMeteoResponse = await response.json();

  const forecast: DailyWeather[] = data.daily.time.map(
    (date, index) => ({
      date,
      weatherCode: data.daily.weather_code[index],
      maxTemperature: data.daily.temperature_2m_max[index],
      minTemperature: data.daily.temperature_2m_min[index],
    })
  );

  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    windSpeed: data.current.wind_speed_10m,
    pressure: data.current.pressure_msl,
    weatherCode: data.current.weather_code,
    forecast,
  };
}
