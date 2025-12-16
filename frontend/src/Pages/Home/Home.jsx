import { useState } from "react";
import styles from "./Home.module.css";
import RssForm from "../../components/rss/RssForm/RssForm";
import NewsGrid from "../../components/rss/NewsGrid/NewsGrid";
import Pagination from "../../components/Common/Pagination/Pagination";
import { fetchRss } from "../../Services/rssService";
import usePagination from "../../Hooks/usePagination";
import SkeletonGrid from "../../components/Common/SkeletonGrid/SkeletonGrid";

export default function Home() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const { currentItems, totalPages, currentPage, setCurrentPage } =
        usePagination(news, 10);

    const handleLoad = async (url) => {
        try {
            setLoading(true);
            setError("");

            const data = await fetchRss(url);
            setNews(Array.isArray(data) ? data : []);
            setCurrentPage(1);
        } catch {
            setError("Failed to load RSS feed");
            setNews([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>RSS Feed Reader</h1>

            <RssForm onSubmit={handleLoad} loading={loading} />


            {loading ? (
                <SkeletonGrid count={10} />
            ) : (
                <NewsGrid news={currentItems} />
            )}

            {totalPages > 1 && (
                <Pagination
                    totalPages={totalPages}
                    currentPage={currentPage}
                    onChange={setCurrentPage}
                />
            )}
        </div>
    );
}