const searchBar=document.getElementById("searchbar");
const productCards=document.querySelectorAll("#card");
searchBar.addEventListener("input",function(){
    const query=searchBar.value.toLowerCase();
    productCards.forEach(card=>{
        const name=card.dataset.name.toLowerCase();
        if(name.includes(query)){
            card.classList.remove("hidden");
        }
        else{
            card.classList.add("hidden");
        }
    });
})
