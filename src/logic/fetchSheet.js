import axios from "axios";

const SHEET_ID = "1N43rELWd-j7xfvRep-ldxkGD_RtDlmZ2XMwyNYssqw8";
const GID = 0;

const CSV_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/export?format=csv&gid=${GID}`;

function parseCSV(text) {
    const rows = [];
    let row = [];
    let value = "";
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const next = text[i + 1];

        if (char === '"' && next === '"') {
            value += '"';
            i++;
        } else if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === "," && !inQuotes) {
            row.push(value);
            value = "";
        } else if (char === "\n" && !inQuotes) {
            row.push(value);
            rows.push(row);
            row = [];
            value = "";
        } else {
            value += char;
        }
    }

    row.push(value);
    rows.push(row);

    return rows;
}

export async function fetchSheet() {
    const { data } = await axios.get(CSV_URL);
    const rows = parseCSV(data);

    const headerRow = rows[0];
    const dataRows = rows.slice(1);

    const headerMap = [];
    let currentLesson = null;

    headerRow.forEach((cell, index) => {
        if (cell.startsWith("Занятие")) {
            currentLesson = cell;
            headerMap[index] = { type: "lesson", lesson: currentLesson };
        }
        if (cell.startsWith("№") || cell.toLowerCase().startsWith("доп") || cell.startsWith("Тест") || cell.startsWith("Занятие")) {
            let cellField = cell;
            if (cell.startsWith("Занятие")) cellField = "Балл"
            if (cell.toLowerCase().startsWith("доп")) cellField = "Доп"
            headerMap[index] = {
                type: "lessonField",
                lesson: currentLesson,
                field: cellField,
            };
        } else {
            headerMap[index] = { type: "summary", field: cell };
        }
    });

    return dataRows.map((row) => {
        const student = {
            id: row[0],
            name: row[1],
            summary: {},
            lessons: {}
        };

        row.forEach((value, index) => {
            const meta = headerMap[index];
            if (!meta || value === "") return;

            if (meta.type === "summary" && meta.field) {
                student.summary[meta.field] = (value.match(/[+-]$/) ? value : Number(value.replace(",", ".")));
            }

            if (meta.type === "lessonField") {
                if (!student.lessons[meta.lesson]) {
                    student.lessons[meta.lesson] = {};
                }
                student.lessons[meta.lesson][meta.field] = value;
            }
        });

        return student;
    });
}
