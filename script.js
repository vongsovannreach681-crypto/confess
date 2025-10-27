"use strict";

let agree =document.getElementById("confirm");
let smg=document.getElementById("smg");
let img=document.getElementById("img");

let disagree =document.getElementById("none")
disagree.addEventListener("click",()=>{
    smg.textContent="ថីបានមិនស្រឡាញ់ចឹង !​អន់ចិត្តណាស់"
    img.src="https://i.postimg.cc/zvDvfjZg/peach-cat-crying-peach-goma-1.gif"
})

agree.addEventListener("click",()=>{
    smg.textContent="អៀនណាស់តោះស្អែកយើងរៀបការម៉ងទៅ!"
    img.src="https://media4.giphy.com/media/v1.Y2lkPTZjMDliOTUyaWdrdzloMHFqNWJsamdxOTB3MHdrOWNscWVwZTE3NGgzdnpuZHJzYyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/evCPQk1auQyRwpelDr/giphy.gif"
})