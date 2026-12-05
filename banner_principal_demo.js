(function () {
    'use strict';

    var TEXTO = {
        kicker: 'DESDE 2019',
        titulo1: 'STICKERS A',
        titulo2: 'TODOOOOO',
        mascotaHero: 'https://d22fxaf9t8d39k.cloudfront.net/32a146df3262dead0f0c6a6aee6dcfae086f161190028d5dec69bf9c5dddef9d20700.gif',
        mascotaBadge: 'https://d22fxaf9t8d39k.cloudfront.net/5c67b581a148da49d456922995b062d64df5987af4977d6a41703d4a2b065cfd20700.gif'
    };
    var POSTS = [
        {
            nombre: '¿SON RESISTENTES?',
            pregunta: 'SÍ, NUESTROS STICKERS ESTÁN IMPRESOS CON TINTAS UV. SON RESISTENTES AL AGUA\nY SOL. (ALCOHOL, PRODUCTOS DE LIMPIEZA)'
        },
        {
            nombre: '¿DÓNDE PUEDO PEGARLOS?',
            pregunta: 'CELULARES, NOTEBOOKS, TERMOS, MOTOS, AUTOS, VIDRIO...\n¡DONDE QUIERAS!'
        },
        {
            nombre: '¿HACEN ENVÍOS?',
            pregunta: 'HACEMOS ENVÍOS A TODO EL PAÍS.\nPODÉS RETIRAR EN MORÓN (CENTRO)\nBUENOS AIRES'
        }
    ];

    /* MELMAK_NOTICIAS_INICIO */
    var CONTENIDO_NOTICIAS = {
        "tituloEventos": "EVENTOS CONFIRMADOS",
        "eventos": [
            {
                "nombre": "CYPHER XL",
                "cuando": "VIERNES 4/12 - 20HS",
                "lugar": "QUETRÉN CENTRO CULTURAL - OLAZÁBAL 1784 - BARRIO CHINO - BELGRANO",
                "link": "https://www.instagram.com/cypherxarg/"
            },
            {
                "nombre": "LA MARKET (ENTRADA GRATUITA)",
                "cuando": "DOMINGO 6/12 - 12 A 18HS",
                "lugar": "QUETRÉN CENTRO CULTURAL - OLAZÁBAL 1784 - BARRIO CHINO - BELGRANO",
                "link": "https://www.instagram.com/lamarketferia/"
            },
            {
                "nombre": "K-POP REVOLUTION (ENTRADA GRATUITA)",
                "cuando": "SÁBADO 12/12 DE 12 A 19HS",
                "lugar": "(STAND 39 - PATIO PLANTA BAJA) - AZCUENAGA 158 - COLEGIO SAN JOSÉ - CABA",
                "link": "https://www.instagram.com/revolutionkpop/"
            },
            {
                "nombre": "FERIA KAWAII (ENTRADA GRATUITA)",
                "cuando": "SÁBADO 19/12 Y DOMINGO 20/12 DE 12 A 19HS",
                "lugar": "(STAND 116 PRIMER PISO/SALON) - AZCUENAGA 158 - COLEGIO SAN JOSÉ - CABA",
                "link": "https://www.instagram.com/feriakawaii.arg/"
            }
        ],
        "infoEventos": "CADA EVENTO TIENE SU RESPECTIVA TEMÁTICA, PERO NO TE ASUSTES. ¡LLEVAMOS STICKERS Y PRINTS DE TODAS LAS CATEGORÍAS!",
        "tituloNoticias": "NOTICIAS",
        "noticias": [
            {
                "titulo": "¿NOS CONOCES DE ANTES Y NO PODÉS VER EL CATÁLOGO DE STICKERS ANTERIOR?",
                "texto": "Decidimos darle un nuevo comienzo a MELMAK. Se vienen muchos diseños nuevos. Si te quedaste con ganas de comprar stickers del catálogo viejo, este estará disponible (tanto para compras mayoristas como minoristas) durante unas semanas más mientras actualizamos todo lo nuevo. Encontrá el catálogo en el menú superior 'INFORMACIÓN'",
                "link": "https://www.melmakalcos.com.ar/catalogo-viejito"
            },
            {
                "titulo": "¡NUEVA CATEGORÍA DESBLOQUEADA!",
                "texto": "En los eventos y ferias no paramos de vender prints. Lo que arrancó como una variante terminó impulsando las ganas de crear nuevos diseños. Encontralos en el CATÁLOGO. Podés retirarlos en MORÓN CENTRO (ZONA OESTE-BS.AS) o te los enviamos a tu casa :)",
                "link": ""
            },
            {
                "titulo": "TODO ES HOLOGRÁFICO",
                "texto": "¡Siiii, al fin! Ahora todos los stickers de nuestro catálogo se pueden imprimir sobre vinilo holográfico. Podés elegirlo entre las opciones de compra de cualquier diseño. Además, sumamos información con detalles importantes a tener en cuenta. Y pará, que eso no es todo: en unos días habilitaremos esta opción también para los pedidos personalizados. ¿Tus perritos y michis brillando? Obvioooo",
                "link": ""
            }
        ]
    };
    /* MELMAK_NOTICIAS_FIN */

    /* ==========================================================
       BARRA DE CLIMA DINÁMICA
       ========================================================== */
    var CLIMA_TEXTOS = {
        cargando: 'CARGANDO EL CLIMA...',
        despejado: 'ESTÁ DESPEJADO, HERMOSO DÍA PARA COMPRAR STICKERS',
        nublado: 'ESTÁ NUBLADO. PERO NO IMPORTA, VOY A LLENAR EL CARRITO DE STICKERS PARA ALEGRAR MI DÍA',
        lluvia: '¡CÓMO LLUEVE! NO PUEDO SALIR DE CASA, NO ME QUIERO MOJAR. NO IMPORTA, MELMAK HACE ENVÍOS A DOMICILIO',
        tormenta: 'NO PUEDO SALIR. ¿SI ME PARTE UN RAYO? MEJOR COMPRO DESDE CASA, MELMAK HACE ENVÍOS A DOMICILIO',
        nieve: '¿NIEVE? ACÁ NO PASA NADA. MELMAK TE LLEVA LOS STICKERS A DONDE ESTÉS',
        niebla: 'HAY NIEBLA, PERO LOS STICKERS SE VEN IGUAL DE BIEN. MELMAK HACE ENVÍOS A DOMICILIO',
        fallback: 'HOY ES EL MEJOR DÍA PARA COMPRAR STICKERS Y PRINTS'
    };

    var CLIMA_ICONOS = {
        cargando: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="5" fill="#FFD93D"/><g stroke="#FFD93D" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4" y1="4" x2="5.5" y2="5.5"/><line x1="18.5" y1="18.5" x2="20" y2="20"/><line x1="4" y1="20" x2="5.5" y2="18.5"/><line x1="18.5" y1="5.5" x2="20" y2="4"/></g></svg>',
        despejado: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="5" fill="#FFD93D"/><g stroke="#FFD93D" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4" y1="4" x2="5.5" y2="5.5"/><line x1="18.5" y1="18.5" x2="20" y2="20"/><line x1="4" y1="20" x2="5.5" y2="18.5"/><line x1="18.5" y1="5.5" x2="20" y2="4"/></g></svg>',
        nublado: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 18h10a4 4 0 0 0 0-8 5 5 0 0 0-9-2 4 4 0 0 0-1 10z" fill="#B0BEC5"/></svg>',
        lluvia: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 15h10a4 4 0 0 0 0-8 5 5 0 0 0-9-2 4 4 0 0 0-1 10z" fill="#90A4AE"/><g stroke="#42A5F5" stroke-width="1.6" stroke-linecap="round"><line x1="9" y1="18" x2="8" y2="21"/><line x1="13" y1="18" x2="12" y2="21"/><line x1="17" y1="18" x2="16" y2="21"/></g></svg>',
        tormenta: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 15h10a4 4 0 0 0 0-8 5 5 0 0 0-9-2 4 4 0 0 0-1 10z" fill="#78909C"/><path d="M13 16l-3 4h3l-2 3 5-4h-3l2-3z" fill="#FFD93D"/></svg>',
        nieve: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 15h10a4 4 0 0 0 0-8 5 5 0 0 0-9-2 4 4 0 0 0-1 10z" fill="#E0E0E0"/><g fill="#fff"><circle cx="9" cy="19" r="1"/><circle cx="13" cy="20" r="1"/><circle cx="17" cy="19" r="1"/></g></svg>',
        niebla: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g stroke="#B0BEC5" stroke-width="2" stroke-linecap="round"><line x1="4" y1="10" x2="20" y2="10"/><line x1="4" y1="14" x2="20" y2="14"/><line x1="4" y1="18" x2="20" y2="18"/></g></svg>',
        fallback: '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="5" fill="#FFD93D"/><g stroke="#FFD93D" stroke-width="2" stroke-linecap="round"><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4" y1="4" x2="5.5" y2="5.5"/><line x1="18.5" y1="18.5" x2="20" y2="20"/><line x1="4" y1="20" x2="5.5" y2="18.5"/><line x1="18.5" y1="5.5" x2="20" y2="4"/></g></svg>'
    };

    var FOTOS = [
        { src: 'https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@main/img/1.webp', alt: 'Trabajo MELMAK 1', sticker: '' },
        { src: 'https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@main/img/2.webp', alt: 'Trabajo MELMAK 2', sticker: '' },
        { src: 'https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@main/img/3.webp', alt: 'Trabajo MELMAK 3', sticker: '' },
        { src: 'https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@main/img/4.webp', alt: 'Trabajo MELMAK 4', sticker: '' },
        { src: 'https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@main/img/5.webp', alt: 'Trabajo MELMAK 5', sticker: '' }
    ];
    var COLOR_BG = '#ffee26';
    var COLOR_INK = '#353535';
    var CURDA_URL = 'https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@51a89bfb88809c8675480f42147afd66d90c6f19/Curda%20Gouda.ttf';

    var root = document.getElementById('melmak-bbs-root');
    if (!root) {
        root = document.createElement('div');
        root.id = 'melmak-bbs-root';
        document.body.appendChild(root);
    }
    if (root.dataset.melmakBbs) return;
    root.dataset.melmakBbs = '1';

    /* Onda animada debajo de la barra de anuncio, como la del hero. */
    function crearOndaAnuncio(intentos) {
        var barra = document.querySelector('.header-announcement.background--primary');
        if (!barra) {
            if (intentos > 0) { setTimeout(function () { crearOndaAnuncio(intentos - 1); }, 300); }
            return;
        }
        if (document.querySelector('.melmak-onda-anuncio')) { return; }
        var onda = document.createElement('div');
        onda.className = 'melmak-onda-anuncio';
        onda.setAttribute('aria-hidden', 'true');
        barra.parentNode.insertBefore(onda, barra.nextSibling);
    }
    crearOndaAnuncio(20);

    if (!document.getElementById('melmak-typekit-tdt')) {
        var linkTypekit = document.createElement('link');
        linkTypekit.id = 'melmak-typekit-tdt';
        linkTypekit.rel = 'stylesheet';
        linkTypekit.href = 'https://use.typekit.net/tdt2nii.css';
        document.head.appendChild(linkTypekit);
    }

    var style = document.createElement('style');
    style.textContent = [
        '',
        '@font-face{font-family:"Curda Gouda";src:url("' + CURDA_URL + '") format("truetype");font-weight:400;font-style:normal;font-display:swap;}',
        '@font-face{font-family:"Curda Gouda";src:url("' + CURDA_URL + '") format("truetype");font-weight:700;font-style:normal;font-display:swap;}',
        '#melmak-bbs{--bg:' + COLOR_BG + ';--ink:' + COLOR_INK + ';',
        '  position:relative;z-index:1;color:var(--ink);',
        '  font-family:Rubik,Arial,sans-serif;',
        '  overflow-x:clip;overflow-y:visible;}',
        '#melmak-bbs,#melmak-bbs *{box-sizing:border-box;}',

        /* NUEVA ONDA AMARILLA EN EL TOPE SUPERIOR */
        '#melmak-bbs-root{position:relative;}',
        '#melmak-bbs-root::before{content:"";position:absolute;top:-10px;left:0;right:0;height:10px;',
        '  background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'10\' viewBox=\'0 0 100 10\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 10H100V9C87.5 9 87.5 3 75 3C62.5 3 62.5 9 50 9C37.5 9 37.5 3 25 3C12.5 3 12.5 9 0 9Z\' fill=\'%23ffee26\'/%3E%3C/svg%3E");',
        '  background-size:180px 10px;background-repeat:repeat-x;',
        '  animation:mbbs-ola-top 6s linear infinite;z-index:1;pointer-events:none;}',

        /* ONDA EN LA BARRA DE ANUNCIO (misma que la del hero) */
        '.melmak-onda-anuncio{position:relative;z-index:5;height:10px;margin-bottom:-10px;',
        '  background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'10\' viewBox=\'0 0 100 10\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 0H100V3C87.5 3 87.5 9 75 9C62.5 9 62.5 3 50 3C37.5 3 37.5 9 25 9C12.5 9 12.5 3 0 3Z\' fill=\'%23ffee26\'/%3E%3C/svg%3E");',
        '  background-size:180px 10px;background-repeat:repeat-x;',
        '  animation:mbbs-ola-top 6s linear infinite;pointer-events:none;}',

        '.mbbs-panel{position:absolute;top:0;bottom:0;left:-40px;right:-40px;z-index:0;',
        '  pointer-events:none;overflow:hidden;',
        '  background-color:var(--bg);',
        /* Cambiado para que las esquinas superiores sean rectas y encajen con la onda */
        '  border-radius:0 0 26px 26px;}',
        '#melmak-bbs__inner{position:relative;z-index:2;max-width:1200px;margin:0 auto;',
        '  padding:clamp(24px,3.5vw,54px) 20px clamp(30px,5vw,60px);}',
        '#melmak-bbs__scroll-block,#melmak-bbs__carrusel,#melmak-bbs__post,#melmak-bbs__head{will-change:opacity,transform;}',

        /* ===== BARRA COMPARTIDA (carrusel + clima) ===== */
        '.mbbs-barra{position:relative;z-index:3;width:100%;background:var(--ink);display:flex;align-items:center;padding:16px 0;white-space:nowrap;}',
        '.mbbs-carrusel-clip{width:100%;overflow:hidden;}',
        '.mbbs-barra-inner{display:flex;width:max-content;align-items:center;animation:mbbs-marquee 35s linear infinite;will-change:transform;}',
        '.mbbs-barra:before,.mbbs-barra:after{content:"";position:absolute;left:0;right:0;z-index:1;}',
        '.mbbs-barra:before{top:-10px;height:10px;',
        '  background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'10\' viewBox=\'0 0 100 10\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 10H100V9C87.5 9 87.5 3 75 3C62.5 3 62.5 9 50 9C37.5 9 37.5 3 25 3C12.5 3 12.5 9 0 9Z\' fill=\'%23353535\'/%3E%3C/svg%3E");',
        '  background-size:180px 10px;background-repeat:repeat-x;',
        '  animation:mbbs-ola-top 6s linear infinite;}',
        '.mbbs-barra:after{bottom:-10px;height:10px;',
        '  background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'10\' viewBox=\'0 0 100 10\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 0H100V3C87.5 3 87.5 9 75 9C62.5 9 62.5 3 50 3C37.5 3 37.5 9 25 9C12.5 9 12.5 3 0 3Z\' fill=\'%23353535\'/%3E%3C/svg%3E");',
        '  background-size:180px 10px;background-repeat:repeat-x;',
        '  animation:mbbs-ola-top 6s linear infinite;animation-delay:-1.5s;}',
        '.mbbs-marquee-half{display:flex;align-items:center;flex:none;}',
        '.mbbs-marquee-item{display:inline-block;margin:0 26px;',
        '  font-family:"vinyl","Curda Gouda",Rubik,Arial,sans-serif;font-weight:400;',
        '  font-size:clamp(20px,3vw,34px);line-height:1.15;letter-spacing:.02em;text-transform:uppercase;}',
        '@keyframes mbbs-marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}}',
        '@keyframes mbbs-ola-top{from{background-position-x:0;}to{background-position-x:180px;}}',

        /* ===== BARRA DE CLIMA (específico) ===== */
        '#melmak-bbs__clima-wrap{position:relative;z-index:2;background:#fff;padding:clamp(40px,6vw,80px) 0;}',
        '#melmak-bbs__clima{margin:0;background:var(--bg);}',
        '#melmak-bbs__clima:before{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'10\' viewBox=\'0 0 100 10\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 10H100V9C87.5 9 87.5 3 75 3C62.5 3 62.5 9 50 9C37.5 9 37.5 3 25 3C12.5 3 12.5 9 0 9Z\' fill=\'%23ffee26\'/%3E%3C/svg%3E");}',
        '#melmak-bbs__clima:after{background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'10\' viewBox=\'0 0 100 10\' preserveAspectRatio=\'none\'%3E%3Cpath d=\'M0 0H100V3C87.5 3 87.5 9 75 9C62.5 9 62.5 3 50 3C37.5 3 37.5 9 25 9C12.5 9 12.5 3 0 3Z\' fill=\'%23ffee26\'/%3E%3C/svg%3E");}',
        '#melmak-bbs__clima .mbbs-barra-inner{animation-duration:32s;}',
        '.mbbs-clima-item{display:inline-flex;align-items:center;gap:14px;margin:0 26px;}',
        '.mbbs-clima-icono{display:inline-flex;flex:none;width:34px;height:34px;line-height:1;}',
        '.mbbs-clima-icono svg{display:block;width:100%;height:100%;}',
        '#melmak-bbs__clima .mbbs-clima-icono svg *{fill:#353535 !important;stroke:#353535 !important;}',
        '.mbbs-clima-texto{font-family:"vinyl","Curda Gouda",Rubik,Arial,sans-serif;font-weight:400;',
        '  font-size:clamp(20px,3vw,34px);line-height:1.15;letter-spacing:.02em;text-transform:uppercase;',
        '  color:#353535;}',

        '#melmak-bbs__galeria{position:relative;z-index:2;width:100%;overflow-x:clip;overflow-y:visible;background:#fff;',
        '  padding:clamp(74px,9vw,124px) 0 clamp(60px,4.6vw,170px);}',
        '.mbbs-galeria-viewport{position:relative;width:100%;}',
        '#melmak-bbs__galeria.is-pop .mbbs-galeria-viewport{animation:mbbs-galeria-pop .75s cubic-bezier(.34,1.56,.64,1) both;}',
        '@keyframes mbbs-galeria-pop{from{opacity:0;transform:scale(.82);}to{opacity:1;transform:scale(1);}}',
        '.mbbs-galeria-track{display:flex;align-items:center;',
        '  transition:transform .6s cubic-bezier(.165,.84,.44,1);will-change:transform;}',
        '.mbbs-galeria-slide{position:relative;flex:none;width:clamp(150px,21vw,300px);',
        '  transition:transform .6s cubic-bezier(.165,.84,.44,1);will-change:transform;}',
        '.mbbs-galeria-card{position:relative;width:100%;}',
        '.mbbs-galeria-card__img{position:relative;display:block;width:100%;aspect-ratio:370/540;',
        '  overflow:hidden;background:#fff;border:2px solid var(--mbg-border,var(--ink));border-radius:20px;}',
        '.mbbs-galeria-card__img img{position:absolute;top:-1px;left:-1px;width:calc(100% + 2px);height:calc(100% + 2px);object-fit:cover;}',
        '.mbbs-galeria-sticker{position:absolute;z-index:4;display:block;width:clamp(66px,7.5vw,104px);',
        '  height:auto;object-fit:contain;pointer-events:none;}',
        '.mbbs-galeria-slide.is-c .mbbs-galeria-card__img,.mbbs-galeria-slide.is-r2 .mbbs-galeria-card__img,.mbbs-galeria-slide.is-l2 .mbbs-galeria-card__img{--mbg-border:var(--ink);}',
        '.mbbs-galeria-slide.is-r1 .mbbs-galeria-card__img,.mbbs-galeria-slide.is-l1 .mbbs-galeria-card__img{--mbg-border:var(--bg);}',
        '.mbbs-galeria-slide.is-c{transform:scale(1.22);z-index:3;}',
        '.mbbs-galeria-slide.is-r1{transform:translate(24px,8px) rotate(3deg);z-index:2;}',
        '.mbbs-galeria-slide.is-r2{transform:translate(24px,-56px) rotate(-3deg);z-index:2;}',
        '.mbbs-galeria-slide.is-l1{transform:translate(-24px,8px) rotate(-3deg);z-index:2;}',
        '.mbbs-galeria-slide.is-l2{transform:translate(-24px,-56px) rotate(3deg);z-index:2;}',
        '.mbbs-galeria-slide.is-c .mbbs-galeria-sticker{top:-40px;right:-34px;transform:rotate(-16deg);}',
        '.mbbs-galeria-slide.is-r1 .mbbs-galeria-sticker{bottom:-30px;left:30px;transform:rotate(-14deg);}',
        '.mbbs-galeria-slide.is-r2 .mbbs-galeria-sticker{top:-22px;left:34px;transform:rotate(16deg);}',
        '.mbbs-galeria-slide.is-l1 .mbbs-galeria-sticker{bottom:-30px;right:30px;transform:rotate(14deg);}',
        '.mbbs-galeria-slide.is-l2 .mbbs-galeria-sticker{top:-22px;right:34px;transform:rotate(-16deg);}',
        '.mbbs-galeria-track.is-moved .mbbs-galeria-sticker{animation:mbbs-sticker .45s cubic-bezier(.34,1.56,.64,1) both;}',
        '@keyframes mbbs-sticker{from{scale:0;}to{scale:1;}}',

        '#melmak-bbs__hero{position:relative;display:grid;grid-template-columns:1.2fr .8fr;gap:30px;align-items:center;',
        '  margin-top:clamp(28px,5vh,80px);margin-bottom:clamp(50px,10vh,150px);',
        '  transition:opacity .6s cubic-bezier(.34,1.56,.64,1),transform .6s cubic-bezier(.34,1.56,.64,1);}',
        '#melmak-bbs__kicker{display:inline-block;font-family:"Curda Gouda",Rubik,Arial,sans-serif;',
        '  font-size:clamp(13px,1.6vw,16px);font-weight:700;letter-spacing:.22em;',
        '  text-transform:uppercase;color:#fff;background:var(--ink);',
        '  padding:8px 16px;margin:0 0 20px;border-radius:999px;}',
        '#melmak-bbs__title{margin:0;line-height:.92;',
        '  font-family:"Curda Gouda",Rubik,Arial,sans-serif;font-weight:700;',
        '  font-size:clamp(52px,9vw,120px);letter-spacing:-.01em;}',
        '#melmak-bbs__title span{display:block;width:fit-content;font-family:"Curda Gouda",Rubik,Arial,sans-serif;}',
        '#melmak-bbs__title span.mbbs-line2{color:#fff;-webkit-text-stroke:3px var(--ink);',
        '  text-shadow:6px 6px 0 var(--ink);}',
        '#melmak-bbs__art{position:relative;text-align:center;}',
        '#melmak-bbs__mascot{display:inline-block;width:min(280px,60vw);height:auto;transform:translateX(-48px);}',

        '.mbbs-scroll-hint{position:absolute;left:50%;bottom:-140px;z-index:4;transform:translateX(-50%);',
        '  transition:opacity .3s ease;animation:mbbs-hint-bounce 1.7s ease-in-out infinite;}',
        '.mbbs-scroll-hint::after{content:"";display:block;width:16px;height:16px;',
        '  border-right:3px solid var(--ink);border-bottom:3px solid var(--ink);transform:rotate(45deg);margin:0 auto;}',
        '@keyframes mbbs-hint-bounce{0%,100%{transform:translate(-50%,0);}50%{transform:translate(-50%,10px);}}',
        '@keyframes mbbs-hero-plop{from{opacity:0;transform:scale(.5);}to{opacity:1;transform:scale(1);}}',

        '#melmak-bbs__head{display:flex;align-items:center;gap:16px;margin:clamp(18px,3vw,34px) 0 clamp(22px,3vw,32px);}',
        '#melmak-bbs__head:after{content:"";flex:1;height:3px;background:var(--ink);border-radius:999px;margin-left:8px;}',
        '#melmak-bbs__head-title{font-family:"Curda Gouda",Rubik,Arial,sans-serif;',
        '  font-size:clamp(24px,4vw,40px);font-weight:700;letter-spacing:.04em;margin:0;}',
        '#melmak-bbs__posts{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;list-style:none;margin:0;padding:0;}',
        '#melmak-bbs__post{position:relative;background:#fff;border:3px solid var(--ink);',
        '  border-radius:6px;box-shadow:5px 5px 0 var(--ink);padding:34px 30px 30px;',
        '  display:flex;flex-direction:column;gap:2px;min-width:0;}',
        '#melmak-bbs__post-about{display:flex;align-items:center;gap:10px;margin:0;padding-left:64px;}',
        '#melmak-bbs__post-avatar{position:absolute;top:-23px;left:50%;transform:translateX(-50%);z-index:3;flex:none;width:46px;height:46px;border-radius:50%;',
        '  background:var(--bg);border:3px solid var(--ink);',
        '  display:flex;align-items:center;justify-content:center;',
        '  font-family:"Curda Gouda",Rubik,Arial,sans-serif;font-weight:700;font-size:20px;color:var(--ink);}',
        '#melmak-bbs__post-name{font-family:"Curda Gouda",Rubik,Arial,sans-serif;',
        '  font-size:16px;font-weight:700;color:var(--ink);text-align:left;}',
        '#melmak-bbs__post-question{margin:0;font-size:15px;line-height:1.55;color:var(--ink);text-align:left;padding-left:64px;white-space:pre-line;',
        '  font-family:"vinyl","Curda Gouda",Rubik,Arial,sans-serif;}',

        '#melmak-bbs .mbbs-personaje-wrap{position:absolute;top:0;left:0;right:0;bottom:0;z-index:2;overflow:hidden;pointer-events:none;}',
        '#melmak-bbs .mbbs-personaje{position:absolute;top:50%;left:-8px;width:110px;height:110px;',
        '  object-fit:contain;transform:translateY(-50%);pointer-events:none;display:block;}',

        /* Entrada plop de NOTICIAS al scrollear (título + caja). */
        '#melmak-bbs__noticias.is-init .mbbs-noticias__titulo,',
        '#melmak-bbs__noticias.is-init .mbbs-noticias__caja{opacity:0;}',
        '#melmak-bbs__noticias.is-init.is-pop .mbbs-noticias__titulo{animation:mbbs-galeria-pop .7s cubic-bezier(.34,1.56,.64,1) both;}',
        '#melmak-bbs__noticias.is-init.is-pop .mbbs-noticias__caja{animation:mbbs-galeria-pop .7s cubic-bezier(.34,1.56,.64,1) .12s both;}',
        '#melmak-bbs__noticias{position:relative;z-index:2;width:100%;background:#fff;padding:clamp(44px,6vw,80px) 20px clamp(20px,3vw,36px);}',
        '.mbbs-noticias__titulo{margin:0 auto clamp(18px,2.5vw,28px);text-align:center;font-family:"Curda Gouda",Rubik,Arial,sans-serif;font-weight:400;font-size:46px;line-height:1;color:var(--ink);}',
        '.mbbs-noticias__caja{max-width:min(1180px,95vw);margin:0 auto;background:#fff;border:3px solid var(--ink);border-radius:26px;padding:clamp(24px,3vw,36px) clamp(22px,3vw,40px);box-sizing:border-box;}',
        '.mbbs-noticias__lista{margin:0;padding-left:24px;color:var(--ink);font-family:Rubik,Arial,sans-serif;font-size:clamp(15px,1.8vw,18px);line-height:1.6;text-align:left;list-style:disc outside !important;}',
        '.mbbs-noticias__lista li{display:list-item !important;}',
        '.mbbs-noticias__lista li{margin:0 0 10px;padding-left:4px;}',
        '.mbbs-noticias__lista li:last-child{margin-bottom:0;}',
        '.mbbs-noticias__lista a{color:var(--ink);font-weight:700;text-decoration:underline;text-underline-offset:3px;}',
        '.mbbs-noticias__lista strong{display:block;font-weight:700;line-height:1.35;}',
        '.mbbs-noticias__lista .mbbs-noticia__texto{display:block;margin-top:2px;}',
        '.mbbs-noticias__caja.mbbs-noticias__caja--eventos{background:#ffee26;}',
        '.mbbs-noticias__caja + .mbbs-noticias__titulo{margin-top:clamp(30px,4vw,48px);}',
        '.mbbs-noticias__lista .mbbs-evento__nombre{font-weight:700;}',
        '.mbbs-noticias__lista .mbbs-evento__detalle{font-weight:400;}',
        '.mbbs-noticias__lista .mbbs-evento__link{margin-left:6px;white-space:nowrap;}',
        '.mbbs-eventos__info{margin:clamp(14px,2vw,18px) 0 0;font-weight:700;line-height:1.45;white-space:pre-line;}',
        '.mbbs-eventos__info:first-child{margin-top:0;}',
        '@media (min-width:768px){.mbbs-noticias__titulo{font-size:92px;}}',
        '@media (max-width:600px){#melmak-bbs__noticias{padding:40px 14px 18px;}.mbbs-noticias__caja{width:min(360px,100%);padding:18px;}.mbbs-noticias__titulo{font-size:46px;}.mbbs-noticias__lista{font-size:14px;padding-left:20px;}}',
        '#melmak-bbs__clima-wrap + #melmak-bbs__galeria{padding-top:64px;}',
        '@media (max-width:900px){',
        '  #melmak-bbs__hero{grid-template-columns:1fr;}',
        '  #melmak-bbs__posts{grid-template-columns:repeat(3,1fr);gap:12px;}',
        '  #melmak-bbs__post{padding:30px 24px 24px;}',
        '  #melmak-bbs__post-question{font-size:14px;}',
        '  #melmak-bbs__post-about{padding-left:54px;}',
        '  #melmak-bbs__post-question{padding-left:54px;}',
        '  #melmak-bbs .mbbs-personaje{left:-6px;width:80px;height:80px;}',
        '}',
        '@media (max-width:600px){',
        '  #melmak-bbs__posts{grid-template-columns:1fr;justify-items:center;gap:44px;}',
        '  #melmak-bbs__post{width:min(374px,100%);padding:34px 30px 30px;}',
        '  #melmak-bbs__title span.mbbs-line2{transform:none;}',
        '  #melmak-bbs__hero{gap:18px;margin-top:clamp(32px,6vh,72px);}',
        '  #melmak-bbs__copy{text-align:center;}',
        '  #melmak-bbs__kicker{margin-right:auto;margin-left:auto;}',
        '  #melmak-bbs__title span{margin-left:auto;margin-right:auto;}',
        '  #melmak-bbs__mascot{width:min(180px,52vw);transform:none;}',
        '  #melmak-bbs__head{justify-content:center;margin-bottom:44px;}',
        '  #melmak-bbs__head:after{display:none;}',
        '  #melmak-bbs__head-title{text-align:center;}',
        '  #melmak-bbs__post-about{padding-left:64px;}',
        '  #melmak-bbs__post-question{padding-left:64px;}',
        '  #melmak-bbs .mbbs-personaje{left:-8px;width:112px;height:112px;}',
        '  .mbbs-clima-icono{width:26px;height:26px;}',
        '}',

        '#melmak-bbs__merit{position:relative;width:100%;background:#fff;',
        '  padding:clamp(26px,3vw,44px) 20px clamp(30px,5vw,60px);}',
        '#melmak-bbs__merit *{box-sizing:border-box;margin:0;',
        '  font-family:"vinyl","Curda Gouda",Rubik,Arial,sans-serif;}',
        '#melmak-bbs__merit .mbms-merit__caja{position:relative;max-width:min(1180px,95vw);margin:0 auto;background:#fff;border:3px solid var(--ink);border-radius:26px;',
        '  padding:clamp(30px,4vw,40px) clamp(24px,3vw,32px) clamp(30px,4vw,40px);',
        '  min-height:clamp(110px,15vw,160px);}',
        '.mbms-merit__pilula{position:absolute;z-index:2;top:-24px;left:-14px;transform:none;white-space:nowrap;',
        '  background:var(--ink);color:#fff;border-radius:14px;',
        '  padding:10px 22px;font-size:clamp(13px,1.6vw,17px);font-weight:400;',
        '  letter-spacing:.06em;text-transform:uppercase;line-height:1.25;}',
        '.mbms-merit__texto{white-space:pre-line;margin:0;padding-top:8px;',
        '  font-size:clamp(14px,1.8vw,18px);line-height:1.55;color:var(--ink);text-align:justify;text-transform:uppercase;}',

        '.mbms-merit__aviso{position:absolute;z-index:2;bottom:-24px;right:-14px;background:var(--bg);',
        '  border:3px solid var(--ink);border-radius:14px;box-shadow:5px 5px 0 var(--ink);',
        '  padding:10px 22px;font-family:"vinyl","Curda Gouda",Rubik,Arial,sans-serif;',
        '  font-size:clamp(13px,1.6vw,17px);line-height:1.25;text-align:center;color:var(--ink);',
        '  width:max-content;max-width:calc(100% - 36px);white-space:normal;opacity:0;transform:rotate(var(--mbo-rot,-3deg));}',
        '.mbms-merit__aviso.is-in{animation:mbo-slam .6s cubic-bezier(.34,1.56,.64,1) both;}',
        '.mbms-merit__mascota{position:absolute;z-index:3;top:-96px;right:-38px;width:132px;height:132px;',
        '  object-fit:contain;transform:rotate(-6deg);pointer-events:none;',
        '  animation:mbmp-girar 1.6s steps(1,end) infinite;}',
        '@keyframes mbmp-girar{0%{transform:rotate(-6deg);}',
        '  50%{transform:rotate(14deg);}',
        '  100%{transform:rotate(-6deg);}}',
        '@keyframes mbo-slam{from{opacity:0;transform:translateY(60px) rotate(calc(var(--mbo-rot,0deg) + 25deg)) scale(.6);}',
        '  to{opacity:1;transform:translateY(0) rotate(var(--mbo-rot,0deg)) scale(1);}}',
        '@media (max-width:600px){',
        '  #melmak-bbs__merit{padding-top:clamp(96px,24vw,120px);padding-left:14px;padding-right:14px;padding-bottom:64px;}',
        '  #melmak-bbs__merit .mbms-merit__caja{width:min(360px,88vw);max-width:calc(100% - 24px);min-height:100px;padding:18px 18px 18px;}',
        '  .mbms-merit__pilula{white-space:nowrap;width:auto;max-width:100%;font-size:12px;padding:9px 14px;letter-spacing:0;top:-16px;left:50%;transform:translateX(-50%);}',
        '  .mbms-merit__texto{font-size:12.5px;line-height:1.55;}',
        '  .mbms-merit__aviso{right:0;left:0;bottom:-34px;width:auto;max-width:none;font-size:11.5px;',
        '    line-height:1.3;padding:9px 14px;transform:rotate(-2deg);box-shadow:none;}',
        '  .mbms-merit__mascota{width:88px;height:88px;top:-108px;left:calc(50% - 44px);right:auto;transform:rotate(-4deg);}',
        '  #melmak-bbs__galeria{padding:58px 0 40px;}',
        '  #melmak-bbs__clima-wrap + #melmak-bbs__galeria{padding-top:40px;}',
        '  .mbbs-galeria-card__img{border-radius:14px;}',
        '  .mbbs-galeria-sticker{width:clamp(56px,13vw,80px);}',
        '  .mbbs-galeria-slide.is-c{transform:scale(1.12);}',
        '  .mbbs-galeria-slide.is-r1{transform:translate(14px,6px) rotate(3deg);}',
        '  .mbbs-galeria-slide.is-r2{transform:translate(14px,-34px) rotate(-3deg);}',
        '  .mbbs-galeria-slide.is-l1{transform:translate(-14px,6px) rotate(-3deg);}',
        '  .mbbs-galeria-slide.is-l2{transform:translate(-14px,-34px) rotate(3deg);}',
        '}',
        '@media (prefers-reduced-motion:reduce){',
        '  .mbbs-barra-inner{animation:none;}',
        '  .mbbs-barra:before,.mbbs-barra:after{animation:none;}',
        '  #melmak-bbs-root::before{animation:none;}',
        '  .melmak-onda-anuncio{animation:none;}',
        '  #melmak-bbs__galeria.is-pop .mbbs-galeria-viewport{animation:none;}',
        '  #melmak-bbs__noticias.is-init .mbbs-noticias__titulo,',
        '  #melmak-bbs__noticias.is-init .mbbs-noticias__caja{opacity:1;}',
        '  #melmak-bbs__noticias.is-init.is-pop .mbbs-noticias__titulo,',
        '  #melmak-bbs__noticias.is-init.is-pop .mbbs-noticias__caja{animation:none;}',
        '  .mbbs-galeria-track,.mbbs-galeria-slide{transition:none;}',
        '  .mbbs-galeria-track.is-moved .mbbs-galeria-sticker{animation:none;}',
        '  .mbms-merit__aviso{animation:none;opacity:1;}',
        '  .mbms-merit__mascota{animation:none;}',
        '  .mbbs-scroll-hint{animation:none;}',
        '  #melmak-bbs__hero{transition:none;}',
        '}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);

    var CARRUSEL_TEXTOS = [
        { t: 'TIEMPO DE ELABORACIÓN DE PRINTS - 1 A 2 DÍAS HÁBILES', c: '#ffffff' },
        { t: 'TIEMPO DE ELABORACIÓN DE STICKERS - 7 A 10 DÍAS HÁBILES', c: COLOR_BG },
        { t: 'ENVÍO GRATIS A SUCURSAL (ANDREANI/CORREO ARGENTINO) EN COMPRAS SUPERIORES A $70.000', c: '#ffffff' }
    ];

    /* ==========================================================
       HELPERS DE CLIMA
       ========================================================== */

    function mapearClima(code) {
        if (code === 0) return 'despejado';
        if (code >= 1 && code <= 3) return 'nublado';
        if (code === 45 || code === 48) return 'niebla';
        if (code >= 51 && code <= 67) return 'lluvia';
        if (code >= 71 && code <= 77) return 'nieve';
        if (code >= 80 && code <= 82) return 'lluvia';
        if (code >= 95) return 'tormenta';
        return 'nublado';
    }

    function crearItemClima(key) {
        var item = document.createElement('span');
        item.className = 'mbbs-clima-item';
        var icono = document.createElement('span');
        icono.className = 'mbbs-clima-icono';
        icono.innerHTML = CLIMA_ICONOS[key] || CLIMA_ICONOS.fallback;
        var txt = document.createElement('span');
        txt.className = 'mbbs-clima-texto';
        txt.textContent = CLIMA_TEXTOS[key] || CLIMA_TEXTOS.fallback;
        item.appendChild(icono);
        item.appendChild(txt);
        return item;
    }

    function crearMitadClima(key) {
        var mitad = document.createElement('div');
        mitad.className = 'mbbs-marquee-half';
        for (var i = 0; i < 3; i++) {
            mitad.appendChild(crearItemClima(key));
        }
        return mitad;
    }

    function crearBarraClima() {
        var wrap = document.createElement('div');
        wrap.id = 'melmak-bbs__clima-wrap';
        var barra = document.createElement('div');
        barra.id = 'melmak-bbs__clima';
        barra.className = 'mbbs-barra';
        barra.setAttribute('aria-label', 'Clima MELMAK');

        var clip = document.createElement('div');
        clip.className = 'mbbs-carrusel-clip';
        var inner = document.createElement('div');
        inner.id = 'melmak-clima-inner';
        inner.className = 'mbbs-barra-inner';

        inner.appendChild(crearMitadClima('fallback'));
        inner.appendChild(crearMitadClima('fallback'));

        clip.appendChild(inner);
        barra.appendChild(clip);
        wrap.appendChild(barra);
        return wrap;
    }

    function pintarClima(key) {
        var barra = document.getElementById('melmak-bbs__clima');
        if (!barra) { return; }
        var items = barra.querySelectorAll('.mbbs-clima-item');
        var icono = CLIMA_ICONOS[key] || CLIMA_ICONOS.fallback;
        var texto = CLIMA_TEXTOS[key] || CLIMA_TEXTOS.fallback;
        for (var i = 0; i < items.length; i++) {
            var ic = items[i].querySelector('.mbbs-clima-icono');
            var tx = items[i].querySelector('.mbbs-clima-texto');
            if (ic) { ic.innerHTML = icono; }
            if (tx) { tx.textContent = texto; }
        }
    }

    function guardarClima(key) {
        try {
            sessionStorage.setItem('melmak-clima', JSON.stringify({ key: key, ts: Date.now() }));
        } catch (e) { }
    }

    function obtenerGeo(url) {
        return fetch(url).then(function (r) {
            if (!r.ok) { throw new Error('geo status ' + r.status); }
            return r.json();
        }).then(function (data) {
            if (!data || data.success === false) { throw new Error('geo no success'); }
            if (!data.latitude || !data.longitude) { throw new Error('geo sin coords'); }
            return data;
        });
    }

    function obtenerClima(lat, lon) {
        var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon + '&current=weather_code';
        return fetch(url).then(function (r) { return r.json(); }).then(function (data) {
            var code = (data && data.current && data.current.weather_code != null) ? data.current.weather_code : 3;
            return mapearClima(code);
        });
    }

    function cargarClima() {
        // 1. Cache (1 hora)
        try {
            var raw = sessionStorage.getItem('melmak-clima');
            if (raw) {
                var cache = JSON.parse(raw);
                if (cache && cache.ts && (Date.now() - cache.ts < 3600000) && cache.key) {
                    pintarClima(cache.key);
                    return;
                }
            }
        } catch (e) { }

        // 2. Primer intento: ipwho.is
        obtenerGeo('https://ipwho.is/')
            .then(function (geo) { return obtenerClima(geo.latitude, geo.longitude); })
            .then(function (key) {
                guardarClima(key);
                pintarClima(key);
            })
            .catch(function () {
                // 3. Fallback: ipapi.co
                return obtenerGeo('https://ipapi.co/json/')
                    .then(function (geo) { return obtenerClima(geo.latitude, geo.longitude); })
                    .then(function (key) {
                        guardarClima(key);
                        pintarClima(key);
                    });
            })
            .catch(function () {
                // 4. Último recurso: texto genérico
                pintarClima('fallback');
            });
    }

    /* ==========================================================
       CONSTRUCCIÓN DE LA SECCIÓN
       ========================================================== */

    function crearSeccion() {
        var sec = document.createElement('section');
        sec.id = 'melmak-bbs';
        sec.setAttribute('aria-label', 'Consulta de la comunidad');

        var panel = document.createElement('div');
        panel.className = 'mbbs-panel';
        panel.setAttribute('aria-hidden', 'true');
        sec.appendChild(panel);

        var inner = document.createElement('div');
        inner.id = 'melmak-bbs__inner';

        var hero = document.createElement('div');
        hero.id = 'melmak-bbs__hero';
        hero.style.opacity = '0';
        hero.style.transform = 'scale(.5)';

        var copy = document.createElement('div');
        copy.id = 'melmak-bbs__copy';
        var kicker = document.createElement('span');
        kicker.id = 'melmak-bbs__kicker';
        kicker.textContent = TEXTO.kicker;
        copy.appendChild(kicker);

        var h2 = document.createElement('h2');
        h2.id = 'melmak-bbs__title';
        var l1 = document.createElement('span');
        l1.textContent = TEXTO.titulo1;
        var l2 = document.createElement('span');
        l2.className = 'mbbs-line2';
        l2.textContent = TEXTO.titulo2;
        h2.appendChild(l1);
        h2.appendChild(l2);
        copy.appendChild(h2);
        hero.appendChild(copy);

        var art = document.createElement('div');
        art.id = 'melmak-bbs__art';

        var img = document.createElement('img');
        img.id = 'melmak-bbs__mascot';
        img.src = TEXTO.mascotaHero;
        img.alt = 'Personaje MELMAK';
        img.decoding = 'async';
        art.appendChild(img);
        hero.appendChild(art);

        var hint = document.createElement('div');
        hint.className = 'mbbs-scroll-hint';
        hint.setAttribute('aria-hidden', 'true');
        hero.appendChild(hint);

        inner.appendChild(hero);

        var scrollBlock = document.createElement('div');
        scrollBlock.id = 'melmak-bbs__scroll-block';
        var head = document.createElement('div');
        head.id = 'melmak-bbs__head';
        var headTitle = document.createElement('h3');
        headTitle.id = 'melmak-bbs__head-title';
        headTitle.textContent = 'LO QUE ESTÁS PREGUNTANDO';
        head.appendChild(headTitle);
        scrollBlock.appendChild(head);

        var ul = document.createElement('ul');
        ul.id = 'melmak-bbs__posts';

        for (var i = 0; i < POSTS.length; i++) {
            var p = POSTS[i];
            var li = document.createElement('li');
            li.id = 'melmak-bbs__post';

            var wrap = document.createElement('div');
            wrap.className = 'mbbs-personaje-wrap';
            var imgBadge = document.createElement('img');
            imgBadge.className = 'mbbs-personaje';
            imgBadge.src = TEXTO.mascotaBadge;
            imgBadge.alt = '';
            imgBadge.decoding = 'async';
            wrap.appendChild(imgBadge);
            li.appendChild(wrap);

            var about = document.createElement('div');
            about.id = 'melmak-bbs__post-about';

            var av = document.createElement('div');
            av.id = 'melmak-bbs__post-avatar';
            av.textContent = String(i + 1);
            about.appendChild(av);

            var name = document.createElement('span');
            name.id = 'melmak-bbs__post-name';
            name.textContent = p.nombre;
            about.appendChild(name);
            li.appendChild(about);

            var q = document.createElement('p');
            q.id = 'melmak-bbs__post-question';
            q.textContent = p.pregunta;
            li.appendChild(q);

            ul.appendChild(li);
        }
        scrollBlock.appendChild(ul);
        inner.appendChild(scrollBlock);

        var carrusel = document.createElement('div');
        carrusel.id = 'melmak-bbs__carrusel';
        carrusel.className = 'mbbs-barra';
        var barra = document.createElement('div');
        barra.id = 'melmak-bbs__carrusel-inner';
        barra.className = 'mbbs-barra-inner';
        var clip = document.createElement('div');
        clip.className = 'mbbs-carrusel-clip';
        clip.appendChild(barra);
        carrusel.appendChild(clip);

        function crearMitad() {
            var mitad = document.createElement('div');
            mitad.className = 'mbbs-marquee-half';
            for (var r = 0; r < 2; r++) {
                for (var w = 0; w < CARRUSEL_TEXTOS.length; w++) {
                    var it = document.createElement('span');
                    it.className = 'mbbs-marquee-item';
                    it.textContent = CARRUSEL_TEXTOS[w].t;
                    it.style.color = CARRUSEL_TEXTOS[w].c;
                    mitad.appendChild(it);
                }
            }
            return mitad;
        }
        barra.appendChild(crearMitad());
        barra.appendChild(crearMitad());

        sec.appendChild(inner);
        sec.appendChild(carrusel);
        var noticias = crearNoticias();
        if (noticias) { sec.appendChild(noticias); }
        sec.appendChild(crearBarraClima());
        sec.appendChild(crearGaleria());
        sec.appendChild(crearMerit());
        return sec;
    }

    function linkSeguro(url) {
        var u = url ? String(url).trim() : '';
        return /^(https?:\/\/|\/|#|mailto:)/i.test(u) ? u : '';
    }

    function crearItemEvento(ev) {
        var li = document.createElement('li');
        li.className = 'mbbs-evento';

        if (ev.nombre) {
            var nombre = document.createElement('b');
            nombre.className = 'mbbs-evento__nombre';
            nombre.textContent = ev.nombre;
            li.appendChild(nombre);
        }

        var partes = [];
        if (ev.cuando) { partes.push(ev.cuando); }
        if (ev.lugar) { partes.push(ev.lugar); }
        if (partes.length) {
            var detalle = document.createElement('span');
            detalle.className = 'mbbs-evento__detalle';
            detalle.textContent = (ev.nombre ? ' — ' : '') + partes.join(' — ');
            li.appendChild(detalle);
        }

        var link = linkSeguro(ev.link);
        if (link) {
            li.appendChild(document.createTextNode('. '));
            var a = document.createElement('a');
            a.className = 'mbbs-evento__link';
            a.href = link;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = 'MÁS INFO';
            li.appendChild(a);
        }

        return li;
    }

    function crearItemNoticia(n) {
        var li = document.createElement('li');
        var tit = document.createElement('strong');
        tit.className = 'mbbs-noticia__titulo';
        tit.textContent = n.titulo;
        var cuerpo = document.createElement('span');
        cuerpo.className = 'mbbs-noticia__texto';
        cuerpo.textContent = n.texto;
        var link = linkSeguro(n.link);

        if (n.titulo && link) {
            var a = document.createElement('a');
            a.href = link;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.appendChild(tit);
            li.appendChild(a);
        } else if (n.titulo) {
            li.appendChild(tit);
        }

        if (n.texto && !n.titulo && link) {
            var a2 = document.createElement('a');
            a2.href = link;
            a2.target = '_blank';
            a2.rel = 'noopener noreferrer';
            a2.appendChild(cuerpo);
            li.appendChild(a2);
        } else if (n.texto) {
            li.appendChild(cuerpo);
        }

        return li;
    }

    function crearNoticias() {
        var datos = (typeof CONTENIDO_NOTICIAS !== 'undefined' && CONTENIDO_NOTICIAS) ? CONTENIDO_NOTICIAS : {};

        var eventos = [];
        var listaEventos = datos.eventos || [];
        for (var e = 0; e < listaEventos.length; e++) {
            var ev = listaEventos[e];
            if (!ev) { continue; }
            var nombre = ev.nombre ? String(ev.nombre).trim() : '';
            var cuando = ev.cuando ? String(ev.cuando).trim() : '';
            var lugar = ev.lugar ? String(ev.lugar).trim() : '';
            var linkEv = ev.link ? String(ev.link).trim() : '';
            if (!nombre && !cuando && !lugar) { continue; }
            eventos.push({ nombre: nombre, cuando: cuando, lugar: lugar, link: linkEv });
        }

        var noticias = [];
        var listaNoticias = datos.noticias || [];
        for (var i = 0; i < listaNoticias.length; i++) {
            var n = listaNoticias[i];
            if (!n) { continue; }
            var _t = n.titulo ? String(n.titulo).trim() : '';
            var _b = n.texto ? String(n.texto).trim() : '';
            if (!_t && !_b) { continue; }
            noticias.push({ titulo: _t, texto: _b, link: n.link ? String(n.link).trim() : '' });
        }

        var infoEventos = datos.infoEventos ? String(datos.infoEventos).trim() : '';

        if (!eventos.length && !infoEventos && !noticias.length) { return null; }

        var s = document.createElement('section');
        s.id = 'melmak-bbs__noticias';
        s.setAttribute('aria-label', 'Eventos y noticias MELMAK');

        if (eventos.length || infoEventos) {
            var hEv = document.createElement('h2');
            hEv.className = 'mbbs-noticias__titulo';
            hEv.textContent = (datos.tituloEventos ? String(datos.tituloEventos).trim() : '') || 'EVENTOS CONFIRMADOS';
            s.appendChild(hEv);

            var cajaEv = document.createElement('div');
            cajaEv.className = 'mbbs-noticias__caja mbbs-noticias__caja--eventos';
            if (eventos.length) {
                var ulEv = document.createElement('ul');
                ulEv.className = 'mbbs-noticias__lista';
                for (var k = 0; k < eventos.length; k++) {
                    ulEv.appendChild(crearItemEvento(eventos[k]));
                }
                cajaEv.appendChild(ulEv);
            }
            if (infoEventos) {
                var pInfo = document.createElement('p');
                pInfo.className = 'mbbs-eventos__info';
                pInfo.textContent = infoEventos;
                cajaEv.appendChild(pInfo);
            }
            s.appendChild(cajaEv);
        }

        if (noticias.length) {
            var h = document.createElement('h2');
            h.className = 'mbbs-noticias__titulo';
            h.textContent = (datos.tituloNoticias ? String(datos.tituloNoticias).trim() : '') || 'NOTICIAS';
            s.appendChild(h);

            var caja = document.createElement('div');
            caja.className = 'mbbs-noticias__caja';
            var ul = document.createElement('ul');
            ul.className = 'mbbs-noticias__lista';
            for (var j = 0; j < noticias.length; j++) {
                ul.appendChild(crearItemNoticia(noticias[j]));
            }
            caja.appendChild(ul);
            s.appendChild(caja);
        }

        var sinMovimientoNoticias = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!sinMovimientoNoticias && 'IntersectionObserver' in window) {
            s.classList.add('is-init');
            var ioNoticias = new IntersectionObserver(function (ent) {
                for (var m = 0; m < ent.length; m++) {
                    if (ent[m].isIntersecting) {
                        s.classList.add('is-pop');
                        ioNoticias.disconnect();
                        return;
                    }
                }
            }, { threshold: 0.2 });
            requestAnimationFrame(function () { ioNoticias.observe(s); });
        }

        return s;
    }

    function crearGaleria() {
        var CLONES = 4;
        var TOTAL = FOTOS.length;
        var PASO_MS = 4000;

        var g = document.createElement('div');
        g.id = 'melmak-bbs__galeria';
        g.setAttribute('aria-label', 'Galería de trabajos MELMAK');

        var viewport = document.createElement('div');
        viewport.className = 'mbbs-galeria-viewport';
        var track = document.createElement('div');
        track.className = 'mbbs-galeria-track';
        viewport.appendChild(track);
        g.appendChild(viewport);

        function crearSlide(f, oculto) {
            var slide = document.createElement('div');
            slide.className = 'mbbs-galeria-slide';
            if (oculto) { slide.setAttribute('aria-hidden', 'true'); }
            var card = document.createElement('div');
            card.className = 'mbbs-galeria-card';
            var marco = document.createElement('div');
            marco.className = 'mbbs-galeria-card__img';
            var im = document.createElement('img');
            im.src = f.src;
            im.alt = oculto ? '' : (f.alt || '');
            im.decoding = 'async';
            im.loading = 'lazy';
            marco.appendChild(im);
            card.appendChild(marco);
            if (f.sticker) {
                var tag = document.createElement('img');
                tag.className = 'mbbs-galeria-sticker';
                tag.src = f.sticker;
                tag.alt = '';
                tag.decoding = 'async';
                card.appendChild(tag);
            }
            slide.appendChild(card);
            return slide;
        }

        var orden = [];
        for (var c = 0; c < CLONES; c++) { orden.push(FOTOS[(TOTAL - CLONES + c + TOTAL) % TOTAL]); }
        for (var r = 0; r < TOTAL; r++) { orden.push(FOTOS[r]); }
        for (var t = 0; t < CLONES; t++) { orden.push(FOTOS[t % TOTAL]); }
        for (var s = 0; s < orden.length; s++) {
            track.appendChild(crearSlide(orden[s], s < CLONES || s >= CLONES + TOTAL));
        }
        var slides = track.children;

        var activo = CLONES;
        var perPage = window.innerWidth >= 768 ? 4 : 2;
        var temporizador = null;

        function pintar(animar) {
            var vw = viewport.clientWidth;
            var gap = window.innerWidth >= 768 ? 53 : 50;
            var ancho = (vw - (perPage - 1) * gap) / perPage;
            for (var i = 0; i < slides.length; i++) {
                var sl = slides[i];
                if (!animar) { sl.style.transition = 'none'; }
                sl.style.width = ancho + 'px';
                sl.style.marginRight = gap + 'px';
                sl.classList.remove('is-c', 'is-r1', 'is-r2', 'is-l1', 'is-l2');
                var rel = i - activo;
                if (rel === 0) { sl.classList.add('is-c'); }
                else if (rel === 1) { sl.classList.add('is-r1'); }
                else if (rel === 2) { sl.classList.add('is-r2'); }
                else if (rel === -1) { sl.classList.add('is-l1'); }
                else if (rel === -2) { sl.classList.add('is-l2'); }
            }
            var x = vw / 2 - ancho / 2 - activo * (ancho + gap);
            if (!animar) { track.style.transition = 'none'; }
            track.style.transform = 'translateX(' + x + 'px)';
            if (!animar) {
                void track.offsetWidth;
                track.style.transition = '';
                for (var k = 0; k < slides.length; k++) { slides[k].style.transition = ''; }
            }
        }

        function avanzar() {
            activo++;
            track.classList.add('is-moved');
            clearTimeout(track.__moved);
            track.__moved = setTimeout(function () { track.classList.remove('is-moved'); }, 2400);
            pintar(true);
            if (activo >= CLONES + TOTAL) {
                setTimeout(function () {
                    activo = CLONES;
                    track.classList.remove('is-moved');
                    clearTimeout(track.__moved);
                    pintar(false);
                }, 650);
            }
        }

        function reposicionar() {
            var pp = window.innerWidth >= 768 ? 4 : 2;
            if (pp !== perPage) {
                perPage = pp;
                if (activo >= CLONES + TOTAL) { activo = CLONES; }
            }
            pintar(false);
        }

        var sinMovimiento = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        function arrancar() { if (!temporizador) { temporizador = setInterval(avanzar, PASO_MS); } }

        function popEntrada() {
            var gal = document.getElementById('melmak-bbs__galeria');
            if (!gal || sinMovimiento) { return; }
            if (!('IntersectionObserver' in window)) { gal.classList.add('is-pop'); return; }
            var io = new IntersectionObserver(function (ent) {
                for (var i = 0; i < ent.length; i++) {
                    if (ent[i].isIntersecting) {
                        gal.classList.add('is-pop');
                        io.disconnect();
                        return;
                    }
                }
            }, { threshold: 0.25 });
            io.observe(gal);
        }

        function iniciar() {
            pintar(false);
            if (!sinMovimiento) { arrancar(); }
            popEntrada();
        }
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () { requestAnimationFrame(iniciar); }, { once: true });
        } else {
            requestAnimationFrame(iniciar);
        }
        window.addEventListener('resize', reposicionar, { passive: true });

        return g;
    }

    function crearMerit() {
        var m = document.createElement('div');
        m.id = 'melmak-bbs__merit';
        var caja = document.createElement('div');
        caja.className = 'mbms-merit__caja';
        var pilula = document.createElement('span');
        pilula.className = 'mbms-merit__pilula';
        pilula.textContent = 'STICKERS ACÁ, STICKERS ALLÁ, EN TODOS LADOS';
        var texto = document.createElement('p');
        texto.className = 'mbms-merit__texto';
        texto.textContent = [
            'Serigrafía, solvente/ecosolvente, sublimación, láser... existen stickers de todo tipo de impresión y materiales. ',
            'En MELMAK, utilizamos TECNOLOGÍA UV sobre VINILO PREMIUM, la cual ofrece una alta resistencia a la decoloración por luz solar, ',
            'la humedad, los roces y la intemperie, prolongando su vida útil en exteriores.'
        ].join('').toUpperCase();
        caja.appendChild(pilula);
        caja.appendChild(texto);
        var aviso = document.createElement('div');
        aviso.className = 'mbms-merit__aviso';
        aviso.textContent = 'NO NOS GUSTAN LAS IMPRESIONES PIXELADAS, BORROSAS NI DESCOLORIDAS';
        caja.appendChild(aviso);
        var mascota = document.createElement('img');
        mascota.className = 'mbms-merit__mascota';
        mascota.src = 'https://d22fxaf9t8d39k.cloudfront.net/a1f4a734c2b09ca6ff5f40dd4c066234397b2d26bb2283f8d28901b0fc55f21820700.png';
        mascota.alt = '';
        mascota.decoding = 'async';
        caja.appendChild(mascota);
        m.appendChild(caja);
        return m;
    }

    root.appendChild(crearSeccion());

    /* Arrancar la barra de clima (async, no bloquea el render) */
    cargarClima();

    var heroPlop = document.getElementById('melmak-bbs__hero');
    if (heroPlop) {
        function plopHero() {
            heroPlop.style.opacity = '1';
            heroPlop.style.transform = 'scale(1)';
        }
        if (window.__melmakBienvenida) {
            window.addEventListener('melmak-entrar', plopHero);
        } else {
            requestAnimationFrame(function () {
                requestAnimationFrame(plopHero);
            });
        }
    }

    (function animarMbo() {
        var cards = document.querySelectorAll('#melmak-bbs__merit .mbms-merit__aviso');
        if (!cards.length) { return; }

        function activarSiVisible(c) {
            if (c.classList.contains('is-in')) { return; }
            var r = c.getBoundingClientRect();
            var vh = window.innerHeight || document.documentElement.clientHeight;
            if (r.top < vh && r.bottom > 0) { c.classList.add('is-in'); }
        }

        cards.forEach(activarSiVisible);

        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (es) {
                es.forEach(function (e) {
                    if (e.isIntersecting) {
                        e.target.classList.add('is-in');
                        io.unobserve(e.target);
                    }
                });
            }, { threshold: 0 });
            cards.forEach(function (c) { io.observe(c); });
        } else {
            cards.forEach(function (c) { c.classList.add('is-in'); });
        }

        window.addEventListener('scroll', function () {
            cards.forEach(activarSiVisible);
        }, { passive: true });

        window.addEventListener('load', function () {
            cards.forEach(activarSiVisible);
            setTimeout(function () {
                cards.forEach(function (c) { c.classList.add('is-in'); });
            }, 1200);
        }, { passive: true });
        setTimeout(function () {
            cards.forEach(function (c) { c.classList.add('is-in'); });
        }, 2500);
    })();

    function aplicarScroll(el) {
        if (!el) { return; }
        var r = el.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        var p = (vh * 0.65 - r.top) / (vh * 0.3);
        if (p < 0) { p = 0; }
        if (p > 1) { p = 1; }
        el.style.opacity = p.toFixed(3);
        el.style.transform = 'translateY(' + Math.round((1 - p) * 48) + 'px)';
    }

    function animacionScroll() {
        var esMovil = window.innerWidth <= 600;
        if (esMovil) {

            var lis = document.querySelectorAll('#melmak-bbs__post');
            for (var i = 0; i < lis.length; i++) { aplicarScroll(lis[i]); }
            aplicarScroll(document.getElementById('melmak-bbs__head'));
            return;
        }

        aplicarScroll(document.getElementById('melmak-bbs__scroll-block'));
    }
    window.addEventListener('resize', animacionScroll, { passive: true });
    animacionScroll();

    var hintEl = document.querySelector('.mbbs-scroll-hint');
    function ocultarHint() {
        if (hintEl) { hintEl.style.opacity = (window.scrollY > 60) ? '0' : '1'; }
    }
    ocultarHint();

    var _scrollTickBbs = false;
    window.addEventListener('scroll', function () {
        if (_scrollTickBbs) return;
        _scrollTickBbs = true;
        requestAnimationFrame(function () {
            animacionScroll();
            ocultarHint();
            _scrollTickBbs = false;
        });
    }, { passive: true });
})();