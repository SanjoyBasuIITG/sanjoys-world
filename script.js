// 34 Songs Playlist Data
const songsList = [
    {
        "id": "song-001",
        "title": "Chuttamalle (From \"Devara Part 1\")",
        "artist": "Shilpa Rao, Anirudh Ravichander",
        "videoId": "GWNrPJyRTcA",
        "cover": "https://img.youtube.com/vi/GWNrPJyRTcA/hqdefault.jpg"
    },
    {
        "id": "song-002",
        "title": "Manike Mage Hithe",
        "artist": "Yohani, Chamath Sangeeth, Satheeshan",
        "videoId": "PgCliOxl41o",
        "cover": "https://img.youtube.com/vi/PgCliOxl41o/hqdefault.jpg"
    },
    {
        "id": "song-003",
        "title": "Buddhu Sa Mann",
        "artist": "Amaal Mallik, Armaan Malik",
        "videoId": "Zo4WsI14s3g",
        "cover": "https://img.youtube.com/vi/Zo4WsI14s3g/hqdefault.jpg"
    },
    {
        "id": "song-004",
        "title": "Chammak Challo",
        "artist": "Akon, Hamsika Iyer, Vishal-Shekhar",
        "videoId": "oAVhUAaVCVQ",
        "cover": "https://img.youtube.com/vi/oAVhUAaVCVQ/hqdefault.jpg"
    },
    {
        "id": "song-005",
        "title": "Why This Kolaveri Di?",
        "artist": "Dhanush, Anirudh Ravichander",
        "videoId": "YR12Z8f1Dh8",
        "cover": "https://img.youtube.com/vi/YR12Z8f1Dh8/hqdefault.jpg"
    },
    {
        "id": "song-006",
        "title": "Senorita",
        "artist": "Farhan Akhtar, Hrithik Roshan, Abhay Deol",
        "videoId": "yDv0WSgXJVg",
        "cover": "https://img.youtube.com/vi/yDv0WSgXJVg/hqdefault.jpg"
    },
    {
        "id": "song-007",
        "title": "Ainvayi Ainvayi",
        "artist": "Salim-Sulaiman, Sunidhi Chauhan",
        "videoId": "pElk1ShPrcE",
        "cover": "https://img.youtube.com/vi/pElk1ShPrcE/hqdefault.jpg"
    },
    {
        "id": "song-008",
        "title": "Balam Pichkari",
        "artist": "Vishal Dadlani, Shalmali Kholgade",
        "videoId": "0WtRNGubWGA",
        "cover": "https://img.youtube.com/vi/0WtRNGubWGA/hqdefault.jpg"
    },
    {
        "id": "song-009",
        "title": "Roobaroo",
        "artist": "A. R. Rahman, Naresh Iyer",
        "videoId": "8kMv5ssr6Dw",
        "cover": "https://img.youtube.com/vi/8kMv5ssr6Dw/hqdefault.jpg"
    },
    {
        "id": "song-010",
        "title": "Dil Dhadakne Do",
        "artist": "Joi Barua, Suraj Jagan",
        "videoId": "PyTaSNvflM0",
        "cover": "https://img.youtube.com/vi/PyTaSNvflM0/hqdefault.jpg"
    },
    {
        "id": "song-011",
        "title": "Badtameez Dil",
        "artist": "Benny Dayal, Shefali Alvares",
        "videoId": "II2EO3Nw4m0",
        "cover": "https://img.youtube.com/vi/II2EO3Nw4m0/hqdefault.jpg"
    },
    {
        "id": "song-012",
        "title": "Aayi Nai (From \"Stree 2\")",
        "artist": "Sachin-Jigar, Pawan Singh, Simran Choudhary",
        "videoId": "nFgsBxw-zWQ",
        "cover": "https://img.youtube.com/vi/nFgsBxw-zWQ/hqdefault.jpg"
    },
    {
        "id": "song-013",
        "title": "Tumhe Jo Maine Dekha",
        "artist": "Abhijeet, Shreya Ghoshal",
        "videoId": "84TjXsRHf6Q",
        "cover": "https://img.youtube.com/vi/84TjXsRHf6Q/hqdefault.jpg"
    },
    {
        "id": "song-014",
        "title": "Kukkad",
        "artist": "Vishal-Shekhar, Shahid Mallya, Nisha Mascarenhas",
        "videoId": "1Na8nKEUjYI",
        "cover": "https://img.youtube.com/vi/1Na8nKEUjYI/hqdefault.jpg"
    },
    {
        "id": "song-015",
        "title": "Gallan Goodiyaan",
        "artist": "Yashita Sharma, Farhan Akhtar, Shankar Mahadevan",
        "videoId": "jCEdTq3j-0U",
        "cover": "https://img.youtube.com/vi/jCEdTq3j-0U/hqdefault.jpg"
    },
    {
        "id": "song-016",
        "title": "Sau Aasmaan",
        "artist": "Armaan Malik, Neeti Mohan",
        "videoId": "qQhSr0kDVFw",
        "cover": "https://img.youtube.com/vi/qQhSr0kDVFw/hqdefault.jpg"
    },
    {
        "id": "song-017",
        "title": "Nachde Ne Saare",
        "artist": "Jasleen Royal, Harshdeep Kaur, Siddharth Mahadevan",
        "videoId": "vP_KFm4ho6M",
        "cover": "https://img.youtube.com/vi/vP_KFm4ho6M/hqdefault.jpg"
    },
    {
        "id": "song-018",
        "title": "Tum Hi Ho Bandhu",
        "artist": "Pritam, Neeraj Shridhar, Kavita Seth",
        "videoId": "o1RducJbUdc",
        "cover": "https://img.youtube.com/vi/o1RducJbUdc/hqdefault.jpg"
    },
    {
        "id": "song-019",
        "title": "Allah Hafiz",
        "artist": "Pritam, K.K.",
        "videoId": "np5bNTK37Ic",
        "cover": "https://img.youtube.com/vi/np5bNTK37Ic/hqdefault.jpg"
    },
    {
        "id": "song-020",
        "title": "Bhool Bhulaiyaa",
        "artist": "Pritam, Neeraj Shridhar",
        "videoId": "B9_nql5xBFo",
        "cover": "https://img.youtube.com/vi/B9_nql5xBFo/hqdefault.jpg"
    },
    {
        "id": "song-021",
        "title": "Pee Loon",
        "artist": "Pritam, Mohit Chauhan",
        "videoId": "Nbr_KJT0TIc",
        "cover": "https://img.youtube.com/vi/Nbr_KJT0TIc/hqdefault.jpg"
    },
    {
        "id": "song-022",
        "title": "Tere Naina",
        "artist": "Shankar-Ehsaan-Loy, Shafqat Amanat Ali",
        "videoId": "aEq4fx_C7Tg",
        "cover": "https://img.youtube.com/vi/aEq4fx_C7Tg/hqdefault.jpg"
    },
    {
        "id": "song-023",
        "title": "Chaiyya Chaiyya",
        "artist": "Sukhwinder Singh, Sapna Awasthi",
        "videoId": "9MX-QejdVaQ",
        "cover": "https://img.youtube.com/vi/9MX-QejdVaQ/hqdefault.jpg"
    },
    {
        "id": "song-024",
        "title": "Te Amo (Duet)",
        "artist": "Pritam, Ash King, Sunidhi Chauhan",
        "videoId": "3N3n23loy24",
        "cover": "https://img.youtube.com/vi/3N3n23loy24/hqdefault.jpg"
    },
    {
        "id": "song-025",
        "title": "Saadi Galli Aaja",
        "artist": "Ayushmann Khurrana, Neeti Mohan",
        "videoId": "kut3TKQFO0w",
        "cover": "https://img.youtube.com/vi/kut3TKQFO0w/hqdefault.jpg"
    },
    {
        "id": "song-026",
        "title": "Raanjhanaa",
        "artist": "A. R. Rahman, Jaswinder Singh, Shiraz Uppal",
        "videoId": "75o1iC1OSrE",
        "cover": "https://img.youtube.com/vi/75o1iC1OSrE/hqdefault.jpg"
    },
    {
        "id": "song-027",
        "title": "Tum Mile",
        "artist": "Pritam, Neeraj Shridhar",
        "videoId": "odVptmgIcD0",
        "cover": "https://img.youtube.com/vi/odVptmgIcD0/hqdefault.jpg"
    },
    {
        "id": "song-028",
        "title": "Chor Bazaari",
        "artist": "Pritam, Neeraj Shridhar, Sunidhi Chauhan",
        "videoId": "sDne5fEsxec",
        "cover": "https://img.youtube.com/vi/sDne5fEsxec/hqdefault.jpg"
    },
    {
        "id": "song-029",
        "title": "London Thumakda",
        "artist": "Labh Janjua, Sonu Kakkar, Neha Kakkar",
        "videoId": "udra3Mfw2oo",
        "cover": "https://img.youtube.com/vi/udra3Mfw2oo/hqdefault.jpg"
    },
    {
        "id": "song-030",
        "title": "Shubhaarambh",
        "artist": "Amit Trivedi, Shruti Pathak, Divya Kumar",
        "videoId": "Gx_Rqsq1DIw",
        "cover": "https://img.youtube.com/vi/Gx_Rqsq1DIw/hqdefault.jpg"
    },
    {
        "id": "song-031",
        "title": "Prem Ki Naiyya",
        "artist": "Pritam, Neeraj Shridhar, Suzanne D'Mello",
        "videoId": "J3Ux5TQ4oUc",
        "cover": "https://img.youtube.com/vi/J3Ux5TQ4oUc/hqdefault.jpg"
    },
    {
        "id": "song-032",
        "title": "Nasha (Equals Sessions)",
        "artist": "Faridkot, Amar Jalal",
        "videoId": "YEt23lSMR8o",
        "cover": "https://img.youtube.com/vi/YEt23lSMR8o/hqdefault.jpg"
    },
    {
        "id": "song-033",
        "title": "Meri Jaan",
        "artist": "Sanjay Leela Bhansali, Neeti Mohan",
        "videoId": "RPFkaHG2ONA",
        "cover": "https://img.youtube.com/vi/RPFkaHG2ONA/hqdefault.jpg"
    },
    {
        "id": "song-034",
        "title": "Haareya",
        "artist": "Sachin-Jigar, Arijit Singh, Priya Saraiya",
        "videoId": "TyMUY2CDrjc",
        "cover": "https://img.youtube.com/vi/TyMUY2CDrjc/hqdefault.jpg"
    }
];

let player;
let currentIndex = 0;
let isPlaying = false;
let updateTimer = null;

// YouTube IFrame API Callback
function onYouTubeIframeAPIReady() {
    player = new YT.Player('youtube-player', {
        height: '0',
        width: '0',
        videoId: songsList[0].videoId,
        playerVars: {
            'autoplay': 0,
            'controls': 0,
            'disablekb': 1,
            'fs': 0,
            'rel': 0
        },
        events: {
            'onReady': onPlayerReady,
            'onStateChange': onPlayerStateChange
        }
    });
}

function onPlayerReady(event) {
    console.log("Audio Engine Ready!");
    renderPlaylist();
    loadSong(0, false);
}

function onPlayerStateChange(event) {
    // YT.PlayerState.ENDED = 0
    if (event.data === 0) {
        nextSong();
    }
    // YT.PlayerState.PLAYING = 1
    if (event.data === 1) {
        isPlaying = true;
        updatePlayerUIState(true);
        startProgressLoop();
    }
    // YT.PlayerState.PAUSED = 2
    if (event.data === 2) {
        isPlaying = false;
        updatePlayerUIState(false);
        stopProgressLoop();
    }
}

function loadSong(index, autoPlay = true) {
    currentIndex = index;
    const song = songsList[index];

    document.getElementById('player-title').textContent = song.title;
    document.getElementById('player-artist').textContent = song.artist;
    document.getElementById('player-cover').src = song.cover;

    // Highlight active song in playlist
    const trackItems = document.querySelectorAll('.track-item');
    trackItems.forEach((item, idx) => {
        if (idx === index) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            item.classList.remove('active');
        }
    });

    if (player && player.loadVideoById) {
        if (autoPlay) {
            player.loadVideoById(song.videoId);
            isPlaying = true;
            updatePlayerUIState(true);
        } else {
            player.cueVideoById(song.videoId);
        }
    }
}

function togglePlay() {
    if (!player) return;
    if (isPlaying) {
        player.pauseVideo();
    } else {
        player.playVideo();
    }
}

function nextSong() {
    currentIndex = (currentIndex + 1) % songsList.length;
    loadSong(currentIndex, true);
}

function prevSong() {
    currentIndex = (currentIndex - 1 + songsList.length) % songsList.length;
    loadSong(currentIndex, true);
}

function updatePlayerUIState(playing) {
    const iconPlay = document.getElementById('icon-play');
    const iconPause = document.getElementById('icon-pause');
    const playingWave = document.getElementById('playing-wave');

    if (playing) {
        if (iconPlay) iconPlay.style.display = 'none';
        if (iconPause) iconPause.style.display = 'block';
        if (playingWave) playingWave.classList.add('active');
    } else {
        if (iconPlay) iconPlay.style.display = 'block';
        if (iconPause) iconPause.style.display = 'none';
        if (playingWave) playingWave.classList.remove('active');
    }
}

function formatTime(seconds) {
    if (isNaN(seconds) || seconds === null) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function startProgressLoop() {
    stopProgressLoop();
    updateTimer = setInterval(() => {
        if (player && player.getCurrentTime && player.getDuration) {
            const current = player.getCurrentTime() || 0;
            const duration = player.getDuration() || 0;

            const curTimeElem = document.getElementById('current-time');
            const durTimeElem = document.getElementById('total-duration');
            const progressBar = document.getElementById('progress-bar');

            if (curTimeElem) curTimeElem.textContent = formatTime(current);
            if (durTimeElem) durTimeElem.textContent = formatTime(duration);

            if (progressBar && duration > 0) {
                progressBar.value = (current / duration) * 100;
            }
        }
    }, 500);
}

function stopProgressLoop() {
    if (updateTimer) clearInterval(updateTimer);
}

function renderPlaylist() {
    const playlistUl = document.getElementById('playlist-ul');
    if (!playlistUl) return;

    playlistUl.innerHTML = '';
    songsList.forEach((song, idx) => {
        const li = document.createElement('li');
        li.className = `track-item ${idx === currentIndex ? 'active' : ''}`;
        li.innerHTML = `
            <span class="track-num">${idx + 1}</span>
            <img src="${song.cover}" class="track-thumb" alt="thumb">
            <div class="track-info">
                <div class="track-name">${song.title}</div>
                <div class="track-sub">${song.artist}</div>
            </div>
        `;
        li.addEventListener('click', () => {
            loadSong(idx, true);
        });
        playlistUl.appendChild(li);
    });
}

// DOM Content Loaded & Clock / Background Logic
document.addEventListener('DOMContentLoaded', () => {
    const clockElement = document.getElementById('clock');
    const greetingElement = document.getElementById('greeting');
    
    const bgLayers = {
        midnight: document.getElementById('bg-midnight'),
        earlyMorning: document.getElementById('bg-early-morning'),
        morning: document.getElementById('bg-morning'),
        afternoon: document.getElementById('bg-afternoon'),
        evening: document.getElementById('bg-evening'),
        night: document.getElementById('bg-night')
    };

    let currentSlot = '';

    function updateTimeAndBackground() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (clockElement) clockElement.textContent = timeString;

        let newSlot = '';
        let greetingText = '';

        if (hours >= 0 && hours < 4) {
            newSlot = 'midnight';
            greetingText = "Sleeping peacefully... Zzz 🌙";
        } else if (hours >= 4 && hours < 7) {
            newSlot = 'earlyMorning';
            greetingText = "Early dawn. Catching the last bit of sleep 🌅";
        } else if (hours >= 7 && hours < 12) {
            newSlot = 'morning';
            greetingText = "Good morning! Actively studying 📚";
        } else if (hours >= 12 && hours < 16) {
            newSlot = 'afternoon';
            greetingText = "Good afternoon! Focused on a write-up 💻";
        } else if (hours >= 16 && hours < 19) {
            newSlot = 'evening';
            greetingText = "Golden hour. Relaxing and reading 📖";
        } else {
            newSlot = 'night';
            greetingText = "Good night! Studying under the lamp 💡";
        }

        if (newSlot !== currentSlot) {
            Object.values(bgLayers).forEach(layer => {
                if (layer) layer.classList.remove('active');
            });
            
            if (bgLayers[newSlot]) {
                bgLayers[newSlot].classList.add('active');
            }
            
            if (greetingElement) greetingElement.textContent = greetingText;
            currentSlot = newSlot;
        }
    }

    updateTimeAndBackground();
    setInterval(updateTimeAndBackground, 1000);

    // Controls Event Listeners
    const btnPlay = document.getElementById('btn-play');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const progressBar = document.getElementById('progress-bar');
    const volumeSlider = document.getElementById('volume-slider');
    const btnMute = document.getElementById('btn-mute');

    if (btnPlay) btnPlay.addEventListener('click', togglePlay);
    if (btnPrev) btnPrev.addEventListener('click', prevSong);
    if (btnNext) btnNext.addEventListener('click', nextSong);

    if (progressBar) {
        progressBar.addEventListener('input', (e) => {
            if (player && player.getDuration) {
                const pct = e.target.value;
                const seekSec = (pct / 100) * player.getDuration();
                player.seekTo(seekSec, true);
            }
        });
    }

    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            if (player && player.setVolume) {
                player.setVolume(e.target.value);
            }
        });
    }

    if (btnMute) {
        btnMute.addEventListener('click', () => {
            if (player && player.isMuted) {
                if (player.isMuted()) {
                    player.unMute();
                } else {
                    player.mute();
                }
            }
        });
    }
});
