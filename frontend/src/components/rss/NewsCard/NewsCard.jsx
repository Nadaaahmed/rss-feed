import styles from "./NewsCard.module.css";
import placeholder from "../../../assets/images/image.png";

export default function NewsCard({ item }) {
    return (
        <div className={styles.card}>
            <img
                src={item.image || placeholder}
                alt={item.title}
                onError={(e) => (e.target.src = placeholder)}
            />

            <div className={styles.body}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <a href={item.link} target="_blank" rel="noopener noreferrer">
                    Read More
                </a>
            </div>
        </div>
    );
}
