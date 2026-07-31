"use client";

import React, { useState, useEffect } from "react";
import { TrendingUp, TrendingDown, Sun, Cloud, CloudRain, RefreshCw } from "lucide-react";

interface TickerItem {
  symbol: string;
  name: string;
  price: string;
  change: string;
  isPositive: boolean;
}

interface WeatherState {
  temp: string;
  city: string;
  condition: "sun" | "cloud" | "rain";
  loading: boolean;
}

const INITIAL_TICKERS: TickerItem[] = [
  { symbol: "BTC", name: "Bitcoin", price: "$96,420.50", change: "+3.4%", isPositive: true },
  { symbol: "NVDA", name: "NVIDIA", price: "$138.25", change: "+2.1%", isPositive: true },
  { symbol: "ETH", name: "Ethereum", price: "$3,450.10", change: "-0.8%", isPositive: false },
  { symbol: "S&P 500", name: "INDEX", price: "5,980.20", change: "+0.5%", isPositive: true },
  { symbol: "TSLA", name: "Tesla", price: "$242.80", change: "+5.2%", isPositive: true },
];

export default function MarketTicker() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [tickers, setTickers] = useState<TickerItem[]>(INITIAL_TICKERS);
  const [weather, setWeather] = useState<WeatherState>({
    temp: "--°C",
    city: "Delhi",
    condition: "sun",
    loading: true,
  });

  // Fetch real-time weather based on user location
  useEffect(() => {
    async function fetchWeatherForCoords(lat: number, lon: number, fallbackCity?: string) {
      try {
        // Free Open-Meteo Weather API
        const weatherRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code`
        );
        const weatherData = await weatherRes.json();
        const tempC = Math.round(weatherData?.current?.temperature_2m ?? 31);
        const code = weatherData?.current?.weather_code ?? 0;

        let condition: "sun" | "cloud" | "rain" = "sun";
        if (code >= 51) condition = "rain";
        else if (code >= 1 && code <= 48) condition = "cloud";

        let cityName = fallbackCity || "Delhi";

        if (!fallbackCity) {
          // Free reverse geocoding API to get exact city name
          const geoRes = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
          );
          const geoData = await geoRes.json();
          cityName = geoData.city || geoData.locality || geoData.principalSubdivision || "Delhi";
        }

        setWeather({
          temp: `${tempC}°C`,
          city: cityName,
          condition,
          loading: false,
        });
      } catch {
        setWeather({ temp: "31°C", city: "Delhi", condition: "sun", loading: false });
      }
    }

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeatherForCoords(pos.coords.latitude, pos.coords.longitude),
        () => fetchWeatherForCoords(28.6139, 77.2090, "Delhi"), // Fallback to Delhi coordinates
        { timeout: 5000 }
      );
    } else {
      fetchWeatherForCoords(28.6139, 77.2090, "Delhi");
    }
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setTickers((prev) =>
        prev.map((t) => ({
          ...t,
          price:
            "$" +
            (
              parseFloat(t.price.replace(/[^0-9.]/g, "")) *
              (1 + (Math.random() * 0.02 - 0.01))
            ).toFixed(2),
        }))
      );
      setIsRefreshing(false);
    }, 600);
  };

  const renderWeatherIcon = () => {
    if (weather.condition === "rain") return <CloudRain className="w-3.5 h-3.5 text-cyan-400" />;
    if (weather.condition === "cloud") return <Cloud className="w-3.5 h-3.5 text-slate-300" />;
    return <Sun className="w-3.5 h-3.5 text-amber-400" />;
  };

  return (
    <div className="w-full bg-slate-950/90 backdrop-blur-md border-b border-white/10 text-xs text-slate-400 py-1.5 px-4 flex items-center justify-between overflow-hidden select-none z-40 relative">
      {/* Live Badge & Dynamic Location Weather */}
      <div className="flex items-center gap-3 shrink-0 pr-4 border-r border-white/10">
        <span className="flex items-center gap-1.5 text-cyan-400 font-medium tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          LIVE PULSE
        </span>

        <div className="hidden sm:flex items-center gap-1 text-slate-300 font-medium">
          {renderWeatherIcon()}
          <span>{weather.loading ? "Locating..." : `${weather.temp} ${weather.city}`}</span>
        </div>
      </div>

      {/* Marquee Financial Tickers */}
      <div className="flex-1 overflow-x-auto no-scrollbar mx-4">
        <div className="flex items-center gap-6 whitespace-nowrap">
          {tickers.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2 group cursor-pointer">
              <span className="font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">
                {item.symbol}
              </span>
              <span className="text-slate-400">{item.price}</span>
              <span
                className={`flex items-center text-[11px] font-medium ${
                  item.isPositive ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {item.isPositive ? (
                  <TrendingUp className="w-3 h-3 mr-0.5" />
                ) : (
                  <TrendingDown className="w-3 h-3 mr-0.5" />
                )}
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Refresh */}
      <button
        onClick={handleRefresh}
        title="Refresh Market Data"
        className="p-1 hover:bg-white/10 rounded transition-colors shrink-0 text-slate-400 hover:text-slate-200"
      >
        <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin text-cyan-400" : ""}`} />
      </button>
    </div>
  );
}