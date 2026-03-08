const container = document.getElementById("issuesContainer")
const issueCount = document.getElementById("issueCount")

const API = "https://phi-lab-server.vercel.app/api/v1/lab/issues"

async function loadIssues(){

setActive("allBtn")

container.innerHTML="Loading..."

const res = await fetch(API)
const data = await res.json()

displayIssues(data.data)

}

async function loadOpen(){

setActive("openBtn")

const res = await fetch(API)
const data = await res.json()

const issues = data.data.filter(issue => issue.status === "open")

displayIssues(issues)

}

async function loadClosed(){

setActive("closedBtn")

const res = await fetch(API)
const data = await res.json()

const issues = data.data.filter(issue => issue.status === "closed")

displayIssues(issues)

}

function displayIssues(issues){

container.innerHTML=""

issueCount.innerText = issues.length + " Issues"

issues.forEach(issue => {

const card = document.createElement("div")
card.classList.add("card")

/* border color */

if(issue.status === "open"){
card.style.borderTop="4px solid green"
}else{
card.style.borderTop="4px solid purple"
}

/* priority color */

let priorityClass="low"

if(issue.priority.toLowerCase()==="high"){
priorityClass="high"
}
else if(issue.priority.toLowerCase()==="medium"){
priorityClass="medium"
}

/* label color */

let labelHTML=""

if(issue.label==="bug"){
labelHTML+=`<span class="label bug">BUG</span>`
}

if(issue.label==="help wanted"){
labelHTML+=`<span class="label help">HELP WANTED</span>`
}

if(issue.label==="enhancement"){
labelHTML+=`<span class="label enh">ENHANCEMENT</span>`
}

card.innerHTML=`

<div style="display:flex;justify-content:space-between">

<span>${issue.status}</span>

<span class="priority ${priorityClass}">
${issue.priority}
</span>

</div>

<h3>${issue.title}</h3>

<p>${issue.description.slice(0,80)}...</p>

<div class="labels">

${labelHTML}

</div>

<div class="footer">

#${issue.id} by ${issue.author}

<br>

${issue.createdAt}

</div>

`

card.onclick=()=>openModal(issue)

container.appendChild(card)

})

}

/* modal */

function openModal(issue){

document.getElementById("modal").style.display="flex"

document.getElementById("modalTitle").innerText=issue.title
document.getElementById("modalDesc").innerText=issue.description
document.getElementById("modalAuthor").innerText=issue.author
document.getElementById("modalPriority").innerText=issue.priority

}

function closeModal(){
document.getElementById("modal").style.display="none"
}

/* active tab */

function setActive(id){

document.querySelectorAll(".tabs button").forEach(btn=>{
btn.classList.remove("active")
})

document.getElementById(id).classList.add("active")

}

/* search */

async function searchIssue(){

const text=document.getElementById("searchInput").value

const res = await fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${text}`)

const data = await res.json()

displayIssues(data.data)

}

loadIssues()