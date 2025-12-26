import arrow from "/arrow.svg"
import styles from "./Topic.module.css";

export default function Topic( { name } ) {
    return (
        <>
            <div className={styles.topic}>
                <p className={styles.topicLabel}>{name}</p>
                <div className={styles.topicLink}>
                    {name}
                    <img className={styles.topicArrow} src={arrow} alt=""/>
                </div>
            </div>
        </>
    )
}