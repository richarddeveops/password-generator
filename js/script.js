// password-generator: direct, beginner-readable browser logic.
const result=document.getElementById("result");
const runApp=()=>{const value=document.getElementById("entry").value.trim();if(value===""){result.innerHTML="Enter a value first.";return;}result.innerHTML=value;};
const saveItem=()=>{const value=document.getElementById("entry").value.trim();if(value===""){result.innerHTML="Enter a value first.";return;}let items=JSON.parse(localStorage.getItem("password-generator-items")||"[]");items.push(value);localStorage.setItem("password-generator-items",JSON.stringify(items));result.innerHTML="Saved: "+value;};
const showItems=()=>{let items=JSON.parse(localStorage.getItem("password-generator-items")||"[]");if(items.length>0){result.innerHTML=items.map((item,index)=>(index+1)+". "+item).join("<br>");}else{result.innerHTML="Nothing saved yet."; }};
document.getElementById("controls").innerHTML="<input id=\"entry\" type=\"number\" min=\"8\" max=\"40\" value=\"16\"><button onclick=\"runApp()\">Generate</button>";
