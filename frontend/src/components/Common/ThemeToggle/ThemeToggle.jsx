import React from 'react'
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle({ theme, toggleTheme }) {
    return (
        <button className={styles.toggle} onClick={toggleTheme}>
            {theme === "dark" ? "Light" : "Dark"}
        </button>
    )
}
