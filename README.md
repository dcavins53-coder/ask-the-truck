
# Ask the Truck

A simple web app where visitors can ask questions about the food truck and get AI-powered answers without exposing an API key in the browser.

## How It Works
1. When a user types a question and clicks **Ask**, the webpage sends a `POST` request to my `proxy-key` server hosted on Render (`/chat`).
2. The Render proxy securely attaches my private Gemini API key on the backend and forwards the prompt to Gemini.
3. Gemini generates a response, and the proxy returns only the reply text back to my webpage to display on screen.

## Where the API Key Lives
My Gemini API key is stored safely as an environment variable (`GEMINI_API_KEY`) inside my Render service settings. It is never saved in this GitHub repository, hard-coded into my HTML or JavaScript files, or visible in the browser's Network tab. I verified this by running a project-wide search for `AIza`, which returned zero results.

## Links
- **Live Site:** https://dcavins53-coder.github.io/ask-the-truck/
- **Proxy Server:** https://YOUR-PROXY-NAME.onrender.com