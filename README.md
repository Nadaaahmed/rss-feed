# React RSS Feed Reader

A **responsive React application** that allows users to load and read RSS feeds dynamically.  
The app fetches RSS XML data through a **Node.js backend**, parses it, and displays news items with **pagination** and **skeleton loading**.

---

## Features

- Load any RSS feed by URL  
- Display news items with **Title, Description, and Image**  
- Pagination (10 items per page)  
- Skeleton loading while fetching data  
- Fallback image for missing or broken images  
- Fully responsive design using **CSS Modules**  
- Clean component-based architecture  
- Handles **CORS & TLS issues** via backend proxy  

---

## Tech Stack

**Frontend**

- React (Hooks)  
- CSS Modules  
- Fetch API  

**Backend**

- Node.js  
- Express  
- Axios  
- xml2js  
- html-to-text  
- CORS  

---

## Run Backend

```bash
cd backend
npm install
node server.js

## Run Frontend

```bash
cd frontend
npm install
npm run dev