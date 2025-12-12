const EventEmitter = {
    events: {},

    // Register event listener
    on(eventName, callback) {
        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }
        this.events[eventName].push(callback);
    },

    // Emit event → run all callbacks
    emit(eventName, data) {
        if (this.events[eventName]) {
            this.events[eventName].forEach(callback => callback(data));
        }
    },

    // Remove all listeners for an event
    off(eventName) {
        if (this.events[eventName]) {
            delete this.events[eventName];
        }
    }
};

// TESTING
EventEmitter.on("taskAdded", (t) => {
    console.log("New task:", t);
});

EventEmitter.emit("taskAdded", {
    id: 101,
    title: "Study CAPM"
});
