const form = document.querySelector('form');
// form.addEventListener('input',(event)=>{
//     console.log(event.target.value);
// })
// form.addEventListener('change',(event)=>{
//     console.log(event.target.value);
// })
// form.addEventListener('focus',(event)=>{
//     console.log(event.target.value);
// })
// form.addEventListener('focusin',(event)=>{
//     console.log(event.target.value);
// })
// form.addEventListener('focusout',(event)=>{
//     console.log(event.target.value);
// })
// form.addEventListener('click',(event)=>{
//     console.log("single click");
// })
// form.addEventListener('submit',(event)=>{
//     console.log("form submit");
// })
// form.addEventListener('reset',(event)=>{
//     console.log(event.target.value);
//     console.log("phle type ka value reset set karo then print form reset")
// })


    form.addEventListener('submit',(event)=>{
        event.preventDefault();
    //    const first= document.getElementById('first')
    //    console.log(first.value);
    //    const second= document.getElementById('second')
    //    console.log(second.value);
    //    const third= document.getElementById('third')
    //    console.log(third.value);
    //    const result = document.getElementById('result')
    //     result.innerText = `${first.value} ${second.value} is agood girl`;
          


          const data = new FormData(form);
         console.log(data);
          //console.log(data.keys());
        //   console.log(data.values);
        //   data.forEach((num)=>{
        //     console.log(num);
        //   })

        // console.log(Array.from(data.keys()));
        // for(let key  of data.keys()){
        //     console.log(key);
        // }
   
    })