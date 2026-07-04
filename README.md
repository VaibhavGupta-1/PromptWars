# CultureCompass

An AI-powered destination discovery and cultural experience platform, built for the PromptWars 'Destination Discovery & Cultural Experiences' challenge.

## How This Meets the Challenge Brief

This platform satisfies each requirement of the challenge brief through specialized, tailor-made UI panels and bespoke prompt tuning:

- **Recommend attractions** &rarr; Rendered in the **Must-See Attractions** card grid, highlighting historical contexts and local insider tips for timing or entry.
- **Uncover hidden gems** &rarr; Rendered in a dedicated, visually distinct **Hidden Gems** section featuring sand-and-olive cards detailing off-the-beaten-path locations and "How to find" guidance.
- **Generate immersive storytelling** &rarr; Rendered in the **Immersive Story** section, featuring an AI-written, 150-200 word narrative vignette styled like a travel quarterly with vintage drop-caps.
- **Promote heritage** &rarr; Rendered in the **Cultural Etiquette** section, highlighting local customs, polite practices, and the underlying historical reasoning behind them.
- **Suggest local events** &rarr; Rendered in the timeline-style **Cultural Rhythm (Local Events)** section detailing festivals, seasons, and their cultural significance.
- **Connect with authentic cultural experiences** &rarr; Rendered in the **Beyond the Lens (Authentic Experiences)** panel showing travelers how to respect and actively participate in local culture rather than just observing.

## Tech Stack

CultureCompass is built on a fast, responsive, client-side only architecture:
- **Core Structure**: Single-file vanilla HTML5 / JS.
- **Styling**: Inline CSS using native custom variables (supporting light/dark modes and custom print layouts).
- **Icons**: Lucide Icons loaded via CDN.
- **AI Content Generation**: Client-side fetch connecting directly to the **Groq API** using the `llama-3.3-70b-versatile` model.
- **Format Control**: Enforces structured JSON responses using Groq's native `response_format: { type: "json_object" }` parameter.

## Security

Your credentials remain completely private:
- The Groq API Key is entered client-side by the user and is stored **only in-memory** during the session.
- The key is **never saved to browser cache, localStorage, cookies, or remote databases**.
- All requests are executed directly from your browser to the Groq API endpoint (`https://api.groq.com`).
- Errors and console logs are sanitized to prevent raw API keys from printing or leaking.

## How to Run

### Option 1: Live Deployment (GitHub Pages)
Simply navigate to your deployed GitHub Pages URL to access the live app instantly.

### Option 2: Run Locally
1. Clone this repository to your machine.
2. Open the [index.html](file:///Users/vaibhavgupta/Developer/PromptWars/index.html) file directly in any modern web browser.

---

### Getting Started:
1. Obtain a free API key at [console.groq.com](https://console.groq.com) (no credit card required).
2. Click the **key icon** at the top right of the CultureCompass navigation bar.
3. Paste your Groq API Key and click **Save for Session**.
4. Type in your destination, select interests, choose trip length, and click **Unfurl Guide** to generate your bespoke itinerary.
5. Alternatively, click **View Sample Journey** to test the platform instantly with pre-written data.
