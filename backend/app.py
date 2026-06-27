import os
from datetime import datetime
from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)

# CRITICAL FOR TEACHING: CORS allows the Vercel frontend to request data from the Render backend.
# Without this, the browser will block the request for security reasons.
CORS(app)

# Our sample API endpoint
@app.route('/api/greeting', methods=['GET'])
def get_greeting():
    # We send back a JSON response
    return jsonify({
        "success": True,
        "message": "Hello from the Python (Flask) Render backend!",
        "timestamp": datetime.utcnow().isoformat() + "Z"
    })

# This block is for local testing only. 
# In production, Render uses Gunicorn to run the app instead of this block.
if __name__ == '__main__':
    # Render provides a dynamically assigned PORT in production
    port = int(os.environ.get('PORT', 10000))
    app.run(host='0.0.0.0', port=port, debug=True)