let button = document.querySelector('button');
let bulb = document.querySelector('#bulb');
let light = document.querySelector('#light');


button.addEventListener('click',()=>{
    if(button.innerText === 'OFF'){
        light.style.backgroundColor = "transparent";
        button.innerText = 'ON';
        bulb.style.boxShadow = 'none';
    }else{
        light.style.backgroundColor = "yellow";
        button.innerText = 'OFF';
        bulb.style.boxShadow = 'yellow 0px 0px 30px 1px';
    }
})