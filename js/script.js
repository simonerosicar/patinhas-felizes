// FORMULARIO

const formulario =
document.getElementById('formulario');

formulario.addEventListener(
'submit',

function(event){

    event.preventDefault();

    alert(
    'Mensagem enviada com sucesso!'
    );

    formulario.reset();

});

// ANIMACAO SCROLL

const fadeElements =
document.querySelectorAll('.fade-up');

const fadeObserver =
new IntersectionObserver((entries)=>{

    entries.forEach((entry)=>{

        if(entry.isIntersecting){

            entry.target
            .classList.add('active');

        }

    });

},{
    threshold:0.2
});

fadeElements.forEach((element)=>{

    fadeObserver.observe(element);

});

// HEADER SCROLL

window.addEventListener('scroll', ()=>{

    const header =
    document.querySelector('header');

    if(window.scrollY > 50){

        header.style.background =
        'rgba(255,255,255,0.92)';

        header.style.boxShadow =
        '0 8px 30px rgba(0,0,0,0.08)';

    }else{

        header.style.background =
        'rgba(255,255,255,0.82)';

        header.style.boxShadow =
        'none';

    }

});