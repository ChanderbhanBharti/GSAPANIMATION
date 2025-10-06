var tl = gsap.timeline()
tl.from("h2",{
    y: -20,
    opacity:0,
    duration:1,
    delay: 0.5
})
tl.from("h4",{
    y: -20,
    opacity:0,
    duration:1,
    stagger: 0.3
})
tl.from("h1",{
    y: 20,
    opacity: 0 ,
    duration: 1,
    scale: 0.2
})


//MOST IMPORTANT CONCEPT
// gsap.to("#box1",{
//     x: 1500,
//     duration: 2,
//     delay: 0.2,
//     rotate:360,
// })
// gsap.to("#box2",{
//     x: 1500,
//     backgroundColor: "yellow",
//     duration: 1.5,
//     delay: 2.5
// })
// gsap.to("#box3",{
//     x: 1500,
//     scale: 0.5,
//     duration: 1.5,
//     delay: 4,
//     borderRadius: "50%"
// })
//NOT TAHT MUCH IMPORTANT 
// gsap.to("#box",{
//     x: 1000,
//     y:300,
//     duration: 2,
//     delay: 0.2,
//     rotate: 360,
//     repeat: -1,
//     yoyo: true //-> get back to intial position   
// })
// gsap.from("h1",{
//     opacity:0, // -> invisible to visible
//     duration:2,
//     delay:1,
//     y: 20,
//     x: 20,
//     stagger:0.3 // -> element will move 1 by one
// })

// gsap.to("#box1",{
//     x: 1500,
//     y:400,
//     duration: 2,
//     delay: 1,
//     rotate: 360,
//     backgroundColor:"purple",
//     borderRadius:"50%",
// })

// gsap.from("#box2",{
//     x: 1200,
//     duration: 2,
//     delay: 1
// })


// var tl = gsap.timeline()
// tl.to("#box1",{
//      x: 1500,
//      rotate: 360,
//      duration: 1.5,
//      delay: 1 
// })
// tl.to("#box2",{
//      x: 1500,
//      duration: 1.5,
// })
// tl.to("#box3",{
//      x: 1500,
//      duration: 1.5

// })