const students = [
    { name: "Kavya", marks: [85, 90, 80] },
    { name: "Sony", marks: [70, 65, 75] },
    { name: "Srinithya", marks: [55, 60, 50] },
    { name: "Reetu", marks: [30, 35, 25] },
    { name: "Krishitha", marks: [95, 88, 92] }
];

// Calculate total marks
function calculateTotal(marks) {
    return marks.reduce((sum, mark) => sum + mark, 0);
}

// Calculate percentage
function calculatePercentage(marks) {
    return (calculateTotal(marks) / 300) * 100;
}

// Calculate grade
function calculateGrade(percentage) {
    if (percentage >= 75)
        return "A";
    else if (percentage >= 60)
        return "B";
    else if (percentage >= 40)
        return "C";
    else
        return "Fail";
}

// Using map() to calculate student results
const results = students.map(student => {
    const total = calculateTotal(student.marks);
    const percentage = calculatePercentage(student.marks);

    return {
        Name: student.name,
        Subject1: student.marks[0],
        Subject2: student.marks[1],
        Subject3: student.marks[2],
        Total: total,
        Percentage: percentage.toFixed(2),
        Grade: calculateGrade(percentage)
    };
});

// Convert array into an object with index starting from 1
const resultTable = Object.fromEntries(
    results.map((student, index) => [index + 1, student])
);

// Display all results
console.log("\nSTUDENT RESULTS");
console.table(resultTable);

// Using filter() to find passed students
const passedStudents = results.filter(
    student => student.Grade !== "Fail"
);

// Convert passed students index starting from 1
const passedTable = Object.fromEntries(
    passedStudents.map((student, index) => [index + 1, student])
);

// Display passed students
console.log("\nPASSED STUDENTS");
console.table(passedTable);

// Using reduce() to calculate class average
const totalPercentage = results.reduce(
    (sum, student) => sum + Number(student.Percentage), 0
);

const classAverage = totalPercentage / students.length;

// Display class average
console.log("\nCLASS AVERAGE");
console.log(classAverage.toFixed(2) + "%");
