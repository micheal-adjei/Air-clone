let hidden = document.getElementById("dropdown-item1")
hidden.style.display="none"

 function close(){
  hidden.style.display="grid"
   hidden.style.gridTemplateColumns=" 1fr 1fr 1fr 1fr"
  hidden.style.rowGap = "10px"
 }

document.getElementById("item1").addEventListener("click", close);




let hide = document.querySelector("#equal")

hide.style.display="none"

 function close1(){
  
  hide.style.display= "block"
  hide.style.position= "absolute"  
  hide.style.top = "100%" 
  hide.style.right= "10px"   
  hide.style.width= "200px"
  hide.style.padding="20px"
  hide.style.border= "2px solid #aaa"
  hide.style.borderRadius= "10px"
  hide.style.backgroundColor="whitesmoke"
  hide.style.boxShadow= "0 4px 10px rgba(0,0,0,0.1)"
  hide.style.zIndex= "999"
 }
 document.querySelector("#").addEventListener("click",close1)

//  let hide1 = document.querySelector(".iconn")
//  hide1.style.display="none"

