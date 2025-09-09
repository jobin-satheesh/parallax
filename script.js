let text = document.getElementById('text');
let house = document.getElementById('house');
let ground = document.getElementById('ground');
let trees = document.getElementById('tress');
let mountains = document.getElementById('mountains');
let sun = document.getElementById('sun');
let sky = document.getElementById('sky');

window.addEventListener('scroll' ,() => {
    let value = window.scrollY;

    text.style.marginTop = value *2.5 + 'px';
    house.style.top = value *-1.5 + 'px';
    ground.style.left = value *-1.5 + 'px';
     trees.style.left = value *-1.5 + 'px';
      mountains.style.left = value *-1.5 + 'px';
       sun.style.left = value *-1.5 + 'px';
        sky.style.top = value *1 + 'px';

})
