const os_window = document.querySelector(".window")
document.addEventListener('mousemove',(Event)=>{
    const mousex = Event.clientX
    const mousey = Event.clientY
})
let offsety = 0
let offsetx = 0
let windowdrag = false
os_window.addEventListener("mousedown",(e)=>{
    console.log("mouse")
    windowdrag = true
    offsetx = e.clientX - os_window.offsetLeft
    offsety = e.clientY - os_window.offsetTop
})
os_window.addEventListener('mousemove',(e)=>{
    console.log("moving")
    if(!windowdrag)return
    os_window.style.left = (e.clientX - offsetx) + "px"
    os_window.style.top = (e.clientY - offsety) + "px"
    
})
os_window.addEventListener("mouseup",()=>{
    console.log("up")
    windowdrag = false
})