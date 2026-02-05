# YouTube Custom Stream API & Match Card Generator

A powerful and elegant Node.js backend solution for handling YouTube live streams with customized player branding and beautiful, interactive match cards.

## 🚀 Features

- **Custom YouTube Player**: A wrapper that hides YouTube branding, logos, and related videos for a "premium" white-label feel.
- **Live Status Detection**: API to check if a YouTube stream key (video ID) is currently live.
- **Dynamic Match Cards**: Highly aesthetic, glassmorphic match cards generated on the fly.
- **No-Touch Interaction**: Built-in overlays to minimize distractions and keep users focused on your content.

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Templating**: EJS (Embedded JavaScript)
- **Styling**: Vanilla CSS3 (Glassmorphism, CSS Animations, Responsive Design)
- **Dependencies**: Axios (for status fetching), CORS, dotenv

## 📋 API Documentation

### 1. YouTube Video Info & IFrame

Returns the live status and a pre-configured iframe for the custom player.

- **Endpoint**: `GET /api/video/:streamKey`
- **Parameters**:
  - `streamKey`: The 11-character YouTube Video ID.
- **Example Response**:
  ```json
  {
    "videoId": "dQw4w9WgXcQ",
    "isLive": false,
    "status": "Offline",
    "iframe": "<iframe ... src=\"http://localhost:3000/api/video/player/dQw4w9WgXcQ\" ...></iframe>"
  }
  ```

### 2. Custom Player View

The actual customized player that hides YouTube branding.

- **Endpoint**: `GET /api/video/player/:streamKey`
- **Parameters**:
  - `streamKey`: YouTube Video ID.

### 3. Match Card Generator

Generates a beautiful UI card for matches.

- **Endpoint**: `GET /api/match/card`
- **Query Parameters**:
  - `title`: The name of the match (e.g., "Manchester United vs Liverpool").
  - `image`: URL to a high-quality thumbnail image.
  - `streamKey`: The 11-character YouTube Video ID.
- **Example**: `http://localhost:3000/api/match/card?title=Final&image=...&streamKey=...`

## ⚙️ Installation & Setup

1.  **Clone the Repository**:

    ```bash
    git clone <repository-url>
    cd Mypay-Backend-Api
    ```

2.  **Install Dependencies**:

    ```bash
    npm install
    ```

3.  **Environment Setup**: Create a `.env` file in the root directory:

    ```env
    PORT=3000
    ```

4.  **Run the Server**:
    - **Development**: `npm run dev`
    - **Production**: `npm start`

## 🎨 Design Philosophy

The Match Card uses **Glassmorphism** with backdrop filters, vibrant gradients, and smooth hover animations to provide a modern, premium experience that wows the end-user. The YouTube player is wrapped in an overlay layer to prevent unwanted external navigation while maintaining smooth playback.

---

"# liveMatches" 
"# liveMatches" 
