const tasks = [];

class Task{
    constructor(title,description,dueDate=null){
        this.id=Math.floor(Math.random()*1000);
        this.title=title;
        this.description=description;
        this.dueDate=dueDate ? new Date(dueDate) :null
    }
}

module.exports = {Task,tasks}