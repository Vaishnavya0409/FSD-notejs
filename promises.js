const promise1 = new Promise((resolve, reject)=>{
let success = true
if(success){
    resolve({
             username:"John Doe",
             location:"New delhi",
             role:"ML Engineer"
    });
}else{
    reject("User data fetched")
}
})
promise1
.then((response)=>{
    console.log(response);
})
.catch((err) => {
    console.log(err);
});
