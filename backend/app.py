from flask import Flask, jsonify, request
import requests
import os
from dotenv import load_dotenv

# Load environment variables (for API keys)
load_dotenv()

app = Flask(__name__)

# Get your OpenWeather API key from the .env file
OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")

# ---------- ROUTE 1: Random Quote ----------
@app.route('/quote', methods=['GET'])
def get_quote():
    try:
        response = requests.get("https://zenquotes.io/api/random")
        data = response.json()[0]
        quote = {
            "quote": data['q'],
            "author": data['a']
        }
        return jsonify(quote)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------- ROUTE 2: Weather Info ----------
@app.route('/weather', methods=['GET'])
def get_weather():
    city = request.args.get('city')
    if not city:
        return jsonify({"error": "City parameter is required"}), 400

    try:
        url = f"http://api.openweathermap.org/data/2.5/weather?q={city}&appid={OPENWEATHER_API_KEY}&units=metric"
        response = requests.get(url)
        data = response.json()

        if data.get("cod") != 200:
            return jsonify({"error": data.get("message", "City not found")}), 404

        weather = {
            "city": data['name'],
            "temp": f"{data['main']['temp']}°C",
            "desc": data['weather'][0]['description']
        }
        return jsonify(weather)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------- MAIN ----------
if __name__ == '__main__':
    app.run(debug=True)
