const input=document.getElementById("input")
const input1=document.getElementById("input1")
const addbtn=document.getElementById("addButton")
const list=document.getElementById("shoppingList")
const clearbtn=document.getElementById("clearAllButton")

addbtn.addEventListener('click', function(){
    const itemTest=[input.value.trim(), input1.value.trim()];

    if (itemTest!==""){
        const li=document.createElement("li")
        list.className="list-group-item"
        li.textContent=itemTest.join(", ")

        const deletebtn=document.createElement("button")
        deletebtn.textContent="x"
        deletebtn.className="btn btn-danger btn-sm m-2"

        deletebtn.addEventListener("click", ()=>li.remove())

        li.appendChild(deletebtn)
        list.appendChild(li)
        input.value=""
        input1.value=""

    }else{
        alert("Please enter an item")
    }

    
    clearbtn.addEventListener("click",function(){
        list.innerHTML=""
    })
})