# Brighton AI Studio

Brighton AI Studio is a mobile-first Android starter app based on the project brief. It includes a dark dashboard, eight feature screens, a working timer, a local profile, a small Python demo API, and a GitHub Actions workflow that builds a debug APK.

## Features in this starter

- AI Chat, AI Writer, AI Image, AI Video, AI Study, and AI Translator screens are included in demo mode. They show the app flow and explain where a real AI service must be connected.
- AI Timer runs locally on the device.
- My Profile saves a display name on the device.
- The Android app loads its bundled interface using AndroidX WebKit's WebViewAssetLoader.
- The Python API is a small demo endpoint. It does not call an AI company or require a key.
- GitHub Actions builds the Android debug APK and saves it as a downloadable workflow artifact.

## Important: demo mode

The interface and project build are ready for the next development step. Real chat, writing, image, video, study, and translation results are not connected yet. Those features need an AI provider account, a backend deployment, and a secret API key. Never put an AI API key in the Android app or in a public GitHub file.

## Project structure

- app: Android app and its web interface.
- backend: Python demo API and setup notes.
- .github/workflows/android.yml: automatic Android APK build.

## Build an APK with GitHub

1. Upload the contents of this project folder into the root of your GitHub repository.
2. Open the repository's Actions tab.
3. Open the workflow named Build Brighton AI Studio.
4. Wait until the run finishes with a green check.
5. Open that run and download the artifact named Brighton-AI-Studio-debug-apk.
6. Extract the downloaded artifact ZIP. Install app-debug.apk on an Android phone to try the demo.

GitHub Actions uses a hosted Java and Gradle setup. You do not need Android Studio just to get the demo APK.

## Run the Python demo API

Use Python 3.10 or newer. Open a terminal in the backend folder, then run:

1. Create a virtual environment with: python -m venv .venv
2. Activate it on Windows with: .venv\\Scripts\\Activate.ps1
3. Install requirements with: pip install -r requirements.txt
4. Start the local API with: uvicorn main:app --reload
5. Open http://127.0.0.1:8000/docs to view the demo endpoint.

The API currently returns a demo-mode message. It does not expose the phone app to the internet.

## Adding real AI services later

Choose the AI provider first. Then deploy the Python API to a trusted HTTPS host, store the provider key in that host's secret environment settings, and update the app to call only your backend. Image and video generation often need separate provider services. Provider choice, account setup, usage limits, and costs must be decided before enabling live generation.

## Android build versions

This starter uses Android Gradle Plugin 9.5.0, Gradle 9.6.0, Java 17, Android compile SDK 36, and AndroidX WebKit 1.18.0. The Android plugin's official compatibility table lists Gradle 9.6.0 and JDK 17 for AGP 9.5. AndroidX WebKit's official release page lists 1.18.0 as stable.
