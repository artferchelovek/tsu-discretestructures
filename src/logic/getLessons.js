export function getLessons(lessons) {

    const lessonKeys = Object.keys(lessons);

    const sortedLessons = lessonKeys.sort((a, b) => {
        const numA = parseInt(a.replace('Занятие ', '')) || 0;
        const numB = parseInt(b.replace('Занятие ', '')) || 0;
        return numB - numA;
    });

    const lastThreeKeys = sortedLessons.slice(0, 3);

    const lastThreeLessons = {};
    lastThreeKeys.forEach(key => {
        lastThreeLessons[key] = lessons[key];
    });

    return lastThreeLessons;
}