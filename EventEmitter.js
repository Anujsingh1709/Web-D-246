// using Node.js's built-in events module,create an EVentEmitter . Register multiple listrners for a response event,then emit by [assing name and id as arguments and display them in the console

import http from "http";
import EventEmitter from "events";

const myEmitter = new EventEmitter();
myEmitter.on("response", (name, id) => {
  console.log("data received");
});

myEmitter.on("response", (name, id) => {
  console.log("some other logic here");
});

myEmitter.on("response", (name, id) => {
  console.log(`data recieved: ${name}, ID: ${id}`);
});

myEmitter.emit("response", "John Doe", 42);
