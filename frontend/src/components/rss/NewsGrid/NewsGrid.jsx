import styles from "./NewsGrid.module.css";
import NewsCard from "../NewsCard/NewsCard";

export default function NewsGrid({ news = [] }) {
    if (!news.length) {
        return <p className={styles.empty}>No news found</p>;
    }

    return (
        <div className={styles.grid}>
            {news.map((item, index) => (
                <NewsCard
                    key={item.link || index}
                    item={item}
                />
            ))}
        </div>
    );
}
