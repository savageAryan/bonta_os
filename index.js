const windowbar = document.querySelector(".window-bar")
let offsety = 0
let offsetx = 0
let zup = 10
let activewin = null
let focusedwin = null
let windowdrag = false
document.addEventListener("mousedown",(e)=>{
    const bar = e.target.closest(".window-bar")
    if(bar){
        console.log("mouse")
        windowdrag = true
        activewin = bar.closest(".window")
        focuswindow(activewin)
        offsetx = e.clientX - activewin.offsetLeft
        offsety = e.clientY - activewin.offsetTop
        return
    }
    const topwin = e.target.closest(".window")
    if(topwin){
        focuswindow(topwin)
        return
    }
    
})
function focuswindow(win){
    if (!win)return
    focusedwin = win
    win.style.zIndex = ++zup
    console.log("added at top")
}
document.addEventListener('mousemove',(e)=>{
    
    if(!windowdrag)return
    if(!activewin)return
    
    activewin.style.left = (e.clientX - offsetx) + "px"
    activewin.style.top = (e.clientY - offsety) + "px"
})
document.addEventListener("mouseup",()=>{
    if(!windowdrag)return
    activewin = null
    windowdrag = false
})
document.addEventListener("mouseleave",()=>{
    if(!windowdrag)return
    activewin = null
    windowdrag = false
})
document.addEventListener("keydown",(e)=>{
    if((e.ctrlKey|| e.metaKey)&& e.key.toLowerCase() === "s") {
        e.preventDefault()
        console.log("saved")
        if(!focusedwin||!document.body.contains(focusedwin))return
        if(!focusedwin.querySelector(".notepad-textarea"))return
        const savetext = focusedwin.querySelector(".notepad-textarea").value
        localStorage.setItem("savedtext", savetext)
    }
})
const windowcross = document.querySelector(".windowcross")
document.addEventListener("click",(e)=>{
   const cross = e.target.closest(".windowcross")
   if(cross){
        cross.closest(".window").remove()
        return
   }
   const savebutton =e.target.closest(".savebutton")
   const loadbutton = e.target.closest(".loadbutton")
   
   if(savebutton){
        
        
        
   }
   if(loadbutton){
        const text = localStorage.getItem("savedtext")
        const win = loadbutton.closest(".window")
        if(text){
            win.querySelector(".notepad-textarea").value = text
            console.log(text)
            return
        }
   }
})

const taskbaricon = document.querySelector(".taskbar-icons")
const wintemplate = document.getElementById("wintemplate")
const notepadtem = document.getElementById("notepad")
taskbaricon.addEventListener("click",()=>{
    const clone_window = wintemplate.content.cloneNode(true)
    
    const clone_notepad = notepadtem.content.cloneNode(true)
    const window = clone_window.querySelector(".window")
    const window_name = clone_window.querySelector(".window-bar h1")
    window_name.textContent = taskbaricon.dataset.name
    console.log(clone_window.querySelector(".window-bar h1"))
    console.log(taskbaricon.dataset.name)
    console.log(window_name)
    window.appendChild(clone_notepad)
    document.body.appendChild(window)
})