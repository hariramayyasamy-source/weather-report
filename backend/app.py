import os
import requests
from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY", "").strip()
OPENWEATHER_URL = "https://api.openweathermap.org/data/2.5/weather"

SAMPLE_CITIES = {
    "chennai": {
        "city": "Chennai", "country": "IN", "temp": 31.2, "feels_like": 34.1,
        "humidity": 68, "wind_kmh": 14.0, "uv_index": 7, "aqi": "Moderate (64)",
        "visibility_km": 9.5, "pressure_hpa": 1011, "sunrise": "06:18 AM", "sunset": "05:52 PM",
        "description": "Partly Cloudy", "theme": "cloudy", "image": "./images/weather-cloudy.jpg",
        "hourly": [
            {"time": "12 PM", "temp": 31, "cond": "⛅"},
            {"time": "3 PM", "temp": 32, "cond": "🌤️"},
            {"time": "6 PM", "temp": 29, "cond": "☁️"},
            {"time": "9 PM", "temp": 27, "cond": "🌙"},
            {"time": "12 AM", "temp": 26, "cond": "🌙"}
        ],
        "forecast": [
            {"day": "Sat", "high": 32, "low": 25, "cond": "Partly Cloudy"},
            {"day": "Sun", "high": 33, "low": 26, "cond": "Warm Sun"},
            {"day": "Mon", "high": 31, "low": 25, "cond": "Coastal Breeze"},
            {"day": "Tue", "high": 30, "low": 24, "cond": "Light Showers"},
            {"day": "Wed", "high": 32, "low": 25, "cond": "Clear Sky"}
        ]
    },
    "coimbatore": {
        "city": "Coimbatore", "country": "IN", "temp": 27.4, "feels_like": 28.0,
        "humidity": 58, "wind_kmh": 11.2, "uv_index": 6, "aqi": "Good (38)",
        "visibility_km": 10.0, "pressure_hpa": 1014, "sunrise": "06:31 AM", "sunset": "06:04 PM",
        "description": "Clear Golden Sky", "theme": "sunny", "image": "./images/weather-sunny.jpg",
        "hourly": [
            {"time": "12 PM", "temp": 27, "cond": "☀️"},
            {"time": "3 PM", "temp": 29, "cond": "☀️"},
            {"time": "6 PM", "temp": 25, "cond": "🌤️"},
            {"time": "9 PM", "temp": 22, "cond": "🌙"},
            {"time": "12 AM", "temp": 21, "cond": "🌙"}
        ],
        "forecast": [
            {"day": "Sat", "high": 29, "low": 20, "cond": "Sunny"},
            {"day": "Sun", "high": 28, "low": 19, "cond": "Clear Breeze"},
            {"day": "Mon", "high": 29, "low": 20, "cond": "Golden Sun"},
            {"day": "Tue", "high": 27, "low": 19, "cond": "Partly Cloudy"},
            {"day": "Wed", "high": 28, "low": 20, "cond": "Clear Sky"}
        ]
    },
    "bengaluru": {
        "city": "Bengaluru", "country": "IN", "temp": 24.0, "feels_like": 24.2,
        "humidity": 76, "wind_kmh": 16.5, "uv_index": 4, "aqi": "Good (42)",
        "visibility_km": 7.2, "pressure_hpa": 1015, "sunrise": "06:35 AM", "sunset": "05:59 PM",
        "description": "Light Rain Showers", "theme": "rain", "image": "./images/weather-rain.jpg",
        "hourly": [
            {"time": "12 PM", "temp": 24, "cond": "🌦️"},
            {"time": "3 PM", "temp": 23, "cond": "🌧️"},
            {"time": "6 PM", "temp": 21, "cond": "🌧️"},
            {"time": "9 PM", "temp": 20, "cond": "☁️"},
            {"time": "12 AM", "temp": 19, "cond": "🌙"}
        ],
        "forecast": [
            {"day": "Sat", "high": 24, "low": 18, "cond": "Light Rain"},
            {"day": "Sun", "high": 25, "low": 18, "cond": "Cloudy"},
            {"day": "Mon", "high": 26, "low": 19, "cond": "Pleasant Sun"},
            {"day": "Tue", "high": 24, "low": 18, "cond": "Evening Rain"},
            {"day": "Wed", "high": 25, "low": 18, "cond": "Partly Cloudy"}
        ]
    },
    "mumbai": {
        "city": "Mumbai", "country": "IN", "temp": 30.1, "feels_like": 33.4,
        "humidity": 72, "wind_kmh": 19.0, "uv_index": 8, "aqi": "Moderate (78)",
        "visibility_km": 8.5, "pressure_hpa": 1012, "sunrise": "07:03 AM", "sunset": "06:06 PM",
        "description": "Sunny Sea Breeze", "theme": "sunny", "image": "./images/weather-sunny.jpg",
        "hourly": [
            {"time": "12 PM", "temp": 30, "cond": "☀️"},
            {"time": "3 PM", "temp": 31, "cond": "☀️"},
            {"time": "6 PM", "temp": 28, "cond": "🌤️"},
            {"time": "9 PM", "temp": 26, "cond": "🌙"},
            {"time": "12 AM", "temp": 25, "cond": "🌙"}
        ],
        "forecast": [
            {"day": "Sat", "high": 31, "low": 24, "cond": "Sunny"},
            {"day": "Sun", "high": 31, "low": 24, "cond": "Coastal Breeze"},
            {"day": "Mon", "high": 30, "low": 23, "cond": "Clear Sky"},
            {"day": "Tue", "high": 30, "low": 23, "cond": "Partly Cloudy"},
            {"day": "Wed", "high": 31, "low": 24, "cond": "Sunny"}
        ]
    },
    "london": {
        "city": "London", "country": "GB", "temp": 11.3, "feels_like": 9.4,
        "humidity": 82, "wind_kmh": 21.0, "uv_index": 2, "aqi": "Good (28)",
        "visibility_km": 6.4, "pressure_hpa": 1004, "sunrise": "08:02 AM", "sunset": "03:54 PM",
        "description": "Misty Rain & Clouds", "theme": "rain", "image": "./images/weather-rain.jpg",
        "hourly": [
            {"time": "12 PM", "temp": 11, "cond": "🌧️"},
            {"time": "3 PM", "temp": 10, "cond": "🌧️"},
            {"time": "6 PM", "temp": 9, "cond": "☁️"},
            {"time": "9 PM", "temp": 8, "cond": "☁️"},
            {"time": "12 AM", "temp": 7, "cond": "🌙"}
        ],
        "forecast": [
            {"day": "Sat", "high": 11, "low": 6, "cond": "Light Rain"},
            {"day": "Sun", "high": 10, "low": 5, "cond": "Overcast"},
            {"day": "Mon", "high": 12, "low": 6, "cond": "Partly Cloudy"},
            {"day": "Tue", "high": 11, "low": 7, "cond": "Showers"},
            {"day": "Wed", "high": 13, "low": 7, "cond": "Clear Spells"}
        ]
    },
}


def convert_temp(val, units):
    return round(val, 1) if units == "metric" else round((val * 9 / 5) + 32, 1)


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "proxy_configured": bool(OPENWEATHER_API_KEY)})


@app.get("/api/weather")
def get_weather():
    city = request.args.get("city", "Chennai").strip()
    units = request.args.get("units", "metric").strip()
    if units not in {"metric", "imperial"}:
        units = "metric"

    if not city:
        return jsonify({"error": "Query parameter 'city' is required."}), 400

    if OPENWEATHER_API_KEY and OPENWEATHER_API_KEY != "your_openweathermap_api_key_here":
        try:
            resp = requests.get(
                OPENWEATHER_URL,
                params={"q": city, "units": units, "appid": OPENWEATHER_API_KEY},
                timeout=8,
            )
            payload = resp.json()
            if resp.status_code != 200:
                return jsonify({"error": payload.get("message", "City not found")}), resp.status_code

            desc = payload["weather"][0]["description"].title()
            lower_desc = desc.lower()
            theme = "rain" if "rain" in lower_desc or "storm" in lower_desc else ("sunny" if "clear" in lower_desc or "sun" in lower_desc else "cloudy")
            wind_speed = payload.get("wind", {}).get("speed", 0)
            wind_kmh = round(wind_speed * 3.6, 1) if units == "metric" else round(wind_speed * 1.609, 1)
            return jsonify({
                "city": payload.get("name", city),
                "country": payload.get("sys", {}).get("country", ""),
                "temp": round(payload["main"]["temp"], 1),
                "feels_like": round(payload["main"]["feels_like"], 1),
                "humidity": payload["main"]["humidity"],
                "wind_kmh": wind_kmh,
                "uv_index": 5,
                "aqi": "Live Telemetry",
                "visibility_km": round(payload.get("visibility", 10000) / 1000, 1),
                "pressure_hpa": payload["main"].get("pressure", 1012),
                "sunrise": "06:25 AM",
                "sunset": "06:00 PM",
                "description": desc,
                "theme": theme,
                "image": f"./images/weather-{theme}.jpg",
                "hourly": [],
                "forecast": [],
                "units": units,
                "source": "openweathermap-live",
            })
        except requests.RequestException as exc:
            return jsonify({"error": f"Upstream weather API error: {exc}"}), 502

    sample = SAMPLE_CITIES.get(city.lower())
    if not sample:
        return jsonify({"error": f"City '{city}' not found in offline sample mode. Try Chennai, Coimbatore, Bengaluru, Mumbai, or London."}), 404

    hourly = [{**h, "temp": round(convert_temp(h["temp"], units))} for h in sample["hourly"]]
    forecast = [{**f, "high": round(convert_temp(f["high"], units)), "low": round(convert_temp(f["low"], units))} for f in sample["forecast"]]
    return jsonify({
        **sample,
        "temp": convert_temp(sample["temp"], units),
        "feels_like": convert_temp(sample["feels_like"], units),
        "hourly": hourly,
        "forecast": forecast,
        "units": units,
        "source": "sample-fallback",
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5002")), debug=True)
