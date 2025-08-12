const video = document.getElementById('video');
const videoThumbnail = document.getElementById('video-thumbnail');

const playpause = document.getElementById('pause-play');
const frwd = document.getElementById('skipplus-10');
const bkwrd = document.getElementById('skipminus-10');
const volume = document.getElementById('volume');
const mutebtn = document.getElementById('mute');

const videoContainer = document.querySelector('.videoplayer');
const controls = document.querySelector('.controllers');
const progressBar = document.getElementById('progress-bar');
const playbackline = document.querySelector('.playbackline');


const currentTimeRef = document.getElementById('current-time');
const maxDuration = document.getElementById('max-duration');
const fullscreenBtn = document.getElementById('fullscreen-btn');

playpause.addEventListener("click",function(){
    if(video.paused){
        videoThumbnail.style.display="none";
        video.play();
        playpause.innerHTML=' <i class="fa-solid fa-pause"></i>';
    }
    else{
        video.pause();
        playpause.innerHTML=' <i class="fa-solid fa-play"></i>';
    }
})
isplaying=false;
function toggleplay(){
    if(isplaying){
        video.pause();
        playpause.innerHTML=' <i class="fa-solid fa-play"></i>';

    }
    else{
        video.play();
        playpause.innerHTML=' <i class="fa-solid fa-pause"></i>';

    }
    isplaying=!isplaying;
}
document.addEventListener("keydown",(e)=>{
    if(e.key==32||e.key==' '){
        e.preventDefault();
        toggleplay();
    }
})
video.addEventListener("play",function(){
    isplaying=true;
})
video.addEventListener('pause',function(){
    isplaying=false;
})
video.addEventListener('ended',function(){
    playpause.innerHTML=  '<i class="fa-solid fa-play"></i>';
    thumbnail();
    progressBar.style.width=0+'%';
})
frwd.addEventListener('click',function(){
    video.currentTime+=5;
})
bkwrd.addEventListener('click',function(){
    video.currentTime-=5;
})
mutebtn.addEventListener('click',function(e){
   
    if(video.muted){
        video.muted=false;
        volume.value=video.volume;
        mutebtn.innerHTML='<i class="fas fa-volume-up"></i>'
    }
    else{
        video.muted=true;
        volume.value=0;
        mutebtn.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';
    }
})
document.addEventListener("keydown",function(e){
    if(e.key=='m'||e.key=='M'){
        if(video.muted){
            video.muted=false;
            volume.value=video.volume;
            mutebtn.innerHTML='<i class="fas fa-volume-up"></i>'
        }
        else{
            video.muted=true;
            volume.value=0;
            mutebtn.innerHTML='<i class="fa-solid fa-volume-xmark"></i>';
        }
    }
})
volume.addEventListener('input',function(){
    video.volume=volume.value;
    if(video.volume==0){
        mutebtn.innerHTML='<i class="fa-solid fa-volume-xmark"></i>'
    }
    else{
       
        mutebtn.innerHTML='<i class="fas fa-volume-up"></i>'
    }
})
videoContainer.addEventListener('mouseenter',function(){
    controls.style.opacity=1;
})
videoContainer.addEventListener('mouseleave',function(){
    if(video.paused){
        return;
    }
    controls.style.opacity=0;
})
video.addEventListener("timeupdate",function(){
    const current=video.currentTime;
    const duration=video.duration;
    const percentage=(current/duration)*100;
    progressBar.style.width=percentage+'%';
})
function thumbnail(){
    videoThumbnail.style.display='block';
}
const timeFormater=(time)=>{
    let minute=Math.floor(time/60);
    minute=minute<10?'0'+minute:minute;
    let second=Math.floor(time%60);
    second=second<10?'0'+second:second;
    return `${minute}:${second}`;
}
setInterval(()=>{
    currentTimeRef.innerHTML=timeFormater(video.currentTime);
    maxDuration.innerHTML=timeFormater(video.duration);
},1000)
playbackline.addEventListener("click", (e) => {
    let timelineWidth = playbackline.clientWidth;
    video.currentTime = (e.offsetX / timelineWidth) * video.duration;
})
function updateVolumeBackground() {
    const value = (volume.value - volume.min) / (volume.max - volume.min) * 100;

    volume.style.setProperty('--value', `${value}%`)
}

volume.addEventListener('input', updateVolumeBackground);

updateVolumeBackground();
fullscreenBtn.addEventListener('click',()=>{
    if(!document.fullscreenElement){
        videoContainer.requestFullscreen().catch((err) => {
            alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
        })
        fullscreenBtn.innerHTML = ' <i class="fa-solid fa-compress"></i>'
    }
    else{
        document.exitFullscreen();
        fullscreenBtn.innerHTML = ' <i class="fa-solid fa-expand"></i>'

    }
})
