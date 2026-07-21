// console.log("Log 1: Script started");
// console.log("Log 2: Performing task A";
// console.log("Log 3: Performing task B");
// console.log("Log 4: Script finished");


console.log("Log 1: Script started");
console.log("Log 2: Performing task A");
console.log("Log 3: Performing task B");
console.log("Log 4: Script finished");


//Does the interpreter continue after the error?
//No, it's stricter than "stops partway through": it never starts. Not even Log 1 printed, even though it sits before the broken line.

//What message appears?
//SyntaxError: missing ) after argument list, with the file path and line number, a ^ pointer under the broken token, and a stack trace ending in the Node.js version.


//Written Question (Assessment)
// What is an interpreter?
// A program that reads source code and executes it directly, statement by statement, instead of compiling the whole program into a separate machine-code executable first.


// What role does Node.js play in JavaScript execution?
// The runtime (built on Chrome's V8 engine) that lets JavaScript run outside a browser on the command line or a server with access to the file system and OS that browsers restrict.