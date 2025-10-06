gsap.to("#page2 h1",{
     transform: "translateX(-150% )",
     scrollTrigger:{
        trigger: "#page2",
        scroller: "body",
        //markers: true, 
        start: "top 0%",
        end: "top -150%",
        scrub: 1,
        pin: true,
     }
})
// gsap.from("#page2 #box",{
//     scale: 0,
//     opacity: 0,
//     duration: 1,
//     rotate: 720, 
//     scrollTrigger:{
//         trigger: "#page2 #box",
//         scroller: "body", 
//         markers: true, 
//         start: "top 60%",
//         end: "top 30%",
//         scrub: 2,// can give number between 1 to 5
//         pin: true,
//     }
// })



