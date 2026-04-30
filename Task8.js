function simulateTask(name) { 
    const delay = Math.random() * (2000 - 500) + 500; 
    return new Promise((resolve) => { 
        setTimeout(() => { 
            console.log("Task ${name} completed");
             resolve(); 
            }, delay); 
            });
         }
         async function runTasksSequentially() { 
            await simulateTask('A'); 
            await simulateTask('B'); 
            await simulateTask('C'); 
            
            console.log("All tasks completed");
         } 
         runTasksSequentially();