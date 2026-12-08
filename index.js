const os_window = document.querySelector(".window")
const windowbar = document.getElementById("window-bar")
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
    console.log("moving")
})
windowbar.addEventListener("mouseup",()=>{
    if(!windowdrag)return
    console.log("up")
    windowdrag = false
})
windowbar.addEventListener("mouseleave",()=>{
    if(!windowdrag)return
    windowdrag = false
    console.log("left")
})