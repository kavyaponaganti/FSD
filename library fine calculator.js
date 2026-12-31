const dayjs = require('dayjs');

// Import custom module
const calculateFine = require('./fineCalculator');

// Student book return details
const students = [
    {
        name: "Kavya",
        dueDate: "2026-12-20",
        returnDate: "2026-12-24"
    },
    {
        name: "Sony",
        dueDate: "2026-12-20",
        returnDate: "2026-12-22"
    },
    {
        name: "Priya",
        dueDate: "2026-12-20",
        returnDate: "2026-12-20"
    },
    {
        name: "Rahul",
        dueDate: "2026-12-20",
        returnDate: "2026-12-25"
    },
    {
        name: "Sneha",
        dueDate: "2026-12-20",
        returnDate: "2026-12-23"
    }
];

// Calculate late days and fine
const results = students.map(student => {

    const due = dayjs(student.dueDate);
    const returned = dayjs(student.returnDate);

    let lateDays = returned.startOf('day')
        .diff(due.startOf('day'), 'day');

    if (lateDays < 0) {
        lateDays = 0;
    }

    const fine = calculateFine(lateDays);

    return {
        Name: student.name,
        DueDate: student.dueDate,
        ReturnDate: student.returnDate,
        LateDays: lateDays,
        Fine: "Rs. " + fine
    };
});

// Display results in table format
console.log("\nLIBRARY FINE DETAILS");

const table = Object.fromEntries(
    results.map((student, index) => [index + 1, student])
);

console.table(table);

// Calculate total fine
const totalFine = results.reduce(
    (sum, student) => sum + Number(student.Fine.replace("Rs. ", "")), 0
);

console.log("\nTOTAL LIBRARY FINE: Rs. " + totalFine);
