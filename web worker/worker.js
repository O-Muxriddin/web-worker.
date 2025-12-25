
function play(){
    const array1 = Array.from({length: 1000}, (el, index)=> {
    return Math.trunc(Math.random()*100);
});


const array2 = Array.from({length: 10000}, (el, index)=> {
    return array1;
});

let sum = 0;
array2.forEach((array) => {
    array.forEach((el) => {
        sum += el;
});
});
return sum;
}
onmessage = (evt)=>{
    console.log(evt)
    if(evt.data === "play"){
      const result = play();
      postMessage(result);
    }
};
