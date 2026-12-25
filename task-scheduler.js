
class TaskScheduler {
    constructor() {
        this.tasks = [];
    }

    // 1. Add a new task
    addTask(name, startTime, endTime, priority) {
        const validPriorities = ["High", "Medium", "Low"];

        if (!validPriorities.includes(priority)) {
            throw new Error("Invalid priority");
        }

        if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime) ||
            !/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime)) {
            throw new Error("Time must use HH:MM format");
        }

        if (startTime >= endTime) {
            throw new Error("End time must be after start time");
        }

        const task = {
            id: this.tasks.length + 1,
            name,
            startTime,
            endTime,
            priority
        };

        this.tasks.push(task);

        console.log(`Task "${name}" added successfully.`);
    }

    // 2. Sort tasks by start time
    sortTasksByStartTime() {
        return [...this.tasks].sort((a, b) =>
            a.startTime.localeCompare(b.startTime)
        );
    }

    // 3. Group tasks by priority
    groupTasksByPriority() {
        const groups = new Map();

        groups.set("High", []);
        groups.set("Medium", []);
        groups.set("Low", []);

        for (const task of this.tasks) {
            groups.get(task.priority).push(task);
        }

        return groups;
    }

    // 4. Detect overlapping tasks
    detectOverlappingTasks() {
        const sortedTasks = this.sortTasksByStartTime();
        const overlaps = [];

        for (let i = 0; i < sortedTasks.length; i++) {
            for (let j = i + 1; j < sortedTasks.length; j++) {

                // No later task can overlap if it starts
                // at or after the current task ends.
                if (sortedTasks[j].startTime >= sortedTasks[i].endTime) {
                    break;
                }

                overlaps.push({
                    task1: sortedTasks[i].name,
                    task2: sortedTasks[j].name
                });
            }
        }

        return overlaps;
    }

    // 5. Display all tasks
    displayTasks() {
        console.table(this.tasks);
    }

    // 6. Display tasks grouped by priority
    displayTasksByPriority() {
        const groups = this.groupTasksByPriority();

        for (const [priority, tasks] of groups) {
            console.log(`\n${priority} Priority:`);

            console.table(tasks);
        }
    }

    // 7. Estimate memory usage (optional)
    estimateMemoryUsage() {
        const jsonData = JSON.stringify(this.tasks);

        // Approximate UTF-16 string storage
        const estimatedBytes = jsonData.length * 2;

        return {
            numberOfTasks: this.tasks.length,
            estimatedBytes,
            estimatedKB: (estimatedBytes / 1024).toFixed(2)
        };
    }
}


// =====================================
// TESTING THE TASK SCHEDULER
// =====================================

const scheduler = new TaskScheduler();

// Add sample tasks
scheduler.addTask("Study JavaScript", "09:00", "11:00", "High");

scheduler.addTask("Database Practice", "10:00", "12:00", "Medium");

scheduler.addTask("Project Development", "13:00", "15:00", "High");

scheduler.addTask("Read Documentation", "10:30", "11:30", "Low");

scheduler.addTask("Algorithm Practice", "14:00", "16:00", "Medium");


// Display all tasks
console.log("\n===== ALL TASKS =====");
scheduler.displayTasks();


// Sort tasks
console.log("\n===== TASKS SORTED BY START TIME =====");
console.table(scheduler.sortTasksByStartTime());


// Group tasks by priority
console.log("\n===== TASKS GROUPED BY PRIORITY =====");
scheduler.displayTasksByPriority();


// Detect overlapping tasks
console.log("\n===== OVERLAPPING TASKS =====");
const overlaps = scheduler.detectOverlappingTasks();

if (overlaps.length > 0) {
    console.table(overlaps);
} else {
    console.log("No overlapping tasks found.");
}


// Estimate memory usage
console.log("\n===== MEMORY ESTIMATION =====");
console.log(scheduler.estimateMemoryUsage());

// How to run the project
// To run this project, ensure you have Node.js installed.
// Then, run the following command in the terminal:
// node task-scheduler.js
