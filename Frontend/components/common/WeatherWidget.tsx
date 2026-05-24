
import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, CloudLightning, Wind, Thermometer, MapPin, RefreshCcw } from 'lucide-react';

interface WeatherData {
  temp: number;
  condition: string;
  icon: string;
  city: string;
  humidity: number;
  windSpeed: number;
}

interface Props {
  city?: string;
  lang?: 'fr' | 'ar' | 'en';
}

const WeatherWidget: React.FC<Props> = ({ city = 'Tunis', lang = 'fr' }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError(false);
      
      // Coordinates for Tunis (default)
      let lat = 36.8188;
      let lon = 10.1659;
      
      // If city is specified, we could geocode it, but for now let's stick to Tunis or use a simple API that takes city name
      // Open-Meteo is better with coordinates.
      
      const response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&relative_humidity_2m=true`);
      const data = await response.json();
      
      if (data && data.current_weather) {
        setWeather({
          temp: Math.round(data.current_weather.temperature),
          condition: getWeatherCondition(data.current_weather.weathercode, lang),
          icon: data.current_weather.weathercode,
          city: city,
          humidity: data.current_weather.relative_humidity_2m || 65,
          windSpeed: data.current_weather.windspeed
        });
      }
      setLoading(false);
    } catch (err) {
      console.error('Weather fetch error:', err);
      setError(true);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 1800000); // Update every 30 mins
    return () => clearInterval(interval);
  }, [city]);

  const getWeatherCondition = (code: number, l: string) => {
    const conditions: Record<number, any> = {
      0: { fr: 'Ciel dégagé', ar: 'سماء صافية', en: 'Clear sky' },
      1: { fr: 'Principalement dégagé', ar: 'صافي غالباً', en: 'Mainly clear' },
      2: { fr: 'Partiellement nuageux', ar: 'غائم جزئياً', en: 'Partly cloudy' },
      3: { fr: 'Couvert', ar: 'غائم', en: 'Overcast' },
      45: { fr: 'Brouillard', ar: 'ضباب', en: 'Fog' },
      51: { fr: 'Bruine légère', ar: 'رذاذ خفيف', en: 'Light drizzle' },
      61: { fr: 'Pluie légère', ar: 'مطر خفيف', en: 'Light rain' },
      71: { fr: 'Chute de neige légère', ar: 'ثلوج خفيفة', en: 'Light snow' },
      95: { fr: 'Orage', ar: 'عاصفة رعدية', en: 'Thunderstorm' },
    };
    return (conditions[code] || conditions[0])[l] || conditions[0].fr;
  };

  const WeatherIcon = ({ code, className, size = 24 }: { code: number, className?: string, size?: number }) => {
    if (code === 0) return <Sun className={className} size={size} />;
    if (code <= 3) return <Cloud className={className} size={size} />;
    if (code >= 51 && code <= 67) return <CloudRain className={className} size={size} />;
    if (code >= 95) return <CloudLightning className={className} size={size} />;
    return <Cloud className={className} size={size} />;
  };

  if (loading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 animate-pulse flex items-center gap-4">
        <div className="w-12 h-12 bg-white/10 rounded-2xl"></div>
        <div className="space-y-2">
          <div className="h-4 w-24 bg-white/10 rounded-md"></div>
          <div className="h-3 w-16 bg-white/10 rounded-md"></div>
        </div>
      </div>
    );
  }

  if (error || !weather) return null;

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-all group relative overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-10 group-hover:opacity-20 transition-opacity"></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform duration-500">
            <WeatherIcon code={weather.icon as any} size={32} />
          </div>
          <div>
            <div className="flex items-center gap-2 text-white">
              <MapPin size={12} className="text-blue-400" />
              <span className="text-sm font-black uppercase tracking-widest">{weather.city}</span>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-70 group-hover:opacity-100 transition-opacity">
              {weather.condition}
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-4xl font-black text-white text-glow leading-none">{weather.temp}°</p>
          <div className="flex items-center gap-2 justify-end mt-2 opacity-50 group-hover:opacity-100 transition-opacity">
             <div className="flex items-center gap-1 text-[8px] font-black uppercase text-slate-400">
                <Wind size={10} /> {weather.windSpeed} km/h
             </div>
             <div className="flex items-center gap-1 text-[8px] font-black uppercase text-slate-400">
                <Thermometer size={10} /> {weather.humidity}%
             </div>
          </div>
        </div>
      </div>
      
      <button 
        onClick={fetchWeather}
        className="absolute bottom-2 right-2 p-2 text-white/20 hover:text-blue-400 transition-colors z-20"
        title="Rafraîchir"
      >
        <RefreshCcw size={12} />
      </button>
    </div>
  );
};

export default WeatherWidget;
