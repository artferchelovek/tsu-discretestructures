import styles from "./Header.module.css"
import Mark from "./Mark.jsx";

export default function Header( { name, mark } ) {
    const [ lastname, username ] = name.split(" ").slice(0,2);
    return (
        <div className={styles.header}>
            <p className={styles.name}>{lastname} {username}</p>
            <Mark mark={ mark } />
        </div>
    )
}