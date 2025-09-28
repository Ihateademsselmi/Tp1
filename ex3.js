const user={name: "nour", age: 10, city: "New York"}
let nom=user.name
let age= user.age

tab1=[1,2,3]   
tab2=[4,5,6]
console.log(tab1.concat(tab2))

let user2=structuredClone(user)
user2.name="Mohamed"
console.log(user2)
console.log(user)