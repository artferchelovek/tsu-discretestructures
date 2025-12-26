import styles from "./ScoreView.module.css";

export default function ScoreView({type, mark}) {
    const getScore = (mark) => {
        let temp = parseFloat(mark)
        if (type === "mark") {
            if (temp === 5) {
                return "#E8FCF4"
            }
            if (temp === 4) {
                return "#E8F2FC"
            }
            if (temp === 3) {
                return "#FCEFE8";
            }
            if (temp === 2) {
                return "#FCE8E8"
            }
        } else if (type === "kt") {
            if (temp >= 2) {
                return "#E8FCF4"
            }
            if (temp >= 1.3) {
                return "#E8F2FC"
            }
            if (temp >= 1) {
                return "#FCEFE8";
            }
            return "#FCE8E8"
        }

    }

    const getSecondScore = (mark) => {
        let temp = parseFloat(mark)
        if (type === "mark") {
            if (temp === 5) {
                return "#0A7649"
            }
            if (temp === 4) {
                return "#0060E6"
            }
            if (temp === 3) {
                return "#AC3E06";
            }
            if (temp === 2) {
                return "#AC0622"
            }
        } else if (type === "kt") {
            if (temp >= 2) {
                return "#0A7649"
            }
            if (temp >= 1.3) {
                return "#0060E6"
            }
            if (temp >= 1) {
                return "#AC3E06";
            }
            return "#AC0622"

        }

    }

    const getScoreText = (type) => {
      if (type === "mark") {
          return ["Оценка", "Текущая"]
      } else if (type === "kt") {
          return ["Коэффицент", "Крайняя КТ"]
      }
    }

    const calculateRotation = (score, type) => {
        if (type === "mark") {
            const percentage = 100 -(parseInt(score) / 5) * 100;
            return `${(percentage / 100) * 360}deg`;
        } else if (type === "kt") {
            const percentage = 100 - (score / 2) * 100;
            return `${(percentage / 100) * 360}deg`;
        }
    };

    const [scoreTextUpper, scoreTextLower] = getScoreText(type);

    const fillColor = getScore(mark)
    const fillSecondColor = getSecondScore(mark)
    const fillRotation = calculateRotation(mark, type)

    return (
        <>
            <div className={styles.scoreCard}>
                <div className={styles.scoreNumber}>
                    <div className={styles.scoreCircleOuter} style={{
                        '--fill-rotation': fillRotation,
                        '--fill-color': fillColor,
                        '--empty-color': fillSecondColor
                    }}>
                        <div className={styles.scoreCircleInner}>
                            {mark}
                        </div>
                    </div>
                </div>

                <div className={styles.scoreText}>
                    <p className={styles.scoreTextLabel}> {scoreTextUpper} </p>
                    <p className={styles.scoreTextPeriod}> {scoreTextLower} </p>
                </div>

            </div>
        </>
    )
}