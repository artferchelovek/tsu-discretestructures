import axios from "axios";
import {findUser} from "./findUser.js";

function parseCSV(text) {
    return text
        .trim()
        .split("\n")
        .map((row) =>
            row
                .replace(/\r/g, "")
                .split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
                .map((cell) => cell.replace(/^"|"$/g, "").trim())
        );
}

export async function fetchTeam({sheetId, gid = "1765466683", lessonName, studentName, usersDict}) {
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`;
    const { data: csvText } = await axios.get(url);

    const rows = parseCSV(csvText);
    if (!rows.length) return [];

    const headerRow = rows[0];
    const lessonColIndex = headerRow.findIndex(
        (cell) => cell.toLowerCase() === lessonName.toLowerCase()
    );

    if (lessonColIndex === -1) {
        console.warn("Занятие не найдено:", lessonName);
        return [];
    }

    let currentTeam = null;
    const teams = {};
    let studentTeam = null;

    for (let rowIndex = 1; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex];
        const cell = row[lessonColIndex];
        if (!cell) continue;

        if (/^team\s*\d+/i.test(cell)) {
            currentTeam = cell.trim();
            teams[currentTeam] = [];
            teams[currentTeam].push(row[lessonColIndex - 1]);
            continue;
        }

        if (currentTeam) {
            teams[currentTeam].push(cell);

            if ( cell.toLowerCase().includes(studentName.toLowerCase()) ) {
                studentTeam = currentTeam;
            }
        }
    }

    if (!studentTeam) {
        console.warn("Студент не найден:", studentName);
        return [];
    }

    return teams[studentTeam].map((name) => {
        const user = findUser(name, usersDict);
        let bonus = null;
        let scores = null
        if (user) {
            bonus = parseFloat(user.lessons[lessonName]["Доп"].replace(",", "."));
            scores = user.summary["СБ"];
        }
        return {
            name,
            team: studentTeam,
            bonus: bonus,
            summary: scores,
        }
    });
}
