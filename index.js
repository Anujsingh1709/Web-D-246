 console.log("Hello wrold");
 console.log("This is a simple Javascript prog");
 console.log("Goodbye!");
 console.error("This is an error message");
 console.warn("This is warning message");
 console.info("This is an informational message");
 console.debug("This is a debug message");
 console.log(process.platform);
console.log(global.Lnumber);
 global.Lnumber = "51";
 console.log(global.Lnumber);
 Process.on('exit',function() {
     console.log('good');
      process.on('exit',function(){}
})
 const { EventEmitter } = require("events");
 const eventEmitter = new EventEmitter();
 eventEmitter.on("lunch", () => {
   console.log("welcome");
 });
 eventEmitter.emit("lunch");
 eventEmitter.emit("lunch");
