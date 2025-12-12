const TaskManager = {
    tasks: [],
   
    //ID generator
    generateid(){
        return this.tasks.length > 0 ? this.tasks[this.tasks.length -1].id+1 : 1;

    },
    //adding task
    addTask(title) {
        const newtask = {
            id: this.generateid(),
            title:title,
            completed:false
        };
        //creating a new array
        this.tasks= [...this.tasks, newtask];
        return newtask;
    },

    //Remove task by id
    removeTask(id) {
        const beforelength = this.tasks.length;
        this.tasks = this.tasks.filter(task => task.id !== id);
        return this.tasks.length < beforelength; //true if removed

    },

    // search task by keyword
    searchTask(keyword) {
        return this.tasks.filter(task => 
            task.title.toLowerCase().includes(keyword.toLowerCase()));
    },

    //count complted tasks using reduce()
    countCompletedTask(id) {
        return this.tasks.reduce((count,task) => {
            return count + (task.completed ? 1:0);
        
        },0);
    },
    //completed task
    completedTask(id) {
        this.tasks = this.tasks.map(task => task.id === id ? {...task, completed:true} : task);
    }
};

TaskManager.addTask("learn JS");
TaskManager.addTask("Practice Array Methods");
TaskManager.addTask("Build a Task Manager");
TaskManager.addTask("Learn JavaScript Objects");

// task completed
TaskManager.completedTask(1);
TaskManager.completedTask(3);

console.log("All Tasks:", TaskManager.tasks);
console.log("Search results:", TaskManager.searchTask("learn"));
console.log("Completed Count:", TaskManager.countCompletedTask());
TaskManager.removeTask(2);
console.log("After Removal:", TaskManager.tasks);