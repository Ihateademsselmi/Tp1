let res=fetch("https://jsonplaceholder.typicode.com/posts");
let data=JSON.parse(res)
console.log(res)
for(let i=0;i<5;i++){
    console.log(data.data[i].title)
}

// fetch("https://jsonplaceholder.typicode.com/posts").then(res=>{
//     let data=JSON.parse(res)
//     for(let i=0;i<5;i++){
//         console.log(data.data[i].title)
//     }
// })
