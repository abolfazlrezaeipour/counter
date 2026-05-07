const counters = document.querySelectorAll(".counter");
counters.forEach(counter =>{
    counter.innerHTML = 0;
    let update = ()=>{
        let data =+ counter.getAttribute("data");
        let inTag =+counter.innerHTML;
        let x = data/1000;
        if (inTag < data) {
            counter.innerHTML = Math.ceil(inTag+x);
            setTimeout(update,1)
        }
        else{
            counter.innerHTML = data;
        }
    }
    update();
})