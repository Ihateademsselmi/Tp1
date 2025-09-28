console.log("debut")
const wait = ms =>new Promise(res=>setTimeout(res,ms))
await wait(2000);
console.log("fin")