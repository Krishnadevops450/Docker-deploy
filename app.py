import os
import psutil
from flask import Flask, render_template, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/api/metrics')
def get_metrics():
    # Collect real container/system metrics
    cpu_usage = psutil.cpu_percent(interval=0.5)
    memory_info = psutil.virtual_memory()
    disk_info = psutil.disk_usage('/')

    return jsonify({
        "status": "Healthy",
        "cpu": f"{cpu_usage}%",
        "memory": f"{memory_info.percent}%",
        "disk": f"{disk_info.percent}%",
        "env": os.getenv("FLASK_ENV", "production")
    })

if __name__ == '__main__':
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port)
