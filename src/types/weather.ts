export type WeatherData = {
  coord: {
    lon: number;
    lat: number;
  };
  weather: WeatherCondition[];
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  visibility: number;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  dt: number;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  timezone: number;
  name: string;
};

export type WeatherCondition = {
  id: number;
  main: string;
  description: string;
  icon: string;
};

export type ForecastData = {
  list: ForecastItem[];
  city: {
    name: string;
    country: string;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
};

export type ForecastItem = {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    humidity: number;
  };
  weather: WeatherCondition[];
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
  };
  visibility: number;
  pop: number;
  rain?: {
    '3h': number;
  };
  snow?: {
    '3h': number;
  };
  dt_txt: string;
};

export type DailyForecast = {
  date: string;
  dayName: string;
  tempMax: number;
  tempMin: number;
  icon: string;
  description: string;
  humidity: number;
  pop: number;
};

export type HourlyForecast = {
  time: string;
  temp: number;
  icon: string;
  description: string;
  pop: number;
};

export const weatherDescriptions: Record<string, string> = {
  'clear sky': 'آسمان صاف',
  'few clouds': 'کمی ابری',
  'scattered clouds': 'ابرهای پراکنده',
  'broken clouds': 'ابری',
  'overcast clouds': 'کاملاً ابری',
  'shower rain': 'رگبار باران',
  'rain': 'بارانی',
  'light rain': 'باران خفیف',
  'moderate rain': 'باران متوسط',
  'heavy intensity rain': 'باران شدید',
  'thunderstorm': 'رعد و برق',
  'snow': 'برفی',
  'light snow': 'برف خفیف',
  'mist': 'مه آلود',
  'fog': 'مه غلیظ',
  'haze': 'غبار آلود',
  'dust': 'گرد و غبار',
  'smoke': 'دود آلود',
  'drizzle': 'نم نم باران',
  'light intensity drizzle': 'نم نم باران خفیف',
};

export const persianDays: Record<string, string> = {
  'Sunday': 'یکشنبه',
  'Monday': 'دوشنبه',
  'Tuesday': 'سه‌شنبه',
  'Wednesday': 'چهارشنبه',
  'Thursday': 'پنجشنبه',
  'Friday': 'جمعه',
  'Saturday': 'شنبه',
};
