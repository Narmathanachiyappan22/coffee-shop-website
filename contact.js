function msgfunction(){
    document.getElementById("msg").innerHTML="With pleasure thank you for ur valuable feedback.. "
}
function logout(){
    let user=prompt("Are you sure want to logout form this website")
    if(user=="yes"){
        window.location.href="login.html"
    }
    else{
       window.location.href="homepage.html"    
    }
}