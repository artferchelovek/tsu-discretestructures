import { useState, useEffect } from "react";
import {fetchSheet} from "../logic/fetchSheet.js";
import GetModalUser from "./ModalUser/ModalUser.jsx";
import Header from "./Header/Header.jsx";
import styles from "./App.module.css";
import ScoreView from "./ScoreView/ScoreView.jsx";
import Topic from "./Topic/Topic.jsx";
import LessonSpoiler from "./LessonSpoiler/LessonSpoiler.jsx";
import {getLessons} from "../logic/getLessons.js"
import Statistic from "./Statistic/Statistic.jsx";

export default function App() {
    const [data, setData] = useState([]);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSheet()
            .then(setData)
            .finally(() => setLoading(false));
    }, []);

    const takeLastKT = (userData) => {
        let temp;
        Object.keys(userData).forEach(key => {
            if (key.startsWith("Коэф")) {
                temp = userData[key];
            }
        })

        return temp;
    }

    if (loading) return <p>Загрузка...</p>;
    if (!data.length) return <p>Нет данных</p>;
    if (!userData) return <GetModalUser setUser={setUserData} data={data}/>

    const lessons = getLessons(userData.lessons);

    return (
        <>
            <Header name={userData.name}  mark={userData.summary["ОК"]}/>
            <div className={styles.score}>
                <ScoreView type={"kt"} mark={takeLastKT(userData.summary)}/>
                <ScoreView type={"mark"} mark={userData.summary["ОК"]}/>
            </div>
            <div className={styles.lessons}>
                <Topic name={"Занятия"}/>
                {Object.keys(lessons).map((key, index) => (
                    <LessonSpoiler sheetData={data} key={index} nameLesson={key} data={lessons[key]} userData={userData} />
                ))}
            </div>
            <div className={styles.statistics}>
                <Topic name={"Статистика"}/>
                <Statistic data={data} name={userData.id}/>
            </div>
            <pre>{JSON.stringify(userData, null, 2)}</pre>
        </>

    );
}