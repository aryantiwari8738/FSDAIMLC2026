const myPromise=new Promise((resolve,reject)=>{
    username="aryan";
    password="1234";
    if(username==="aryan" && password==="1234"){
        resolve("Login Success");
    } else {
        reject("Login Failed");
    }
})
myPromise.then((message)=>{
    console.log(message);
}).catch((message)=>{
    console.log(message);
});
 async function name(params) {
    
 } function handlelogin(){
  try{

  }
  catch(message){
    console.log()
  }
  finally{
    console.log("all the resources have been closed/memory released")
  }
}
handlelogin();