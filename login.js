const user=prompt("Enter your name:");
document.getElementById("text").innerHTML=("Welcome "+ user)


function logincheck(){
    const userid="Narmathanachiyappan"
    const userpassword="narmu123"
    const username=document.getElementById("correctusername").value
    const password=document.getElementById("correctpassword").value
    // if(username===userid && userpassword===password){
    //     document.getElementById("message").innerHTML="Login Successful"
    // }
    // else{
    //     document.getElementById("message").innerHTML="Invalid Username and Password"
    // }
    if(username === userid && userpassword===password){
    window.location.href="homepage.html";
    }
    else{
    document.getElementById("message").innerHTML="Invalid Username and Password"
    }
}
      
