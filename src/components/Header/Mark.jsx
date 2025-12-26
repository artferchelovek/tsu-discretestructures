import styles from "./Mark.module.css";

export default function Mark( { mark } ) {
    const getMarkType = (mark) => {
        let temp = parseInt(mark);
        if (temp >= 5) return "excellent";
        if (temp >= 4) return "good";
        if (temp >= 3) return "bad";
        return "poor";
    }

    const markType = getMarkType(mark);

    return (
        <>
            <div className={`${styles.mark} ${styles[`mark--${markType}`]}`}>
                {markType === "excellent" && "Отлично"}
                {markType === "good" && "Хорошо"}
                {markType === "bad" && "Удовлетворительно"}
                {markType === "poor" && "Неудовлетворительно"}
            </div>
        </>
    )
}