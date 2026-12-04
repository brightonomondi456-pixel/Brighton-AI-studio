# Brighton AI Studio demo API

This Python API is a starting point for later AI integration. It currently has a health endpoint and one demo endpoint. It does not make paid API calls and it does not need a provider key.

Run it locally with Python 3.10 or newer:

1. Open a terminal in this folder.
2. Create a virtual environment: python -m venv .venv
3. On Windows, activate it: .venv\\Scripts\\Activate.ps1
4. Install packages: pip install -r requirements.txt
5. Start the server: uvicorn main:app --reload
6. View the API page at http://127.0.0.1:8000/docs.

Before connecting a real AI provider, deploy this API behind HTTPS, store the provider key as a secret environment variable on the server host, add authentication and usage limits, and update the Android app to call your backend. Do not add provider keys to this repository or the Android app.
