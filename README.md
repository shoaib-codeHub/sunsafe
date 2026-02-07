# ☀️ sunSafe — UV Index Checker

sunSafe is a full-stack web application that allows users to check real-time UV Index levels for any city worldwide.  
It provides UV intensity, peak UV, sunset time, and practical protection advice.

---

## 🌍 Features

- 🌞 Real-time UV Index lookup
- 📍 Search by city or location
- 📊 Displays:
  - Current UV level
  - Peak UV for the day
  - Sunset time
- 🛡️ Smart UV risk categorization:
  - Low
  - Moderate
  - High
- 💡 User-friendly protection tips
- 🎨 Clean and responsive UI

---

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- EJS (Embedded JavaScript Templates)

**Backend**
- Node.js
- Express.js
- Axios

**APIs Used**
- OpenUV API (UV data)
- OpenStreetMap Nominatim API (Geocoding)

---

## 📂 Project Structure

```
sunSafe/
│
├── public/
│   ├── style.css
│   └── images/
│
├── views/
│   ├── index.ejs
│   ├── about.ejs
│   └── partials/
│
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── app.js
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/YOUR-USERNAME/sunSafe-uv-app.git
cd sunSafe-uv-app
```

### 2️⃣ Install Dependencies

```
npm install
```

### 3️⃣ Create Environment File

Create a `.env` file in the root folder:

```
OPENUV_API_KEY=your_api_key_here
```

> You can get your API key from https://www.openuv.io/

### 4️⃣ Start the Server

```
node app.js
```

or if using nodemon:

```
npx nodemon app.js
```

Then open:

```
http://localhost:3000
```

---

## 🔐 Environment Variables

| Variable Name      | Description              |
|--------------------|--------------------------|
| OPENUV_API_KEY     | Your OpenUV API key      |

⚠️ Never commit your `.env` file.

---

## 📸 How It Works

1. User enters a city name.
2. The app converts the city into latitude and longitude.
3. It fetches UV data using the OpenUV API.
4. Displays UV level with safety advice.

---

## 🚀 Future Improvements

- Add hourly UV forecast
- Add dark mode
- Add auto-location detection
- Deploy to cloud (Render / Railway / Vercel)

---

## 👨‍💻 Author

Built with ❤️ by Shoaib Khan

---

## 📄 License

This project is for educational and portfolio purposes.
