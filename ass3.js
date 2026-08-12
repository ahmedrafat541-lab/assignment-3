/*
Part 1:


1. Event Loop:
event driven mechanism that handles asynchronous operations in Node.js by offloading tasks and executing callbacks from the Event Queue when the Call Stack is empty

2. Libuv:
A C library that gives Node.js its cross platform asynchronous I/O capabilities and managing the thread pool and the event loop under the hood

3. Asynchronous Handling:
Node.js delegates heavy or I/O bound tasks to Libuv or OS kernel threads Once completed and callbacks are pushed to the event queue to be processed by the main thread

4. :
 call qtack: Executes synchronous code 
 event queue: Holds completed async callbacks waiting to be executed 
 event loop: Checks if the call stack is empty and moves callbacks from the queue to the stack

5. :
Libuv maintains a pool of threads (default size 4) to handle heavy tasks like file I/O and crypto You can set its size using: process.env.UV_THREADPOOL_SIZE = 8

6.Blocking vs Non-Blocking:
 blocking: synchronous execution that freezes the main thread until the operation finishes
 non blocking: asynchronous execution that allows the main thread to continue running other code while the operation runs in the background
*/


// Part 2:


const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());

