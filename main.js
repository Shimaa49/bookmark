 var nam =document.getElementById("nam")
 var site=document.getElementById("site")
var Visit=document.getElementById("Visit")
console.log(nam,site);







var addbooke=[]
function add(){
var booke={
nam:nam.value,
site:site.value,

}
addbooke.push(booke)
localStorage.getItem("box",JSON.stringify(addbooke))
display()


}






function display()
{
    var table="";
    for(var i=0;i<addbooke.length;i++){
    
    table+=`

      <tr>
            <td>${i}</td>
           <td>${addbooke[i].nam}</td>
            <td><button id="Visit" onclick="visited(${i})" ><i class="fa-solid fa-eye text-white fs-6"></i> Visit</button></td>
          <td><button id="delete"   onclick="delet(${i})"> delete</button></td>
           
         
            
    `

}
document.getElementById("table").innerHTML=table;
}

function delet(i){

    addbooke.splice( i,1);
 localStorage.product= JSON.stringify(addbooke)

 display()

}


function visited () {
    var url = site.value; 
    if (url) {
    
      var validURL = url.startsWith("http://") || url.startsWith("https://") 
        ? url 
        : `https://${site}`;

     
      window.location.href = validURL;
    } else {
      alert("Please enter a valid URL.");
    }
    localStorage.product= JSON.stringify(addbooke)
    display()
  };
  function validation(element){
  var regex=/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-])\/?$/;
  if(!regex.test(element.value)){
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    return false;
  }
  else{
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    return true;
  }
    }