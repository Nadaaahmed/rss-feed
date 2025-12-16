export const fetchRss = async (url) => {
    try {
        const res = await fetch(`http://localhost:5000/api/rss?url=${encodeURIComponent(url)}`);
        const data = await res.json();
        return Array.isArray(data) ? data : [];
    } catch (err) {
        console.error("Frontend RSS error:", err);
        return [];
    }
};
