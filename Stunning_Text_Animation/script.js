 function BreakTheText(){
    var h1 = document.querySelector("h1")
    var h1Text = h1.textContent

    var splittedText = h1Text.split("")

    var halfvalue = splittedText.length/2
    
    var clutter = ""
    splittedText.forEach(function(elem,idx){
        if(idx < halfvalue){
            clutter += `<span class="left">${elem}</span>`
        }
        else{
            clutter += `<span class="right">${elem}</span>` 
        }
    })
    h1.innerHTML = clutter
 }

 BreakTheText()

 gsap.from("h1 .left",{
    y: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: 0.15,
    opacity: 0
 })

  gsap.from("h1 .right",{
    y: 80,
    duration: 0.6,
    delay: 0.5,
    stagger: -0.15,
    opacity: 0
 })