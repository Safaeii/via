# ✈️ Via — Travel Discovery Platform

**Via** is a Persian travel discovery web application built with Next.js, React, TypeScript, and Tailwind CSS.

The platform helps users explore travel destinations, discover places, view weather information, explore maps, and prepare trip details through a modern and responsive interface.

> This project is currently under development. Some sections, including hotel information, travel experiences, ratings, and reviews, still use sample data.

---

## 📸 Screenshots

### Homepage

![Via Homepage](public/screenshots/home.png)

### Destinations

![Via Destinations](public/screenshots/DestinationsSection.png)

### Login Page

![Via Login](public/screenshots/login.png)

---

## ✨ Features

- Responsive and modern user interface
- Persian language and RTL layout
- Destination search using OpenTripMap API
- Random destination suggestions
- Destination detail pages
- Destination images from Wikimedia Commons
- Current weather information and five-day forecast
- Interactive maps using Leaflet and OpenStreetMap
- Sample traveler reviews for destination pages
- Travel search form with input validation
- Checkout page with trip summary
- Responsive desktop and mobile navigation
- Animated backgrounds using Vanta.js and Three.js
- Reusable components and feature-based project structure

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | UI development |
| TypeScript | Static typing |
| Tailwind CSS | Styling and responsive design |
| OpenTripMap API | Destination data |
| Wikimedia Commons API | Destination images |
| Open-Meteo API | Weather information |
| Leaflet | Interactive maps |
| OpenStreetMap | Map tiles |
| Vanta.js | Animated backgrounds |
| Three.js | 3D rendering |
| Lucide React | Icons |
| Git & GitHub | Version control |

---

## 🌍 External APIs

### OpenTripMap
Used to search for cities and retrieve destination information.

Website: https://opentripmap.io/

### Wikimedia Commons
Used to retrieve images related to travel destinations.

Website: https://commons.wikimedia.org/

### Open-Meteo
Used to retrieve current weather conditions and weather forecasts.

Website: https://open-meteo.com/

### OpenStreetMap
Used as the map data and tile provider.

Website: https://www.openstreetmap.org/

---

## 📂 Project Structure

```text
projectVia/
│
├── app/
│   ├── api/
│   │   └── places/
│   ├── destinations/
│   │   └── [id]/
│   ├── checkout/
│   ├── login/
│   ├── signup/
│   ├── about/
│   ├── page.tsx
│   ├── layout.tsx
│   └── globals.css
│
├── features/
│   ├── destinations/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   └── data/
│   │
│   ├── places/
│   │   ├── components/
│   │   └── services/
│   │
│   ├── hotels/
│   ├── experiences/
│   ├── search/
│   └── home/
│
├── components/
│   ├── shared/
│   │   └── layout/
│   └── ui/
│
├── shared/
│   └── utils/
│
├── public/
│   ├── images/
│   └── screenshots/
│
├── .env.example
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Safaeii/via.git
```

### 2. Navigate to the project directory

```bash
cd via
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a local environment file:

```bash
cp .env.example .env.local
```

Add your OpenTripMap API key:

```env
OPENTRIPMAP_API_KEY=your_api_key
```

**Important:** Keep API keys on the server side. Never commit `.env.local` or expose private API keys in client-side code.

### 5. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 6. Run TypeScript checks

```bash
npm run typecheck
```

---

## 📌 Development Status

| Feature | Status |
|---|---|
| Homepage | Implemented |
| Destinations page | Implemented |
| Destination search | Connected to OpenTripMap |
| Random destination suggestions | Implemented |
| Destination images | Connected to Wikimedia Commons |
| Destination details | Implemented |
| Weather information | Connected to Open-Meteo |
| Interactive destination maps | Implemented |
| Hotels section | Initial implementation |
| Travel experiences section | Initial implementation |
| Traveler reviews | Static sample data |
| Login and signup | UI only |
| Travel search form | Initial implementation |
| Checkout page | Trip summary |
| Payment integration | Not implemented |
| Real authentication | Not implemented |
| User data persistence | Not implemented |

---

## 🗺️ Future Improvements

- Improve destination search and API error handling
- Connect hotel listings to a real data provider
- Implement real user authentication
- Add user-generated reviews and ratings
- Complete the booking workflow
- Integrate a payment gateway
- Add unit and end-to-end tests
- Improve SEO and application performance

---

## 👩‍💻 Developer

**Elahe Safaeii**

Frontend Developer

- GitHub: [@Safaeii](https://github.com/Safaeii)

---

## 📄 License

This project is currently under development for learning, experimentation, and building a travel discovery platform.