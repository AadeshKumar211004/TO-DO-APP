let btn = document.querySelector("button");
        let task = document.querySelector("input");
        let list = document.getElementById("list");
        let count = 0;
        let comp = 0;

        btn.addEventListener("click", function(){
            
            if(task.value === ""){
                alert("Please Enter Task...");
                return;
            }

            let div = document.createElement("div");
            div.classList.add("itemdiv");

            let span = document.createElement("span");
            span.classList.add("span");
            span.innerText=task.value.charAt(0).toUpperCase() + task.value.slice(1).toLowerCase();

            let divbtn= document.createElement("div");
            divbtn.classList.add("divbtn");

            let delBtn = document.createElement("Button");
            delBtn.classList.add("delete");
            delBtn.innerText="❌";

            let status = document.createElement("button");
            status.classList.add("statusbtn");
            status.innerText="pending";

            divbtn.appendChild(status);
            divbtn.appendChild(delBtn);
 
            div.appendChild(span);
            div.appendChild(divbtn);
            list.appendChild(div);
            count++;
            document.querySelector(".tt").innerText=count;

            task.value="";
 
            delBtn.addEventListener("click", function(event){
                if(event.target.nodeName == "BUTTON"){
                    let conf =  confirm(" You want to delete task...");
                    if(conf == true){
                        let val = div.querySelector(".statusbtn").innerText;
                        count--;
                        if(val == "completed"){
                            comp--;
                            document.querySelector(".ct").innerText=comp;
                        }else{
                              document.querySelector(".pt").innerText=count - comp;
                        }
                        div.remove();
                        document.querySelector(".tt").innerText=count;
                       
                    }
                }
            });

            
            status.addEventListener('click', (event) => {
                    if(event.target.nodeName==="BUTTON"){
                        let pending = confirm("Your task completed.");
                        if(pending===true){
                            status.innerText="completed";
                            status.style.backgroundColor="lightgreen";
                            status.style.fontWeight="bolder";
                            comp++;
                            document.querySelector(".ct").innerText=comp;
                            document.querySelector(".pt").innerText=count - comp;
                        }
                    }
                 
            });
            
            document.querySelector(".pt").innerText=count - comp;
        });
       