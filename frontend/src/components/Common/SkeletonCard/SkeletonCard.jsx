import React from 'react'
import styles from "./SkeletonCard.module.css";

export default function SkeletonCard() {
    return (
        <div className={styles.card}>
            <div className={styles.image}></div>

            <div className={styles.body}>
                <div className={styles.line}></div>
                <div className={styles.line}></div>
                <div className={styles.lineShort}></div>
            </div>
        </div>

    )
}

