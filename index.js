// let inner = document.querySelectorAll('.inner');
// console.log(inner)
// let n = inner.length
// console.log(n)
// let r = document.querySelectorAll('.arrowright')
// r.forEach(arrow=>{
//     arrow.addEventListener('click',(e)=>{
//     let inner = document.querySelectorAll('.inner'); // ✅ refreshed each time

//     let child = e.target.closest('.innermost');
//     let parent = child.closest('.inner')
//     console.log("clicked arrow",arrow.id)
//     let i = parseInt(arrow.id) - 1;
//     console.log(child)
//     console.log(parent)
   
//     if(i<n){
//         parent.removeChild(child)
//         inner[i+1].appendChild(child)
//         let ele = e.target
//         e.target.id = parseInt(e.target.id) + 1;

//         console.log("added")

//     }
//     else{
//         console.log("nothing to add")
//     }

// })
// })

// let l = document.querySelectorAll('.arrowleft')
// l.forEach(arrow=>{
//     let inner = document.querySelectorAll('.inner'); // ✅ refreshed each time

//     arrow.addEventListener('click',(e)=>{
//     let child = e.target.closest('.innermost');
//     let parent = child.closest('.inner')
//     console.log("clicked arrow",arrow.id)
//     let i = parseInt(arrow.id) - 1;
//     console.log(child)
//     console.log(parent)
   
//     if(i>0){
//         parent.removeChild(child)
//         inner[i-1].appendChild(child)
//         let ele = e.target
//         e.target.id = parseInt(e.target.id) - 1;
//         console.log("added")

//     }
//     else{
//         console.log("nothing to add")
//     }

// })
// })

let inners = document.querySelectorAll('.inner');
let total = inners.length;

document.querySelectorAll('.arrowright').forEach(arrow => {
  arrow.addEventListener('click', e => {
    let child = e.target.closest('.innermost');
    let parent = child.closest('.inner');
    let currentIndex = -1;
    for (let i = 0; i < inners.length; i++) {
            if (inners[i] === parent) {
                   currentIndex = i;
                   break;
            }
    }

    if (currentIndex < total - 1) {
      parent.removeChild(child);
      inners[currentIndex + 1].appendChild(child);
      console.log(`Moved to right: from ${currentIndex} to ${currentIndex + 1}`);
    } else {
      console.log("Can't move further right");
    }
  });
});

document.querySelectorAll('.arrowleft').forEach(arrow => {
  arrow.addEventListener('click', e => {
    let child = e.target.closest('.innermost');
    let parent = child.closest('.inner');
    let currentIndex = Array.from(inners).indexOf(parent);

    if (currentIndex > 0) {
      parent.removeChild(child);
      inners[currentIndex - 1].appendChild(child);
      console.log(`Moved to left: from ${currentIndex} to ${currentIndex - 1}`);
    } else {
      console.log("Can't move further left");
    }
  });
});


