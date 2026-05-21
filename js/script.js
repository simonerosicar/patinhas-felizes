// FORMULARIO

const formulario =
document.getElementById('formulario');
const appForm =
document.getElementById('appForm');

if (formulario) {
    formulario.addEventListener(
    'submit',

    function(event){

        event.preventDefault();

        alert(
        'Mensagem enviada com sucesso! Em breve responderemos com carinho.'
        );

        formulario.reset();

    });
}

if (appForm) {
    appForm.addEventListener('submit', function(event){
        event.preventDefault();

        const name = appForm.querySelector('input[name="name"]').value.trim();
        const service = appForm.querySelector('select[name="service"]').value;
        const serviceLabels = {
            banho: 'Banho Premium',
            tosa: 'Tosa Especializada',
            hotel: 'Hotel & Day Care',
            consulta: 'Consulta de Bem-estar'
        };
        const serviceLabel = serviceLabels[service] || service;

        alert(
            `Obrigado ${name || 'cliente'}! Seu agendamento de ${serviceLabel} foi recebido com carinho. Em breve entraremos em contato para confirmar.`
        );

        appForm.reset();
    });
}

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