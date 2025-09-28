const a=2
{
    let b=0;
    var c=4;
}
try{
    console.log(b)
}catch (err){
    console.log(err.message)
}
try{
    console.log(c)
}catch (err){
    console.log(err.message)
}
try{
    a=0
}   catch (err){
    console.log(err.message)
}