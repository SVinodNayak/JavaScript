function countdown(seconds) {
    return new Promise((resolve, reject) => {
        if (typeof seconds !== "number" || seconds <= 0) {
            return reject("Invalid input! enter positive number ");
        }
        let remaining =seconds;
        console.log(`Countdown starting from ${seconds} seconds..`);
        const timer = setInterval(() => {
            remaining--;
            console.log("Remaining:", remaining);
            if (remaining === 0) {
                clearInterval(timer);
                resolve("countdown finished");
            }
        }, 1000);
    });
}

countdown(5)
    .then(msg => console.log(msg))
    .catch(err => console.error("Error:", err));