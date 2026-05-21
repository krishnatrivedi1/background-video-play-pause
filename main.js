const btn = document.querySelector(".btn")
const icon = document.querySelector(".fa-solid")
const video = document.querySelector(".video")

btn.addEventListener("click" , () => {
    if(btn.classList.contains("pause")){
        btn.classList.remove("pause")
        // video.play()
        video.pause()
    }else{
        btn.classList.add("pause")
        // video.pause()
        video.play()
    }

   if(icon.classList.contains("fa-play")){
    icon.classList.remove("fa-play")
    icon.classList.add("fa-pause")
   }else{
    icon.classList.remove("fa-pause")
    icon.classList.add("fa-play")
   }
})

