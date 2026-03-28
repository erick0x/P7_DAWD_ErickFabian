from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json
import os

app = Flask(__name__)
CORS(app)

OUTPUT_FILE = os.path.join(os.path.dirname(__file__), 'organizaciones.txt')

@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': 'API de organizaciones lista'})

@app.route('/guardar', methods=['POST'])
def guardar():
    data = request.get_json()
    if not data:
        return jsonify({'error': 'No se recibieron datos'}), 400

    required_fields = ['nombre', 'siglas', 'pais', 'capital', 'bandera', 'moneda']
    missing = [field for field in required_fields if not data.get(field)]
    if missing:
        return jsonify({'error': 'Faltan campos obligatorios', 'missing': missing}), 400

    registro = {
        'timestamp': datetime.utcnow().isoformat() + 'Z',
        'organizacion': data
    }

    with open(OUTPUT_FILE, 'a', encoding='utf-8') as f:
        f.write(json.dumps(registro, ensure_ascii=False))
        f.write('\n')

    return jsonify({'ok': True, 'message': 'Guardado en organizacions.txt'}), 201

if __name__ == '__main__':
    app.run(host='127.0.0.1', port=5000, debug=True)
