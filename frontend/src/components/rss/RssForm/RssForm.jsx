import React from 'react'
import { useState } from "react";
import styles from "./RssForm.module.css";

export default function RssForm({ onSubmit, loading }) {
    const [url, setUrl] = useState("");
    const [error, setError] = useState("");

    const rssUrlRegex =
        /^(https?:\/\/)(www\.)?[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}(\/.*)?$/;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!url.trim()) {
            setError("Please enter RSS feed URL");
            return;
        }

        if (!rssUrlRegex.test(url)) {
            setError("Please enter a valid URL");
            return;
        }

        setError("");
        onSubmit(url);
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                type="url"
                placeholder="RSS feed URL..."
                value={url}
                disabled={loading}
                onChange={(e) => {
                    setUrl(e.target.value);
                    setError("");
                }}
            />

            <button type="submit" disabled={loading}>
                {loading ? <span className={styles.spinner}></span> : "Load Feed"}
            </button>

            {error && <span className={styles.error}>{error}</span>}
        </form>
    );
}
