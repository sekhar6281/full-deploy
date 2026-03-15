const API="https://YOUR-BACKEND-URL"

async function getNotes(){

const res = await fetch(API+"/notes")
const data = await res.json()

const list=document.getElementById("notesList")
list.innerHTML=""

data.forEach(note=>{

const li=document.createElement("li")
li.innerText=note.text

const btn=document.createElement("button")
btn.innerText="Delete"

btn.onclick=async()=>{
await fetch(API+"/notes/"+note._id,{method:"DELETE"})
getNotes()
}

li.appendChild(btn)
list.appendChild(li)

})

}

async function addNote(){

const text=document.getElementById("noteInput").value

await fetch(API+"/notes",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({text})
})

getNotes()

}

getNotes()
