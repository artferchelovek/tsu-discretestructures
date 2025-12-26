export function getStatistic(data, isFull, name){
    data.sort((a, b) => b.summary["СБ"] - a.summary["СБ"]);

    if (!isFull) {
        const studentId = data.findIndex(student => student.id === name);
        const userInfo = data.find(item => item.id === name);
        let result = []
        let i = 1;
        data.forEach(item => {
            if (i > 2) return;
            result.push({
                place: i,
                id: item.id,
                name: item.name.split(" ").slice(0,2).join(" "),
                summary: item.summary["СБ"]
            })
            i++
        })

        result.push({
            place: studentId + 1,
            name: userInfo.name.split(" ").slice(0,2).join(" "),
            summary: userInfo.summary["СБ"],
        })

        return result;
    } else {
        return data;
    }


}