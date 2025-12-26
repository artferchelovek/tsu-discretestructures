import { useEffect, useState } from "react";
import arrow from "/arrow.svg";
import styles from "./LessonSpoiler.module.css";
import { fetchTeam } from "../../logic/fetchTeam.js";

function LessonRow({ team }) {
    if (!team.length) {
        return <div className={styles.empty}>Команда не найдена</div>;
    }

    const getColor = (mark) => {
        if (mark >= 1.15) return "--excellent"
        if (mark >= 1.1) return "--good"
        if (mark >= 1) return "--bad"
        return "--poor"
    }

    return (
        <div className={styles.lessonTeam}>
            {team.map((user, index) => {

                if (user.bonus) {
                    const color = getColor(user.bonus);
                    return (
                        <div key={user.id || index} className={styles.lessonRow}>
                            <div className={styles.lessonRowLeft}>
                                <p className={styles.rowPos}>{index}.</p>
                                <div className={styles.label}>
                                    <p className={styles.up}>{user.name.split(" ").slice(0,2).join(" ")}</p>
                                    <p className={styles.down}>{user.summary}</p>
                                </div>
                            </div>
                            <p className={`${styles.bonus} ${styles[color]}`}>{user.bonus}</p>
                        </div>
                    )
                } else {
                    return (
                        <div key={user.id || index} className={styles.lessonRow} style={{border: 0}}>
                            <div className={styles.lessonRowLeft}>
                                <p className={styles.rowPos}>{user.team.split(" ")[1]}</p>
                                <div className={styles.label}>
                                    <p className={styles.up}>{user.name.split(" ").slice(0,2).join(" ")}</p>
                                    <p className={styles.down}>Ассистент</p>
                                </div>
                            </div>
                            <p className={`${styles.bonus}`}>...</p>
                        </div>
                    )
                }
            })}
        </div>
    );
}

export default function LessonSpoiler({ nameLesson, data, sheetData, userData }) {
    const [isOpen, setIsOpen] = useState(false);
    const [team, setTeam] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loaded, setLoaded] = useState(false);

    const chooseColor = (mark) => {
        const temp = parseFloat(mark.replace(",", "."));
        if (temp >= 5.75) return "header--excellent";
        if (temp >= 5) return "header--good";
        if (temp >= 3) return "header--bad";
        return "header--poor";
    };

    useEffect(() => {
        if (!isOpen || loaded) return;

        const loadTeam = async () => {
            setLoading(true);

            try {
                const result = await fetchTeam({
                    sheetId: "1N43rELWd-j7xfvRep-ldxkGD_RtDlmZ2XMwyNYssqw8",
                    lessonName: nameLesson,
                    studentName: userData.name,
                    usersDict: sheetData,
                });

                console.log(result)

                setTeam(result);
                setLoaded(true);
            } catch (e) {
                console.error("Ошибка загрузки команды:", e);
            } finally {
                setLoading(false);
            }
        };

        loadTeam();
    }, [isOpen, loaded, nameLesson, data, sheetData, userData.name]);

    return (
        <div className={styles.lesson}>
            <div
                className={`${styles.lessonHeader} ${
                    styles[chooseColor(data["Балл"])]
                }`}
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <div className={styles.lesssonHeaderLeft}>
                    <img
                        className={`${styles.img} ${isOpen ? styles.open : ""}`}
                        src={arrow}
                        alt=""
                    />
                    {nameLesson}
                </div>
                <p>{data["Балл"]}</p>
            </div>

            {isOpen && (
                <>
                    {loading ? (
                        <div className={styles.loading}>Загрузка…</div>
                    ) : (
                        <LessonRow team={team} />
                    )}
                </>
            )}
        </div>
    );
}
