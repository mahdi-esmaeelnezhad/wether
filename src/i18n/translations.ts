export type Language = 'en' | 'fa';

export type Translations = {
  appTitle: string;
  appSubtitle: string;
  enableLightMode: string;
  enableDarkMode: string;
  switchToFarsi: string;
  switchToEnglish: string;
  searchPlaceholder: string;
  searchButton: string;
  popularCities: string;
  tehran: string;
  mashhad: string;
  isfahan: string;
  shiraz: string;
  tabriz: string;
  kerman: string;
  london: string;
  paris: string;
  tokyo: string;
  newYork: string;
  loading: string;
  error: string;
  cityNotFound: string;
  fetchError: string;
  unknownError: string;
  welcomeTitle: string;
  welcomeDescription: string;
  feelsLike: string;
  humidity: string;
  wind: string;
  visibility: string;
  pressure: string;
  sunrise: string;
  sunset: string;
  kmh: string;
  km: string;
  north: string;
  northEast: string;
  east: string;
  southEast: string;
  south: string;
  southWest: string;
  west: string;
  northWest: string;
  hourlyForecast: string;
  dailyForecast: string;
  today: string;
  sunday: string;
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  clearSky: string;
  fewClouds: string;
  scatteredClouds: string;
  brokenClouds: string;
  overcastClouds: string;
  showerRain: string;
  rain: string;
  lightRain: string;
  moderateRain: string;
  heavyRain: string;
  thunderstorm: string;
  snow: string;
  lightSnow: string;
  mist: string;
  fog: string;
  haze: string;
  dust: string;
  smoke: string;
  drizzle: string;
  lightDrizzle: string;
  dataFrom: string;
};

export const translations: Record<Language, Translations> = {
  en: {
    appTitle: 'Weather',
    appSubtitle: 'Global weather forecast for cities around the world',
    enableLightMode: 'Enable light mode',
    enableDarkMode: 'Enable dark mode',
    switchToFarsi: 'فارسی',
    switchToEnglish: 'English',
    searchPlaceholder: 'Enter city name...',
    searchButton: 'Search',
    popularCities: 'Popular cities:',
    tehran: 'Tehran',
    mashhad: 'Mashhad',
    isfahan: 'Isfahan',
    shiraz: 'Shiraz',
    tabriz: 'Tabriz',
    kerman: 'Kerman',
    london: 'London',
    paris: 'Paris',
    tokyo: 'Tokyo',
    newYork: 'New York',
    loading: 'Loading weather data...',
    error: 'Error',
    cityNotFound: 'City not found. Please enter a valid city name.',
    fetchError: 'Error fetching weather data',
    unknownError: 'An unknown error occurred',
    welcomeTitle: 'Welcome to Weather App',
    welcomeDescription: 'Search for a city to see the current weather and forecast, or select from popular cities.',
    feelsLike: 'Feels like',
    humidity: 'Humidity',
    wind: 'Wind',
    visibility: 'Visibility',
    pressure: 'Pressure',
    sunrise: 'Sunrise',
    sunset: 'Sunset',
    kmh: 'km/h',
    km: 'km',
    north: 'North',
    northEast: 'North East',
    east: 'East',
    southEast: 'South East',
    south: 'South',
    southWest: 'South West',
    west: 'West',
    northWest: 'North West',
    hourlyForecast: 'Hourly Forecast',
    dailyForecast: 'Daily Forecast',
    today: 'Today',
    sunday: 'Sunday',
    monday: 'Monday',
    tuesday: 'Tuesday',
    wednesday: 'Wednesday',
    thursday: 'Thursday',
    friday: 'Friday',
    saturday: 'Saturday',
    clearSky: 'Clear sky',
    fewClouds: 'Few clouds',
    scatteredClouds: 'Scattered clouds',
    brokenClouds: 'Broken clouds',
    overcastClouds: 'Overcast clouds',
    showerRain: 'Shower rain',
    rain: 'Rain',
    lightRain: 'Light rain',
    moderateRain: 'Moderate rain',
    heavyRain: 'Heavy rain',
    thunderstorm: 'Thunderstorm',
    snow: 'Snow',
    lightSnow: 'Light snow',
    mist: 'Mist',
    fog: 'Fog',
    haze: 'Haze',
    dust: 'Dust',
    smoke: 'Smoke',
    drizzle: 'Drizzle',
    lightDrizzle: 'Light drizzle',
    dataFrom: 'Data provided by',
  },
  fa: {
    appTitle: 'آب و هوا',
    appSubtitle: 'پیش‌بینی وضعیت جوی شهرهای جهان',
    enableLightMode: 'فعال کردن حالت روشن',
    enableDarkMode: 'فعال کردن حالت تاریک',
    switchToFarsi: 'فارسی',
    switchToEnglish: 'English',
    searchPlaceholder: 'نام شهر را وارد کنید...',
    searchButton: 'جستجو',
    popularCities: 'شهرهای پرطرفدار:',
    tehran: 'تهران',
    mashhad: 'مشهد',
    isfahan: 'اصفهان',
    shiraz: 'شیراز',
    tabriz: 'تبریز',
    kerman: 'کرمان',
    london: 'لندن',
    paris: 'پاریس',
    tokyo: 'توکیو',
    newYork: 'نیویورک',
    loading: 'در حال دریافت اطلاعات...',
    error: 'خطا',
    cityNotFound: 'شهر مورد نظر یافت نشد. لطفاً نام شهر را به انگلیسی وارد کنید.',
    fetchError: 'خطا در دریافت اطلاعات آب و هوا',
    unknownError: 'خطای ناشناخته رخ داده است',
    welcomeTitle: 'به سامانه آب و هوا خوش آمدید',
    welcomeDescription: 'برای مشاهده وضعیت آب و هوا، نام شهر مورد نظر خود را جستجو کنید یا از شهرهای پرطرفدار انتخاب کنید.',
    feelsLike: 'احساس دما',
    humidity: 'رطوبت',
    wind: 'باد',
    visibility: 'دید',
    pressure: 'فشار هوا',
    sunrise: 'طلوع آفتاب',
    sunset: 'غروب آفتاب',
    kmh: 'کیلومتر/ساعت',
    km: 'کیلومتر',
    north: 'شمال',
    northEast: 'شمال‌شرقی',
    east: 'شرق',
    southEast: 'جنوب‌شرقی',
    south: 'جنوب',
    southWest: 'جنوب‌غربی',
    west: 'غرب',
    northWest: 'شمال‌غربی',
    hourlyForecast: 'پیش‌بینی ساعتی',
    dailyForecast: 'پیش‌بینی روزانه',
    today: 'امروز',
    sunday: 'یکشنبه',
    monday: 'دوشنبه',
    tuesday: 'سه‌شنبه',
    wednesday: 'چهارشنبه',
    thursday: 'پنجشنبه',
    friday: 'جمعه',
    saturday: 'شنبه',
    clearSky: 'آسمان صاف',
    fewClouds: 'کمی ابری',
    scatteredClouds: 'ابرهای پراکنده',
    brokenClouds: 'ابری',
    overcastClouds: 'کاملاً ابری',
    showerRain: 'رگبار باران',
    rain: 'بارانی',
    lightRain: 'باران خفیف',
    moderateRain: 'باران متوسط',
    heavyRain: 'باران شدید',
    thunderstorm: 'رعد و برق',
    snow: 'برفی',
    lightSnow: 'برف خفیف',
    mist: 'مه آلود',
    fog: 'مه غلیظ',
    haze: 'غبار آلود',
    dust: 'گرد و غبار',
    smoke: 'دود آلود',
    drizzle: 'نم نم باران',
    lightDrizzle: 'نم نم باران خفیف',
    dataFrom: 'داده‌ها از',
  },
};

export const weatherDescriptionKeys: Record<string, keyof Translations> = {
  'clear sky': 'clearSky',
  'few clouds': 'fewClouds',
  'scattered clouds': 'scatteredClouds',
  'broken clouds': 'brokenClouds',
  'overcast clouds': 'overcastClouds',
  'shower rain': 'showerRain',
  'rain': 'rain',
  'light rain': 'lightRain',
  'moderate rain': 'moderateRain',
  'heavy intensity rain': 'heavyRain',
  'thunderstorm': 'thunderstorm',
  'snow': 'snow',
  'light snow': 'lightSnow',
  'mist': 'mist',
  'fog': 'fog',
  'haze': 'haze',
  'dust': 'dust',
  'smoke': 'smoke',
  'drizzle': 'drizzle',
  'light intensity drizzle': 'lightDrizzle',
};

export const dayNameKeys: Record<string, keyof Translations> = {
  'Sunday': 'sunday',
  'Monday': 'monday',
  'Tuesday': 'tuesday',
  'Wednesday': 'wednesday',
  'Thursday': 'thursday',
  'Friday': 'friday',
  'Saturday': 'saturday',
};
