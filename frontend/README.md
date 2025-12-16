React RSS Feed Reader
    A responsive React application that allows users to load and read RSS feeds dynamically.
    The app fetches RSS XML data through a Node.js backend, parses it, and displays news items with pagination and skeleton loading.


Features
    Load any RSS feed by URL
    Display news items (Title, Description, Image)
    Pagination (10 items per page)
    Skeleton loading while fetching data
    Image fallback for missing/broken images
    Fully responsive design (CSS Modules)
    Clean component-based architecture
    Handles CORS & TLS issues via backend proxy

Tech Stack
    Frontend
        React (Hooks)

        CSS Modules

        Fetch API

    Backend

        Node.js

        Express

        Axios

        xml2js

        html-to-text

        CORS

Run Backend
    cd backend
    npm install
    node server.js



Run Frontend
    cd frontend
    npm install
    npm start

Example RSS Feeds
    https://feeds.bbci.co.uk/arabic/rss.xml 
    https://feeds.bbci.co.uk/news/rss.xml
    https://rss.nytimes.com/services/xml/rss/nyt/World.xml
    https://www.aljazeera.com/xml/rss/all.xml

