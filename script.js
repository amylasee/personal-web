const music = document.getElementById('music');
const art = document.getElementById('art');
const programming = document.getElementById('programming');
const social = document.getElementById('social');
const content = document.querySelector('.content');
//Start of bullshit
music.addEventListener("click", () => {
    content.classList.toggle("slideOut")   
    setTimeout(() => {
    content.innerHTML = `<h1 style="color: rgb(41, 41, 52);">My music projects</h1> <p style="text-align: left; color: rgb(41, 41, 52);">I started making music in 2024. <br> Throughout these years I've made many songs and tracks, which you can read more about by clicking on each link down below!</p> <p style="color: rgb(41, 41, 52);">2026:</p> <a style="font-size: 30px;" href="https://aquariumofregret.com/" target = "_blank">[Aquarium of Regret]</a> <br> <a style="font-size: 30px;" onclick="javascript:lo();">[Lỡ.]</a> <br> <a style="font-size: 30px;" onclick="javascript:othermusic();">[Other music]</a> <p>2025:</p> <a style="font-size: 30px;" onclick="javascript:anomaly();">[Anomaly]</a> <br> <a style="font-size: 30px;" onclick="javascript:sca();">[Self-Centered Altruism]</a> <br> <a style="font-size: 30px;" onclick="javascript:athazagoraphobia();">[Athazagoraphobia]</a> <p>2024:</p> <a style="font-size: 30px;" onclick="javascript:song();">[Song I made instead of..]</a> <br> <a style="font-size: 30px;" onclick="javascript:comparison();">[Comparison]</a> <br> <a style="font-size: 30px;" onclick="javascript:elitism();">[Elitism/What's the point if..]</a>`;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
})

function musicpage() {
    content.classList.toggle("slideOut")   
    setTimeout(() => {
    content.innerHTML = `<h1 style="color: rgb(41, 41, 52);">My music projects</h1> <p style="text-align: left; color: rgb(41, 41, 52);">I started making music in 2024. <br> Throughout these years I've made many songs and tracks, which you can read more about by clicking on each link down below!</p> <p style="color: rgb(41, 41, 52);">2026:</p> <a style="font-size: 30px;" href="https://aquariumofregret.com/" target = "_blank">[Aquarium of Regret]</a> <br> <a style="font-size: 30px;" onclick="javascript:lo();">[Lỡ.]</a> <br> <a style="font-size: 30px;" onclick="javascript:othermusic();">[Other music]</a> <p>2025:</p> <a style="font-size: 30px;" onclick="javascript:anomaly();">[Anomaly]</a> <br> <a style="font-size: 30px;" onclick="javascript:sca();">[Self-Centered Altruism]</a> <br> <a style="font-size: 30px;" onclick="javascript:athazagoraphobia();">[Athazagoraphobia]</a> <p>2024:</p> <a style="font-size: 30px;" onclick="javascript:song();">[Song I made instead of..]</a> <br> <a style="font-size: 30px;" onclick="javascript:comparison();">[Comparison]</a> <br> <a style="font-size: 30px;" onclick="javascript:elitism();">[Elitism/What's the point if..]</a>`;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

//2026
function lo() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Lỡ.</h1><p>Lỡ. is a song that was made in collaboration with my friends <a href= "https://www.instagram.com/izmi_raizli/" target = "_blank">tuism/raiz-Li</a>, codydacod and edited by <a href= "https://www.instagram.com/_huydangtran/" target = "_blank">huydangtran</a></p> <iframe width="560" height="315" src="https://www.youtube.com/embed/Ggi7grqnvB4?si=tWPM4kE3Wf3i5E5m" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;"> This project was actually started on June of 2024. <br> The main challenge at the time was vocal mixing (since I was still a newbie to music production as a whole). Back in the day I had no idea what an eq was even. The song itself had to go through various revisions before being pushed into unfinished hell as 2025 came. Towards the end of 2025, I felt like I still wanted to put it out there, so I released a demo version for the time being.</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/0bEw8VTcIhE?si=JVjkPtx11OsItjc2" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;"> Plans to revive the project weren't out of the question. On December of 2026, we decided to redo the entire song from scratch (well not necessarily.. apparently back then I had backed up the original flp to Google Drive by some miracle, though it was mostly broken) <br> Even the second attempt of making this song took longer than anticipated. However, thankfully by then I finally had some idea of how to work with vocals. This song stayed in my head for a while after 2026 new year's day. As lunar new year approached, I decided that I wanted to make a full music video for the song, as I felt like it was nice to accompany that 2 year proccess with something more special.</p> <img src="images/losketch.png" width = 480 height = 270> <img src="images/loscene1.png" width = 402 height = 282.5> <img src="images/locolorpallette.png" width = 412.5 height = 207.5> <p style="text-align: left;"> I then asked my friend <a href= "https://www.instagram.com/_huydangtran/" target = "_blank">huydangtran</a> for assistance in typography, and we made the music video.</p <br> <a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a>`;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

function othermusic() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Other music from 2026</h1> <p>Here are some of my standalone tracks of the year</p><p style="text-align: left;">Soundcloud remix collaborations with <a href= "https://soundcloud.com/aiko-wave" target = "_blank">aikowave</a>: </p><iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2333398538&color=%23585a6a&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"></iframe><div style="font-size: 10px; color: #cccccc;line-break: anywhere;word-break: normal;overflow: hidden;white-space: nowrap;text-overflow: ellipsis; font-family: Interstate,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Garuda,Verdana,Tahoma,sans-serif;font-weight: 100;"><a href="https://soundcloud.com/aiko-wave" title="Aiko Wave" target="_blank" style="color: #cccccc; text-decoration: none;">Aiko Wave</a> · <a href="https://soundcloud.com/aiko-wave/tuy_am" title="Túy Âm (Remix)" target="_blank" style="color: #cccccc; text-decoration: none;">Túy Âm (Remix)</a></div> <iframe width="100%" height="166" scrolling="no" frameborder="no" allow="autoplay; encrypted-media" src="https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/soundcloud%253Atracks%253A2387450922&color=%23b4acac&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"></iframe><div style="font-size: 10px; color: #cccccc;line-break: anywhere;word-break: normal;overflow: hidden;white-space: nowrap;text-overflow: ellipsis; font-family: Interstate,Lucida Grande,Lucida Sans Unicode,Lucida Sans,Garuda,Verdana,Tahoma,sans-serif;font-weight: 100;"><a href="https://soundcloud.com/amy-876703665" title="amylasee" target="_blank" style="color: #cccccc; text-decoration: none;">amylasee</a> · <a href="https://soundcloud.com/amy-876703665/you-2hollis-amylasee-x" title="you - 2hollis (amylasee x aikowave flip)" target="_blank" style="color: #cccccc; text-decoration: none;">you - 2hollis (amylasee x aikowave flip)</a></div> <p style="text-align: left;">Other releases:</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/jTUd8fb6AdQ?si=NibY6WbNThVFM6uj" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <iframe width="560" height="315" src="https://www.youtube.com/embed/fkFiclOb4OE?si=3hRvtR3NqX8jjAVm" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <iframe width="560" height="315" src="https://www.youtube.com/embed/jVE68RyJVY4?si=roCEcb_NP9RJo3yB" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p>A remix of Porter Robinson's "Musician"</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/Nx4PPjHn7LY?si=VXX5mOAUkOl7xZrP" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <iframe width="560" height="315" src="https://www.youtube.com/embed/BSlT2HNAH-Y?si=ZLmIk5LMlK4UUR1l" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <iframe width="560" height="315" src="https://www.youtube.com/embed/GXXKyNOkFGA?si=ivr3r_s5LOX-Nd11" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p>(..Also my favourite track I've made this year btw)</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/0nCsNtlov6A?si=AivOJVB1r46vidle" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <iframe width="560" height="315" src="https://www.youtube.com/embed/XdwSQ20wcvg?si=2UqDk6pIaYidJ76a" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <br> <p style="text-align: left;">Each release in 2026 took alot longer to pump out as it was a very busy year, especially in regards to my personal life.</p> <a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a>`;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}
//2025
function anomaly() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Anomaly (EP)</h1><p>Anomaly was a small music project that revolved around the edm genres complextro and electro.</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/O5aMj2UEiO8?si=ffyUi4ws1XxOdyKB" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;">Released 1st of November 2025, I believe this project is what defined the sound that I have now. At the time, I listened to alot of <a href= "https://www.youtube.com/@Glitch-Cat-Music" target = "_blank">Glitch Cat's music</a>, and I fell in love with the complextro genre in general. Initially I felt a bit hesistant to make such a edm-heavy EP (despite having made edm orientated tracks in the past), but I had fun creating regardless.</p> <p style="text-align: left;">The EP showcases 6 (7 if we count the bonus track in the youtube release) tracks. One thing that I experimented alot with while working on this project was sound design and making those breakdown segments. I will be for real - sound design is still not my strong suit, but it was good practice.</p> <img src="images/anomaly.png" width = 300 height = 300> <br> <a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a>`;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

function sca() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Self-Centered Altruism</h1><p>Self-Centered Altruism was my 2nd album of 2025. The album was supposed to be a continuation of Athazagoraphobia (a project I released around 5-6 months prior)</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/FDXPoTSpbNc?si=thBzD5Q4LzsJIr39" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;">I believe this album was my first ambitious project when it came to my music. I always felt as if I want my music projects to kind of go beyond wav files, so I thought I should start striving for this through my art.</p> <p style="text-align: left;">I intended on having original art for all 10 of the tracks released, but because of time constraints (I feel like I was very irresponsible with my album rollouts back in the day) I only managed to make illustrations for 5.</p> <img src="images/forsca.png" width = 640 height = 360> <p style="text-align: left;">Self-Centered Altruism was a way for me to convey contradicting thoughts that I have, which is why the illustrations feature 2 versions of my persona. The album name itself is contradicting, and took me a while to settle in on after going back and forth with what I wanted to call it. The first track (Escapism) and the last track (Alternate Ending - which is also a remix of the last song on Athazagoraphobia to refelct another perspective of its theme) kind of tie the entire album together into a metaphorical loop (escaping into an imaginary world where I had a different way of thinking about my future). Other than that, song up until Gerascophobia reflect my dream self, before slowly faltering into reality with tracks that reflect who I actually was. <br> I think this is where my style change initiated. I still return to SCA from time to time when I feel like I want to start another big project because among my works, it is probably one of my most innovative, even though I can pinpoint alot of flaws that it had. </p><a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a> `;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

function athazagoraphobia() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Athazagoraphobia</h1><p>My first album of 2025, also the basis of the trajectory of my music projects going onwards.</p> <p style="text-align: left;">I always pour my heart into the projects that I make, but I think this album was the first time I weaved a narrative into. I would say I tend to make elements of storytelling rather subtle when it comes to my music (aka I thrive on vagueposting), but it is definitely there.</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/NPek0YDWDvw?si=MqJ8i0QMOD67BChm" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;">In terms of music style, I think athazagoraphobia is one of the more consistent albums when it comes to music style. I managed to stick with a consistent jazz-inspired sound, since at the time I listened to alot of Anomalie, Berlioz and other artists in the jazztronica genre.</p> <img src="images/athazagoraphobia.png" width = 360 height = 360> <p style="text-align: left;">Athazagoraphobia inherently means the fear of being forgotten, a recurring thought I had back then. The track opens with prelude (alluding to my past with classical music). The next few tracks convey what to me feels like being out in a field with green grass and warm sunlight with flower petals of all sorts of colours flying around you? I mean that's what I would describe it. <br> The 2 final tracks go more in depth with what I feel about the whole theme. Verstehen means putting yourself in other people's shoes. The song is written in 5/4, but switches to 6/8 and 4/4 throughout to symbolise how varying the mental state of one can be. It's unpredictable, and you'll never be able to fully understand someone else. Following that logic, if people were to remember you, they will remember an interpretation of who you are. <br> The last track (I want die as something great) is probably the most important track to my career. How I interpret it changes all the time. The general message is that I want to be ambitious and do ambitious things, but the motivation behind that is the independent variable. In the case of Athazagoraphobia, it was about how I wanted to burn bright, since I believed that was the only way I could find meaning.</p><a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a> `;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

function song() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Song I made instead of...</h1><p>Where it all started</p> <p style="text-align: left;">My first few music projects were actually lo-fi remixes of Yorushika/other Japanese pop songs I liked at the time. However, this project my first successful one (in fact it was very very successful)</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/XunW48NZfcs?si=DUII_mdqh28bvtsN" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;">Lofi was a good introduction to music production to me, but I eventually wanted to make other things. At the time I enjoyed composing alot, and I still mainly used notation software as compared to my actual DAW. The thing that kickstarted all of this was definitely my friend <a href= "https://www.youtube.com/@prodsnoofy" target = "_blank">Snoofy's</a> Jpop music making tutorial.</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/VjKVfM2N9uc?si=74BTjS9uRotma2x8" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;">The (first 2) songs were made with FL studio stock plugins as well as free plugins, and only later on do I realise how having a limited sound pallete actually allows for more creativity. <br> I made 3 songs for this series (before stopping out of fear that I was dragging this concept) and polished it one last time in 2025.</p><a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a> `;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

function comparison() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Comparison</h1><p>I would say it's my first album, since I took rollouts seriously for once and actually put more thought into it prior to release. I think Comparison was Elitism done right.</p> <iframe width="560" height="315" src="https://www.youtube.com/embed/upFnSRPsIXQ?si=40vxGF7NWcwBIpZ1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe> <p style="text-align: left;">This was a relatively silent release, since at the time I wanted to distance myself a bit from social media. Comparison was something I felt alot at the time back when I was finishing lower secondary. I would describe the album as a collage of my works in 2024. <br> Comparison carried on my stylized sound from the "Song I made instead of..." project. I still mainly used free plugins and heavily relied on soundfonts. It's like an extention since that was when I started working with more instruments.</p> <a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a> `;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

function elitism() {
    content.classList.toggle("slideOut")  
    setTimeout(() => { 
    document.querySelector(".content").innerHTML = `<h1 style="color: rgb(41, 41, 52);">Elitism/What's the point...</h1><p>Elitism</p> <p style="text-align: left;">Elitism is my first ever album that I made in the summer bridging between my 8th grade year and my 9th grade year. It has been privated, but it is still available in this <a href= "https://drive.google.com/drive/folders/1acALhSJ7ghnx_ZSd5201ynukZ80NxPIK?usp=drive_link" target = "_blank">Google Drive link.</a> <br> I released this album pretty spontaneously (and also decided to take it down pretty spontaneously as well). <br> I still think about remaking some of the songs here (<a href= "https://youtu.be/NPek0YDWDvw?si=tiiGWALBW7A2TBOv&t=416" target = "_blank">Untitled</a> and <a href= "https://www.youtube.com/watch?v=_KBp_jgsIDg" target = "_blank">Envy</a> has already been remade), but it is not my priority at the moment.</p> <p>What's the Point If You Don't Enjoy It?</p> <p style="text-align: left;"><a href= "https://youtube.com/playlist?list=OLAK5uy_lyglSR0LBYoRNnFKu-FKqUlXFo4ptkjGY&si=3B09AgV-U21Gzrhw" target = "_blank">What's the Point If You Don't Enjoy It?</a> was an EP I released shortly after. <br> I initially thought I'd enter a hiatus after its release (but that clearly lasted for a month max). This album was more laid back musically. The first song (melted candle) was actually my interpretation of a demo I requested my friend.</p> <a style="font-size: 30px;" onclick="javascript:musicpage();">(Go back to music page?)</a> `;
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
}

//End of music section

art.addEventListener("click", () => {
    content.classList.toggle("slideOut")   
    setTimeout(() => {
    content.innerHTML = "<h1>My artworks</h1><p>Lorem ipsum (but slightly different) dolor sit amet, consectetur adipiscing elit. Aliquam eu ornare ex. Phasellus nunc orci, feugiat non sollicitudin quis, rutrum sit amet odio. Maecenas vulputate eleifend leo, eu maximus lorem gravida quis. Sed mollis dignissim diam, ut cursus elit varius porta. Nulla dui neque, ultrices suscipit facilisis vitae, varius sit amet magna. Donec non semper lectus. Fusce a dignissim purus, vitae lobortis ipsum. Sed nec lectus pellentesque, fermentum ex sit amet, sollicitudin mi. Morbi porta lacinia viverra. Maecenas sed tortor tortor. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam scelerisque urna ut metus aliquam, in consequat purus lacinia. Etiam varius diam at mauris vulputate euismod nec ac tortor. Ut rutrum, quam id porta blandit, metus lectus consequat metus, in pretium lorem massa eu augue. Nullam ac libero ullamcorper quam facilisis dignissim. Praesent eget urna nibh. Donec ut consequat nulla. Pellentesque consectetur in sapien id vulputate. Mauris euismod urna eget facilisis posuere. Sed dictum malesuada lorem. Sed sit amet lobortis libero, id posuere sapien. Fusce pellentesque bibendum lobortis. Quisque varius in mi nec finibus. Morbi tempus mauris nec diam ultrices molestie. Nam suscipit, sem sed fringilla efficitur, metus mauris finibus magna, at semper nulla lectus nec velit.</p>"
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
})


//End of art section

programming.addEventListener("click", () => {
    content.classList.toggle("slideOut")   
    setTimeout(() => {
    content.innerHTML = "<h1>My programming endeavors</h1><p>Lorem ipsum (but slightly different) dolor sit amet, consectetur adipiscing elit. Aliquam eu ornare ex. Phasellus nunc orci, feugiat non sollicitudin quis, rutrum sit amet odio. Maecenas vulputate eleifend leo, eu maximus lorem gravida quis. Sed mollis dignissim diam, ut cursus elit varius porta. Nulla dui neque, ultrices suscipit facilisis vitae, varius sit amet magna. Donec non semper lectus. Fusce a dignissim purus, vitae lobortis ipsum. Sed nec lectus pellentesque, fermentum ex sit amet, sollicitudin mi. Morbi porta lacinia viverra. Maecenas sed tortor tortor. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam scelerisque urna ut metus aliquam, in consequat purus lacinia. Etiam varius diam at mauris vulputate euismod nec ac tortor. Ut rutrum, quam id porta blandit, metus lectus consequat metus, in pretium lorem massa eu augue. Nullam ac libero ullamcorper quam facilisis dignissim. Praesent eget urna nibh. Donec ut consequat nulla. Pellentesque consectetur in sapien id vulputate. Mauris euismod urna eget facilisis posuere. Sed dictum malesuada lorem. Sed sit amet lobortis libero, id posuere sapien. Fusce pellentesque bibendum lobortis. Quisque varius in mi nec finibus. Morbi tempus mauris nec diam ultrices molestie. Nam suscipit, sem sed fringilla efficitur, metus mauris finibus magna, at semper nulla lectus nec velit.</p>"
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
})


//End of programming section

social.addEventListener("click", () => {
    content.classList.toggle("slideOut")   
    setTimeout(() => {
    content.innerHTML = "<h1>Find me on social media</h1><p>Lorem ipsum (but slightly different) dolor sit amet, consectetur adipiscing elit. Aliquam eu ornare ex. Phasellus nunc orci, feugiat non sollicitudin quis, rutrum sit amet odio. Maecenas vulputate eleifend leo, eu maximus lorem gravida quis. Sed mollis dignissim diam, ut cursus elit varius porta. Nulla dui neque, ultrices suscipit facilisis vitae, varius sit amet magna. Donec non semper lectus. Fusce a dignissim purus, vitae lobortis ipsum. Sed nec lectus pellentesque, fermentum ex sit amet, sollicitudin mi. Morbi porta lacinia viverra. Maecenas sed tortor tortor. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam scelerisque urna ut metus aliquam, in consequat purus lacinia. Etiam varius diam at mauris vulputate euismod nec ac tortor. Ut rutrum, quam id porta blandit, metus lectus consequat metus, in pretium lorem massa eu augue. Nullam ac libero ullamcorper quam facilisis dignissim. Praesent eget urna nibh. Donec ut consequat nulla. Pellentesque consectetur in sapien id vulputate. Mauris euismod urna eget facilisis posuere. Sed dictum malesuada lorem. Sed sit amet lobortis libero, id posuere sapien. Fusce pellentesque bibendum lobortis. Quisque varius in mi nec finibus. Morbi tempus mauris nec diam ultrices molestie. Nam suscipit, sem sed fringilla efficitur, metus mauris finibus magna, at semper nulla lectus nec velit.</p>"
    content.classList.remove("slideOut")
    content.classList.toggle("slideIn");
    }, 200);
    content.classList.remove("slideIn")
})


//End of socials section