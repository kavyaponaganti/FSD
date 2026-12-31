const FINE_PER_DAY = 5;

function calculateFine(lateDays) {
    if (lateDays <= 0) {
        return 0;
    }

    return lateDays * FINE_PER_DAY;
}

// Export the function
module.exports = calculateFine;
