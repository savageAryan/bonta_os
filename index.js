const os_window = document.querySelector(".window")
const windowbar = document.querySelector(".window-bar")
let offsety = 0
let offsetx = 0
let windowdrag = false
windowbar.addEventListener("mousedown",(e)=>{
    console.log("mouse")
    windowdrag = true
    offsetx = e.clientX - os_window.offsetLeft
    offsety = e.clientY - os_window.offsetTop
})
windowbar.addEventListener('mousemove',(e)=>{
    
    if(!windowdrag)return
    os_window.style.left = (e.clientX - offsetx) + "px"
    os_window.style.top = (e.clientY - offsety) + "px"
})
windowbar.addEventListener("mouseup",()=>{
    if(!windowdrag)return
    windowdrag = false
})
windowbar.addEventListener("mouseleave",()=>{
    if(!windowdrag)return
    windowdrag = false
})

const windowcross = document.querySelector(".windowcross")
windowcross.addEventListener("click",()=>{
    windowcross.closest(".window").remove()
})
const taskbaricon = document.querySelector(".taskbar-icons")
console.log(taskbaricon)
const wintemplate = document.getElementById("wintemplate")
taskbaricon.addEventListener("click",()=>{
    console.log("clic")
    const clone_window = wintemplate.content.cloneNode(true)
    document.body.appendChild(clone_window)
})