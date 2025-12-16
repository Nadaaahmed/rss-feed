const express = require("express");
const axios = require("axios");
const https = require("https");
const xml2js = require("xml2js");
const cors = require("cors");
const { htmlToText } = require("html-to-text");
const { URL } = require("url");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const httpsAgent = new https.Agent({ rejectUnauthorized: false });

// XML Parser
const parser = new xml2js.Parser({
    explicitArray: false,
    mergeAttrs: true,
    trim: true,
});


function cleanDescription(html = "") {
    const text = htmlToText(html, {
        wordwrap: false,
        selectors: [
            { selector: "img", format: "skip" },
            { selector: "a", options: { ignoreHref: true } },
        ],
    });
    return text.length > 300 ? text.slice(0, 300) + "..." : text;
}

function extractImage(html = "") {
    const src =
        html.match(/<img[^>]+src=["']([^"']+)["']/i)?.[1] ||
        html.match(/<img[^>]+data-src=["']([^"']+)["']/i)?.[1];

    return src || null;
}

function normalizeImageUrl(img, feedUrl) {
    try {
        if (!img) return null;
        if (img.startsWith("http")) return img;
        return new URL(img, feedUrl).href;
    } catch {
        return null;
    }
}

// Fetch RSS 

async function fetchRSS(url) {
    try {
        const res = await axios.get(url, {
            httpsAgent,
            timeout: 15000,
            headers: {
                "User-Agent": "Mozilla/5.0",
                Accept: "application/rss+xml, application/xml, text/xml",
            },
        });
        return res.data;
    } catch {
        const proxyUrl =
            "https://api.allorigins.win/raw?url=" + encodeURIComponent(url);
        const res = await axios.get(proxyUrl, { timeout: 20000 });
        return res.data;
    }
}


app.get("/api/rss", async (req, res) => {
    const { url } = req.query;

    // Validate URL
    if (!url || !url.startsWith("http")) {
        return res.json([]);
    }

    try {
        const xml = await fetchRSS(url);
        const parsed = await parser.parseStringPromise(xml);

        let rawItems =
            parsed?.rss?.channel?.item ||
            parsed?.feed?.entry ||
            [];

        if (!Array.isArray(rawItems)) rawItems = [rawItems];

        const items = rawItems.map((item) => {
            const contentHtml =
                item?.["content:encoded"] ||
                item?.description?._ ||
                item?.description ||
                item?.summary?._ ||
                item?.summary ||
                "";

            const rawImage =
                item?.["media:thumbnail"]?.url ||
                item?.["media:content"]?.url ||
                item?.enclosure?.url ||
                extractImage(contentHtml);

            return {
                title: item?.title?._ || item?.title || "No title",
                description: cleanDescription(contentHtml),
                link: item?.link?.href || item?.link || "#",
                image: normalizeImageUrl(rawImage, url),
            };
        });

        res.json(items);
    } catch (err) {
        console.error("RSS ERROR:", err.message);
        res.json([]);
    }
});

app.listen(PORT, () =>
    console.log(`Server running at http://localhost:${PORT}`)
);
