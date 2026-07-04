function viewmenu(){
    window.location.href="menu.html";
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