let input=document.querySelector("input");

let btn=document.querySelector("button");

let list=document.querySelector("ul");

btn.addEventListener("click",function(){
    let li=document.createElement("li");
    li.innerText=input.value;
  
    let delbtn=document.createElement("button");
    delbtn.innerText="Delete";
    delbtn.classList.add("del")
    li.appendChild(delbtn);


    list.appendChild(li);

});

list.addEventListener("click",function(e){
    if(e.target.nodeName=="BUTTON"){
         let par=e.target.parentElement;
         par.remove();;
    }
});

