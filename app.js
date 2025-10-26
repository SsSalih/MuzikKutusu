const container = document.querySelector(".container");
const image = document.querySelector("#music-image");
const title = document.querySelector("#music-details .title");
const singer = document.querySelector("#music-details .singer");
const prev = document.querySelector("#controls #prev");
const play = document.querySelector("#controls #play");
const next = document.querySelector("#controls #next");
const duration = document.querySelector("#duration");
const currentTime = document.querySelector("#current-time");
const progresBar = document.querySelector("#progress-bar");
const volume = document.querySelector("#volume");
const volumeBar = document.querySelector("#volume-bar");
const ul = document.querySelector("ul");
const collapse = document.querySelector("collapse-show");


const player = new MusicPlayer(musicList);

window.addEventListener("load", () => {
    let music = player.getMusic();
    displayMusic(music);
    displayMusicList(player.musicList);
    isPlayingNow();
});

function displayMusic(music) {
    title.innerText = music.getName();
    singer.innerText = music.singer;
    image.src = "img/" + music.img;
    audio.src = "mp3/" + music.file;
}

play.addEventListener("click", () => {
    const isMusicPlay = container.classList.contains("playing");
    isMusicPlay ? pauseMusic() : playMusic();
    
    
});

function pauseMusic(){
    container.classList.remove("playing");
    play.querySelector("i").classList ="fa-solid fa-play"
    audio.pause();
}


function playMusic(){
    container.classList.add("playing")
    play.querySelector("i").classList ="fa-solid fa-pause"
    audio.play();
}

prev.addEventListener("click", () =>{
    prevMusic();
});

function prevMusic(){
    player.prev();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
}

next.addEventListener("click", () =>{
    nextMusic();
});

function nextMusic(){
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
}

const calculateTime = (toplamsaniye) => {
    const dakika =Math.floor(toplamsaniye/60);
    const saniye =Math.floor(toplamsaniye%60);
    const güncelasniye = saniye <10 ? `0${saniye}` : `${saniye}`;
    const sonuc=`${dakika}:${güncelasniye}`;
    return sonuc;
} 

audio.addEventListener("loadedmetadata", () => {
    duration.textContent=calculateTime(audio.duration);
    progresBar.max = Math.floor(audio.duration);
});

audio.addEventListener("timeupdate", () => {
    progresBar.value = Math.floor(audio.currentTime);
    currentTime.textContent = calculateTime(progresBar.value);
});

progresBar.addEventListener("input", () => {
    currentTime.textContent=calculateTime(progresBar.value);
    audio.currentTime = progresBar.value;
});

let sesDurumu ="sesli"

volumeBar.addEventListener("input", (e) => {
    const value= e.target.value;
    audio.volume = value / 100;

    if(audio.volume == 0){
        audio.muted = true;
    sesDurumu= "sessiz"
    volume.classList = "fa-solid fa-volume-xmark"
    volumeBar.value=0;
    }

    else if(audio.volume>0 && audio.volume<0.5){
    audio.muted = false;
    sesDurumu= "sesli"
    volume.classList = "fa-solid fa-volume-low"
    
    }

    else{
        audio.muted = false;
    sesDurumu= "sesli"
    volume.classList = "fa-solid fa-volume-high"
    
    }
});


volume.addEventListener("click", () => {
if(sesDurumu === "sesli"){
    audio.muted = true;
    sesDurumu= "sessiz"
    volume.classList = "fa-solid fa-volume-xmark"
    volumeBar.value=0;
}

else{
    audio.muted = false;
    sesDurumu= "sesli"
    volume.classList = "fa-solid fa-volume-high"
    volumeBar.value=50;
    
}
});

const displayMusicList = (list) => {
    for(let i=0 ; i < list.length; i++){

        let liTag=`
             <li li-index='${i}' onclick="selectedMusic(this)" class="list-group-item d-flex justify-content-between align-items-center">
                <span>${list[i].getName()}</span>
                <span id="music-${i}" class="badege bg-primary rounded-pill"></span>
                <audio class="music-${i}" src"mp3/${list[i].file}"></audio>
            </li>
            `;
            
            ul.insertAdjacentHTML("beforeend", liTag);

            let liAudioDuration = ul.querySelector(`#music-${i}`)
            let liAudioTag = ul.querySelector(`.music-${i}`)

            liAudioTag.addEventListener("loadeddata", () => {
                liAudioDuration.innerText = calculateTime(liAudioTag.duration);
                console.log(liAudioTag.duration)
                
            });
        }
}

const selectedMusic= (li)=> {  
    player.index = li.getAttribute("li-index");
    displayMusic(player.getMusic());
    playMusic();
    isPlayingNow();
};

const isPlayingNow = ()=> {
    for (let li of ul.querySelectorAll("li")){
        if(li.classList.contains("playing")){
            li.classList.remove("playing");
        }

        if(li.getAttribute("li-index") ==player.index){
            li.classList.add("playing");
    }
}};

audio.addEventListener("ended", () => {
    nextMusic();
});

collapse.addEventListener("click", () => {
    collapse.classList.add("show");
    collapse.classList.add("style");
});