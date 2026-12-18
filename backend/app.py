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
    "chennai": {"city": "Chennai", "country": "IN", "temp": 31.2, "feels_like": 34.1, "humidity": 68, "wind_kmh": 14.0, "description": "Partly Cloudy"},
    "coimbatore": {"city": "Coimbatore", "country": "IN", "temp": 27.4, "feels_like": 28.0, "humidity": 58, "wind_kmh": 11.2, "description": "Clear Sky"},
    "bengaluru": {"city": "Bengaluru", "country": "IN", "temp": 24.0, "feels_like": 24.2, "humidity": 62, "wind_kmh": 16.5, "description": "Light Rain"},
    "mumbai": {"city": "Mumbai", "country": "IN", "temp": 30.1, "feels_like": 33.4, "humidity": 78, "wind_kmh": 19.0, "description": "Humid Breeze"},
    "london": {"city": "London", "country": "GB", "temp": 11.3, "feels_like": 9.4, "humidity": 74, "wind_kmh": 21.0, "description": "Overcast Clouds"},
}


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

    # Proxy request to OpenWeatherMap when API key is configured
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

            wind_speed = payload.get("wind", {}).get("speed", 0)
            wind_kmh = round(wind_speed * 3.6, 1) if units == "metric" else round(wind_speed * 1.609, 1)
            return jsonify({
                "city": payload.get("name", city),
                "country": payload.get("sys", {}).get("country", ""),
                "temp": round(payload["main"]["temp"], 1),
                "feels_like": round(payload["main"]["feels_like"], 1),
                "humidity": payload["main"]["humidity"],
                "wind_kmh": wind_kmh,
                "description": payload["weather"][0]["description"].title(),
                "units": units,
                "source": "openweathermap-live",
            })
        except requests.RequestException as exc:
            return jsonify({"error": f"Upstream weather API error: {exc}"}), 502

    # Clean sample fallback when no API key is set locally
    key = city.lower()
    sample = SAMPLE_CITIES.get(key)
    if not sample:
        return jsonify({"error": f"City '{city}' not found in offline sample mode. Set OPENWEATHER_API_KEY for global lookup."}), 404

    temp = sample["temp"] if units == "metric" else round((sample["temp"] * 9 / 5) + 32, 1)
    feels = sample["feels_like"] if units == "metric" else round((sample["feels_like"] * 9 / 5) + 32, 1)
    return jsonify({**sample, "temp": temp, "feels_like": feels, "units": units, "source": "sample-fallback"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", "5002")), debug=True)
