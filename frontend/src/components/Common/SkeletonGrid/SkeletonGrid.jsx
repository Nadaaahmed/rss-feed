import React from 'react'
import styles from "../../rss/NewsGrid/NewsGrid.module.css";
import SkeletonCard from '../SkeletonCard/SkeletonCard';

export default function SkeletonGrid({ count = 10 }) {
    return (
        <div className={styles.grid}>
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    )
}
