export function findUser(studentName, dataSheet) {
    return dataSheet.find(student => student.name.toLowerCase().replace("ё", "е").includes(studentName.toLowerCase().replace("ё", "е")));
}