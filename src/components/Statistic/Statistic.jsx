import styles from "./Statistic.module.css"
import {getStatistic} from "../../logic/getStatistic.js";

function StatisticRow({ data, active } ) {
    const activeStatus = active ? "--active" : "";
    return (
        <div className={`${styles.statisticRow} ${styles[activeStatus]}`}>
            <p>{data.place}. {data.name}</p>
            <p>{data.summary}</p>
        </div>
    )
}

export default function Statistic( { data, name } ) {

    const statistic = getStatistic(data, false, name);


    return (
        <div className={styles.statistic}>
            <StatisticRow data={statistic[0]} />
            <StatisticRow data={statistic[1]} />
            <div className={styles.palka}></div>
            <StatisticRow data={statistic[2]} active={true} />
        </div>
    )
}