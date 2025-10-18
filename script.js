/// SVG--- Scalable Vector Graphics

// It is an XML-based markup language for describing two-dimensional vector graphics.
// SVG graphics do not lose any quality if they are zoomed or resized.
// SVG images and their behaviors are defined in XML text files. This means that they can be searched, indexed, scripted, and compressed.
// SVG files can be created and edited with any text editor as well as with drawing software.



// https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorials/SVG_from_scratch/Paths#:~:text=The%20element%20is%20the,created%20as%20elements.


// M-Move Starting point X axis se 10 and y axis se 100 ,  // Q- Quadratic Bezier Curve with control point at (250,100) and end point at (490,100)

var initialPath = "M 10 100 Q 500 100 990 100";

var finalPath = "M 10 100 Q 500 100 990 100";



var string=document.querySelector("#string");




string.addEventListener("mouseenter",function(dets){
        path=`M 10 100 Q ${dets.x} ${dets.y} 990 100`,
        gsap.to("svg path",{
            attr:{d:path},
            duration:0.2,
            ease:"power3.inOut"
        })


});



string.addEventListener("mouseleave",function(){
 gsap.to("svg path",{
            attr:{d:finalPath},
            duration:0.8,
            ease:"elastic.out(1,0.2)"
        })

});

