const notes=[9,11,20,12]
sum=notes.reduce((acc,curr)=>acc+curr,0)
console.log(sum/notes.length)
console.log(notes.sort((a,b)=>a-b))
console.log(notes.filter((x)=>x>=10))