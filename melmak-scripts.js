function debounce(func, wait) {
  var timeout;
  return function () {
    clearTimeout(timeout);
    timeout = setTimeout(func, wait);
  };
}

/* El tema dibuja un degradado gris al pie del carrusel del modal (parece una
   sombra sobre la imagen). Lo quitamos siempre, también en productos sin holo. */
(function () {
  var s = document.createElement('style');
  s.textContent = '.product-modal__carrousel::after, #product-modal .product-modal__carrousel::after { display: none !important; }';
  document.head.appendChild(s);
})();

(function () {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  (function () {
    var s = document.createElement('style');
    s.appendChild(document.createTextNode(
      '[class*="product-offer"] { z-index: 999 !important; pointer-events: none !important; }' +
      '.product-vip__carrousel-image { box-shadow: none !important; transition: transform .05s ease-out, filter .05s ease-out; will-change: transform; cursor: pointer; }' +
      '.products-feed__product-wrapper, .products-feed__product-wrapper:hover, .block-products-feed__product-wrapper, .block-products-feed__product-wrapper:hover, .block-products-set__product-wrapper, .block-products-set__product-wrapper:hover { box-shadow: none !important; }' +
      '.block-products-feed__product-media, .products-feed__product-media, .product-preview-carrousel__item { position: relative; overflow: hidden; }' +
      '.melmak-glare { position: absolute; top: 0; left: 0; width: 100%; height: 100%; pointer-events: none; z-index: 99; opacity: 0; transition: opacity .3s ease; mix-blend-mode: color-dodge; }' +
      '.product-modal__carrousel, .product-modal__carrousel .uk-slider-items { overflow: visible !important; }'
    ));
    document.head.appendChild(s);
  })();

  function atar() {
    var catalogos = document.querySelectorAll('.block-products-feed__product-media, .products-feed__product-media, .product-preview-carrousel__item');
    for (var i = 0; i < catalogos.length; i++) (function (c) {
      if (c.getAttribute('data-mxm-tilt')) return;
      var img = c.querySelector('img');
      if (!img) return;
      c.setAttribute('data-mxm-tilt', '1');
      var glare = c.querySelector('.melmak-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'melmak-glare';
        c.appendChild(glare);
      }
      c.addEventListener('mousemove', function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        c.style.transform = 'perspective(400px) rotateX(' + ((0.5 - y) * 25) + 'deg) rotateY(' + ((x - 0.5) * 30) + 'deg) scale(1.10)';
        c.style.transition = 'transform .05s ease-out';
        c.style.zIndex = '50';
        glare.style.opacity = '1';
        glare.style.background = 'radial-gradient(circle at ' + (x * 100) + '% ' + (y * 100) + '%, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0) 55%)';
      });
      c.addEventListener('mouseleave', function () {
        c.style.transform = 'perspective(400px) rotateX(0deg) rotateY(0deg) scale(1)';
        c.style.transition = 'transform .3s ease-out';
        c.style.zIndex = '1';
        glare.style.opacity = '0';
      });
    })(catalogos[i]);

    var vips = document.querySelectorAll('.product-vip__carrousel-image, .product-modal-image');
    for (var j = 0; j < vips.length; j++) (function (img) {
      if (img.getAttribute('data-mxm-tilt')) return;
      img.setAttribute('data-mxm-tilt', '1');
      img.addEventListener('mousemove', function (e) {
        var r = img.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;
        var objetivo = img.closest && img.closest('.melkh-holo-wrap') ? img.closest('.melkh-holo-wrap') : img;
        objetivo.style.transform = 'perspective(500px) rotateX(' + ((0.5 - y) * 20) + 'deg) rotateY(' + ((x - 0.5) * 20) + 'deg) scale(1.05)';
        objetivo.style.transition = 'transform .05s ease-out';
        var brightness = 1 + (0.5 - y) * 0.60;
        img.style.filter = 'brightness(' + brightness + ')';
        img.style.transition = 'transform .05s ease-out, filter .05s ease-out';
      });
      img.addEventListener('mouseleave', function () {
        var objetivo = img.closest && img.closest('.melkh-holo-wrap') ? img.closest('.melkh-holo-wrap') : img;
        objetivo.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) scale(1)';
        objetivo.style.transition = 'transform .3s ease-out';
        img.style.filter = 'brightness(1)';
        img.style.transition = 'transform .3s ease-out, filter .3s ease-out';
      });
    })(vips[j]);
  }

  // La vista previa del modal se crea después: el módulo holográfico llama a
  // esta función cuando ya envolvió la imagen, para engancharle el tilt.
  window.melmakTilt = atar;

  atar();
  document.addEventListener('DOMContentLoaded', atar);
  if (window.MutationObserver) {
    var observerTilt = new MutationObserver(debounce(atar, 250));
    var contenedorTilt = document.querySelector('.products-feed__products, .block-products-feed__products, .product-vip, .product-preview-carrousel, .products-feed__content');
    if (contenedorTilt) {
      observerTilt.observe(contenedorTilt, { childList: true, subtree: true });
    } else {
      observerTilt.observe(document.body, { childList: true, subtree: true });
    }
  } else {
    setInterval(atar, 1000);
  }
})();

(function () {
  function limpiarTexto(elemento) { return (elemento.textContent || '').replace(/\s+/g, ' ').trim(); }
  function obtenerClave(href) {
    try {
      var url = new URL(href, window.location.origin);
      var ruta = url.pathname.replace(/\/+$/, '');
      if (url.origin !== window.location.origin || !ruta || ruta === '/' || ruta === '/productos') return null;
      return ruta.toLowerCase();
    } catch (error) { return null; }
  }
  function crearArbol() {
    var listaOriginal = document.querySelector('.products-feed__categories-list');
    var enlacesMenuSuperior = document.querySelectorAll('.header-menu__desktop-list__container-list a.desktop-list-link__text');
    if (!enlacesMenuSuperior.length) return false;
    var filtros = document.querySelectorAll('.products-feed__filter');
    if (!filtros.length && document.querySelector('.cat-arbol[data-recursivo="ok"]')) return true;
    var categorias = {};
    var principales = [];
    var orden = 0;
    function guardarCategoria(enlace, esPrincipal) {
      var nombre = limpiarTexto(enlace);
      var clave = obtenerClave(enlace.href);
      if (!clave || !nombre || /^ver todo/i.test(nombre)) return;
      if (!categorias[clave]) categorias[clave] = { clave: clave, href: enlace.href, nombre: nombre, orden: orden++, hijos: [] };
      if (esPrincipal && principales.indexOf(clave) === -1) principales.push(clave);
    }
    if (listaOriginal) Array.from(listaOriginal.querySelectorAll('a')).forEach(function (enlace) { guardarCategoria(enlace, true); });
    Array.from(enlacesMenuSuperior).forEach(function (enlace) {
      var esBold = enlace.classList.contains('desktop-list-link__text--bold');
      guardarCategoria(enlace, !listaOriginal && esBold);
    });
    Object.keys(categorias).forEach(function (clave) {
      var categoria = categorias[clave];
      var partes = clave.split('/').filter(Boolean);
      for (var nivel = partes.length - 1; nivel > 0; nivel--) {
        var clavePadre = '/' + partes.slice(0, nivel).join('/');
        if (categorias[clavePadre]) { categorias[clavePadre].hijos.push(categoria); break; }
      }
    });
    function primerOrden(categoria) {
      var resultado = categoria.orden;
      categoria.hijos.forEach(function (hijo) { resultado = Math.min(resultado, primerOrden(hijo)); });
      return resultado;
    }
    function ordenarHijos(categoria) {
      categoria.hijos.sort(function (a, b) { return primerOrden(a) - primerOrden(b); });
      categoria.hijos.forEach(ordenarHijos);
    }
    Object.keys(categorias).forEach(function (clave) { ordenarHijos(categorias[clave]); });
    var categoriasPrincipales = principales.map(function (clave) { return categorias[clave]; }).filter(Boolean);
    if (!categoriasPrincipales.length) return false;
    var arbolAnterior = filtros.length ? filtros[0].querySelector('.cat-arbol') : document.querySelector('.cat-arbol');
    if (arbolAnterior) arbolAnterior.remove();
    var arbol = document.createElement('div');
    arbol.className = 'cat-arbol';
    arbol.dataset.recursivo = 'ok';
    function crearNivel(categoriasDelNivel) {
      var ul = document.createElement('ul');
      categoriasDelNivel.forEach(function (categoria) {
        var li = document.createElement('li');
        var enlace = document.createElement('a');
        enlace.href = categoria.href;
        enlace.textContent = categoria.nombre;
        if (categoria.hijos.length) {
          li.className = 'cat-rama';
          var cabeza = document.createElement('div');
          cabeza.className = 'cat-cabeza';
          var flecha = document.createElement('span');
          flecha.className = 'flechita';
          flecha.textContent = '▼';
          cabeza.appendChild(enlace);
          cabeza.appendChild(flecha);
          var hijos = crearNivel(categoria.hijos);
          hijos.className = 'cat-hijos';
          li.appendChild(cabeza);
          li.appendChild(hijos);
        } else { li.appendChild(enlace); }
        ul.appendChild(li);
      });
      return ul;
    }
    arbol.appendChild(crearNivel(categoriasPrincipales));
    function engancharClic(arbolito) {
      arbolito.addEventListener('click', function (evento) {
        var cabeza = evento.target.closest('.cat-cabeza');
        if (!cabeza || !arbolito.contains(cabeza)) return;
        if (evento.target.closest('a')) return;
        cabeza.parentElement.classList.toggle('cat-abierta');
      });
    }
    engancharClic(arbol);
    var AVISO_TEXTO = 'HACÉ CLICK EN LA CATEGORÍA PARA VERLA COMPLETA Y EN LAS FLECHAS PARA VER LAS SUBCATEGORÍAS';
    function armarAviso() {
      var aviso = document.createElement('p');
      aviso.className = 'cat-aviso';
      aviso.textContent = AVISO_TEXTO;
      return aviso;
    }
    if (filtros.length) {
      for (var fi = 0; fi < filtros.length; fi++) {
        var listaDeEsteFiltro = filtros[fi].querySelector('.products-feed__categories-list');
        if (!listaDeEsteFiltro) continue;
        var anterior = listaDeEsteFiltro.previousElementSibling;
        if (anterior && anterior.classList.contains('cat-arbol')) continue;
        var arbolEste = (fi === 0) ? arbol : arbol.cloneNode(true);
        if (arbolEste !== arbol) engancharClic(arbolEste);
        listaDeEsteFiltro.insertAdjacentElement('beforebegin', armarAviso());
        listaDeEsteFiltro.insertAdjacentElement('beforebegin', arbolEste);
      }
    } else {
      var filtroNuevo = document.createElement('div');
      filtroNuevo.className = 'products-feed__filter';
      filtroNuevo.setAttribute('data-mx-cat', '1');
      filtroNuevo.appendChild(armarAviso());
      filtroNuevo.appendChild(arbol);
      var sidebar = document.createElement('div');
      sidebar.className = 'uk-visible@m uk-width-1-5';
      sidebar.appendChild(filtroNuevo);
      var contenedor = document.querySelector('.category-feed_content.products-feed__content, .products-feed__content');
      if (contenedor) {
        var grid = contenedor.querySelector('[uk-grid]');
        var colProductos = null;
        if (grid) {
          var hijos = grid.children;
          for (var ci = 0; ci < hijos.length; ci++) {
            if (hijos[ci].querySelector('.products-feed__products')) { colProductos = hijos[ci]; break; }
          }
        }
        if (grid && colProductos) {
          colProductos.classList.add('uk-width-4-5@m');
          grid.insertBefore(sidebar, grid.firstChild);
        } else { contenedor.insertBefore(sidebar, contenedor.firstChild); }
      }
    }
    return true;
  }
  function iniciar() {
    var intentos = 0;
    function intentar() {
      if (crearArbol()) return;
      intentos++;
      if (intentos >= 20) {
        var listaOriginal = document.querySelector('.products-feed__categories-list');
        if (listaOriginal) listaOriginal.style.setProperty('display', 'block', 'important');
        return;
      }
      setTimeout(intentar, 500);
    }
    intentar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();

(function () {
  var css = [
    '.cat-arbol, .cat-arbol ul { list-style: none; margin: 0; padding: 0; }',
    '.cat-arbol { margin: 0 0 8px; }',
    '.cat-arbol > ul > li > a { display: block; padding: 7px 0; border-bottom: 1px solid rgba(53,53,53,.25); color: #353535 !important; font-weight: 700; text-transform: uppercase; }',
    '.cat-cabeza { display: flex; justify-content: space-between; align-items: center; gap: 8px; cursor: pointer; padding: 7px 0; border-bottom: 1px solid rgba(53,53,53,.25); }',
    '.cat-cabeza a { color: #353535 !important; font-weight: 700; text-transform: uppercase; flex: 1; }',
    '.flechita { font-size: .8rem; padding: 10px 12px; margin-right: -8px; transition: transform .25s ease; }',
    '.cat-abierta > .cat-cabeza .flechita { transform: rotate(180deg); }',
    '.cat-hijos { padding: 0 0 0 4px; max-height: 0; overflow: hidden; transition: max-height .3s ease; }',
    '.cat-abierta > .cat-hijos { max-height: 6000px; }',
    '.cat-hijos a { display: block; margin: 2px 0; padding: 6px 10px; border-radius: 8px; background: #fff; color: #353535 !important; font-size: .82rem; }',
    '.cat-hijos a:hover { opacity: .85; }',
    '.cat-aviso { margin: 0 0 12px; font-size: .72rem; line-height: 1.5; color: #353535; text-transform: uppercase; letter-spacing: .03em; }',
    '.products-feed__filter > .products-feed__filter-title, .products-feed__filter > hr, .products-feed__filter > .products-feed__categories-list { display: none !important; }',
    '@media (max-width: 959px) { .products-feed__products { grid-template-columns: repeat(2, 1fr) !important; } .products-feed__content > .uk-grid > [class*="uk-width-4-5"] { width: 100% !important; } }',
    '.products-feed__product-wrapper, .products-feed__product-wrapper:hover, .block-products-feed__product-wrapper, .block-products-feed__product-wrapper:hover, .block-products-set__product-wrapper, .block-products-set__product-wrapper:hover, .product-vip__carrousel-image { box-shadow: none !important; }',
    '.product-vip__carrousel::after { display: none !important; opacity: 0 !important; }'
  ].join('');
  var estilo = document.createElement('style');
  estilo.appendChild(document.createTextNode(css));
  document.head.appendChild(estilo);
})();

(function () {
  function esCatalogo() {
    var ruta = window.location.pathname.replace(/\/+$/, '');
    return ruta === '/productos';
  }
  function agregarProductos() {
    var breadcrumb = document.querySelector('.category-feed__breadcrumb');
    if (!breadcrumb || esCatalogo() || breadcrumb.getAttribute('data-mx-productos')) return;
    breadcrumb.setAttribute('data-mx-productos', '1');
    var items = breadcrumb.querySelectorAll('.breadcrumb__item');
    if (!items.length) return;
    for (var i = 0; i < items.length; i++) {
      var texto = (items[i].textContent || '').replace(/\s+/g, ' ').trim().toUpperCase();
      if (texto === 'PRODUCTOS') return;
    }
    var primero = items[0];
    var li = document.createElement('li');
    li.className = 'breadcrumb__item';
    var a = document.createElement('a');
    a.href = 'https://www.melmakalcos.com.ar/productos';
    a.className = 'breadcrumb__link text--primary text--primary-hover';
    a.textContent = 'PRODUCTOS';
    li.appendChild(a);
    primero.insertAdjacentElement('afterend', li);
  }
  function iniciar() {
    agregarProductos();
    if (window.MutationObserver) {
      var obsBread = new MutationObserver(debounce(agregarProductos, 300));
      var contenedorBread = document.querySelector('.category-feed__breadcrumb, .breadcrumb, .breadcrumb__item');
      if (contenedorBread && contenedorBread.parentNode) {
        obsBread.observe(contenedorBread.parentNode, { childList: true, subtree: true });
      } else {
        obsBread.observe(document.body, { childList: true, subtree: true });
      }
    } else {
      setInterval(agregarProductos, 1000);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();

function melkRelacionados() {
  var ficha = document.querySelector('section.product-vip, .product-vip');
  if (!ficha || document.getElementById('melk-rel')) return;
  var GENERICAS = {};
  'POSTER POSTERS PACK PACKS STICKER STICKERS PRINT PRINTS LAMINA LAMINAS CUADRO CUADROS VINILO DECO SET COMBO NUEVO NUEVA OFERTA EDICION LIMITADA TAMANO TAMANOS CHICO CHICA GRANDE MEDIANO MINI DE DEL LA EL LOS LAS Y CON PARA X A4 A3 A5'.split(' ').forEach(function (p) { GENERICAS[p] = 1; });
  function limpiar(t) { return (t || '').toUpperCase().replace(/[^A-Z0-9ÁÉÍÓÚÑÜ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function palabras(t) { return limpiar(t).split(' ').filter(function (p) { return p.length > 1 && !/\d/.test(p) && !GENERICAS[p]; }); }
  var ruta = location.pathname.replace(/\/+$/, '');
  var h1 = document.querySelector('.product-vip h1, h1');
  if (!h1) return;
  function rutaDe(href) { try { return new URL(href, location.origin).pathname.replace(/\/+$/, ''); } catch (e) { return ''; } }
  var tema = palabras(h1.textContent).join(' ');
  var categoriaNom = '', categoriaUrl = '';
  var migas = [].slice.call(document.querySelectorAll('.breadcrumb__item a'));
  for (var i = migas.length - 1; i >= 0; i--) {
    var destino = migas[i].getAttribute('href') || '';
    if (!destino) continue;
    var camino = rutaDe(destino);
    if (!camino || camino === '/' || camino === ruta) continue;
    categoriaUrl = camino;
    categoriaNom = limpiar(migas[i].textContent);
    break;
  }
  if (!tema && !categoriaUrl) return;
  function bajar(url) { return fetch(url, { credentials: 'same-origin' }).then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); }); }
  function extraer(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var nodos = doc.querySelectorAll('.products-feed__product');
    var salida = [], vistos = {};
    for (var k = 0; k < nodos.length; k++) {
      var c = nodos[k];
      var a = c.querySelector('.products-feed__product-link');
      var img = c.querySelector('.products-feed__product-image');
      var nom = c.querySelector('.products-feed__product-name');
      var pre = c.querySelector('.products-feed__product-price');
      if (!a || !img || !nom) continue;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('http') !== 0 || rutaDe(href) === ruta || vistos[href]) continue;
      var texto = c.textContent.toUpperCase();
      if (texto.indexOf('SIN STOCK') >= 0 || texto.indexOf('AGOTADO') >= 0) continue;
      var boton = c.querySelector('[class*="product-buttons-buy"]');
      if (boton && boton.className.indexOf('disabled') >= 0) continue;
      vistos[href] = 1;
      salida.push({ url: href, img: img.getAttribute('src') || '', nom: nom.textContent.trim(), pre: pre ? pre.textContent.trim() : '', busca: limpiar(nom.textContent) });
    }
    return salida;
  }
  function porTema() {
    if (!tema) return Promise.resolve(null);
    var tokens = tema.split(' ');
    var consultas = [{ tokens: tokens, texto: tema }];
    // Si el nombre completo devuelve pocos, probamos con la palabra más fuerte
    // (ej. "MORIA CASAN UV" -> "MORIA") para poder completar la fila.
    if (tokens.length > 1) consultas.push({ tokens: [tokens[0]], texto: tokens[0] });

    function buscar(c) {
      return bajar('/search?q=' + encodeURIComponent(c.tokens.join(' '))).then(function (html) {
        var buenos = extraer(html).filter(function (p) {
          for (var k = 0; k < c.tokens.length; k++) {
            if (p.busca.indexOf(c.tokens[k]) < 0) return false;
          }
          return true;
        });
        return { titulo: 'MÁS DE ' + c.texto, items: buenos };
      }).catch(function () { return { titulo: 'MÁS DE ' + c.texto, items: [] }; });
    }

    return Promise.all(consultas.map(buscar)).then(function (resultados) {
      for (var k = 0; k < resultados.length; k++) {
        if (resultados[k].items.length >= 2) return resultados[k];
      }
      return null;
    });
  }
  function porCategoria() {
    if (!categoriaUrl) return Promise.resolve(null);
    return bajar(categoriaUrl).then(function (html) {
      var todos = extraer(html);
      if (!todos.length) return null;
      return { titulo: 'MÁS EN ' + categoriaNom, items: todos };
    }).catch(function () { return null; });
  }
  function porCatalogo() {
    return bajar('/productos').then(function (html) {
      var todos = extraer(html);
      if (!todos.length) return null;
      return { titulo: 'MÁS DE MELMAK', items: todos };
    }).catch(function () { return null; });
  }
  function asegurarEstilo() {
    if (document.getElementById('melk-rel-style')) return;
    var s = document.createElement('style');
    s.id = 'melk-rel-style';
    s.textContent = [
      '@font-face { font-family: \'Curda Gouda\'; src: url("https://cdn.jsdelivr.net/gh/melmakalcos/melmak-js@85a491307507245bd4b7ea4c7ec7127a02123174/Curda%20Gouda.ttf") format("truetype"); font-weight: 400; font-style: normal; font-display: swap; }',
      '.melk-rel { padding: 56px 16px 64px; background: #ffffff; font-family: \'Rubik\', system-ui, sans-serif; color: #353535; }',
      '.melk-rel__caja { max-width: 1150px; margin: 0 auto; }',
      '.melk-rel__titulo { margin: 0 0 28px; font-family: \'Curda Gouda\', \'Rubik\', system-ui, sans-serif; font-size: 40px; font-weight: 400; line-height: 1; text-align: center; text-transform: uppercase; color: #353535; }',
      '.melk-rel__grilla { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 26px 18px; }',
      '.melk-rel__card { display: block; text-decoration: none; color: inherit; }',
      '.melk-rel__foto { position: relative; overflow: hidden; background: #f3f3f3; aspect-ratio: 1 / 1; }',
      '.melk-rel__foto img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform .35s ease; }',
      '.melk-rel__card:hover .melk-rel__foto img { transform: scale(1.05); }',
      '.melk-rel__nombre { margin-top: 10px; font-size: 13px; font-weight: 500; line-height: 1.3; text-align: center; text-transform: uppercase; letter-spacing: .02em; }',
      '.melk-rel__precio { margin-top: 3px; font-size: 13px; font-weight: 700; text-align: center; }',
      '@media (max-width: 959px) { .melk-rel { padding: 40px 14px 48px; } .melk-rel__titulo { font-size: 28px; margin-bottom: 20px; } .melk-rel__grilla { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 12px; } }'
    ].join('');
    document.head.appendChild(s);
  }
  function pintar(datos) {
    if (document.getElementById('melk-rel')) return;
    asegurarEstilo();
    var seccion = document.createElement('section'); seccion.className = 'melk-rel'; seccion.id = 'melk-rel';
    var caja = document.createElement('div'); caja.className = 'melk-rel__caja';
    var titulo = document.createElement('h2'); titulo.className = 'melk-rel__titulo'; titulo.textContent = datos.titulo; caja.appendChild(titulo);
    var grilla = document.createElement('div'); grilla.className = 'melk-rel__grilla';
    for (var k = 0; k < datos.items.length; k++) {
      var p = datos.items[k];
      var card = document.createElement('a'); card.className = 'melk-rel__card'; card.href = p.url;
      var foto = document.createElement('div'); foto.className = 'melk-rel__foto';
      var im = document.createElement('img'); im.src = p.img; im.alt = p.nom; im.loading = 'lazy'; foto.appendChild(im); card.appendChild(foto);
      var nom = document.createElement('div'); nom.className = 'melk-rel__nombre'; nom.textContent = p.nom; card.appendChild(nom);
      if (p.pre) { var pre = document.createElement('div'); pre.className = 'melk-rel__precio'; pre.textContent = p.pre; card.appendChild(pre); }
      grilla.appendChild(card);
    }
    caja.appendChild(grilla); seccion.appendChild(caja); ficha.insertAdjacentElement('afterend', seccion);
  }
  var guardado = null;
  try { guardado = sessionStorage.getItem('melkrel2:' + ruta); } catch (e) { }
  if (guardado) {
    try { var dato = JSON.parse(guardado); if (dato && dato.items && dato.items.length) { pintar(dato); return; } } catch (e) { }
  }
  porTema().then(function (r) { return r || porCategoria(); }).then(function (r) { return r || porCatalogo(); }).then(function (r) {
    if (!r) return;
    r.items = r.items.slice(0, 8); pintar(r);
    try { sessionStorage.setItem('melkrel2:' + ruta, JSON.stringify(r)); } catch (e) { }
  }).catch(function () { });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', melkRelacionados);
else melkRelacionados();

/* ---------- EFECTO HOLOGRÁFICO + INFO ESTÁTICA (VERSIÓN BLINDADA) ---------- */
/* Se usa tanto en la ficha de producto como en la vista previa (modal) de
   /productos. Cada instancia tiene sus propios IDs para no pisarse. */
(function () {
  var estilosListos = false;

  function asegurarEstilos() {
    if (estilosListos) return;
    estilosListos = true;
    if (document.getElementById('melkh-estilo')) return;
    var estilo = document.createElement('style');
    estilo.id = 'melkh-estilo';
    estilo.textContent = [
      '.melkh-holo-wrap { position: relative; display: block; width: 100%; line-height: 0; overflow: visible !important; }',
      '.product-vip__carrousel, .product-vip__carrousel-images, .product-vip__left-container { overflow: visible !important; }',
      '.melkh-holo-wrap > img { display: block; width: 100%; height: auto; }',
      '.melkh { position: absolute; left: 0; top: 0; pointer-events: none; opacity: 0; transition: opacity .3s ease; }',
      '.melkh.activo { opacity: 1; }',
      '.melkh__capa { position: absolute; left: 0; top: 0; width: 100%; height: 100%; overflow: hidden; mix-blend-mode: multiply; opacity: .95; }',
      '.melkh__capa::before { content: ""; position: absolute; left: -60%; top: -60%; width: 220%; height: 220%; background-image: repeating-linear-gradient(115deg, #ffc9f2 0%, #bff6ff 5%, #f6ffbf 10%, #bfffe0 15%, #cfc9ff 20%, #ffe3c9 25%, #ffc9f2 30%); filter: saturate(1.3); transition: filter .3s ease; animation: melkh-mover 3.5s ease-in-out infinite alternate; animation-play-state: paused; will-change: transform; }',
      '.melkh--moviendo .melkh__capa::before { animation-play-state: running; filter: saturate(2.6); }',
      '@keyframes melkh-mover { 0% { transform: translate3d(0, 0, 0); } 100% { transform: translate3d(-12%, 0, 0); } }',
      '.melkh-badge { position: absolute; left: 15px; top: 15px; bottom: auto; right: auto; width: 112px; height: 112px; box-sizing: border-box; padding: 10px; border-radius: 50%; border: 2px solid #111; background: #ffe600; color: #111; box-shadow: 3px 3px 0 #111; display: none; align-items: center; justify-content: center; text-align: center; font-family: Rubik, system-ui, sans-serif; font-size: 10px; font-weight: 800; line-height: 1.2; letter-spacing: .03em; text-transform: uppercase; transform: rotate(8deg); pointer-events: none; z-index: 9999; transition: opacity .25s ease, transform .25s ease; }',
      '@media (hover: hover) and (pointer: fine) { .melkh-badge--visible { display: flex; } }',
      '.melkh-badge--oculto { opacity: 0; transform: rotate(8deg) scale(.8); }',
      '@media (hover: none) { .melkh.activo .melkh__capa::before { animation: melkh-mover 6s ease-in-out infinite alternate; animation-play-state: running; filter: saturate(1.8); } }',
      '.melkh-info { margin: 4px 0 20px; width: 100%; max-width: 100%; box-sizing: border-box; font-family: \'Rubik\', system-ui, sans-serif; color: #353535; }',
      '.melkh-info__tag { display: inline-block; max-width: 100%; box-sizing: border-box; margin-bottom: 8px; padding: 7px 14px; border: 2px solid #353535; border-radius: 999px; background: #ffe600; font-size: 10.5px; font-weight: 700; line-height: 1.25; letter-spacing: .04em; text-transform: uppercase; text-align: center; }',
      '.melkh-info__caja { box-sizing: border-box; padding: 12px 14px; border: 2px solid #353535; border-radius: 12px; background: #ffffff; font-size: 12.5px; font-weight: 400; line-height: 1.5; }',
      '.melkh-info__aviso { display: block; margin-top: 8px; font-size: 11px; font-weight: 700; letter-spacing: .03em; text-transform: uppercase; }',
      '#product-modal .melkh-badge { width: 92px; height: 92px; padding: 8px; font-size: 8.5px; }',
      '#product-modal .melkh-info { margin: 10px 0 14px; }',
      '#product-modal .melkh-info__tag { font-size: 9.5px; padding: 6px 11px; }',
      '#product-modal .melkh-info__caja { padding: 10px 12px; font-size: 11.5px; }'
    ].join('');
    document.head.appendChild(estilo);
  }

  function melkHolo(opciones) {
    opciones = opciones || {};
    var prefijo = opciones.prefijo || 'melkh';
    var img = opciones.img || document.querySelector('.product-vip__carrousel-image');
    if (!img) return null;
    if (img.closest && img.closest('.melkh-holo-wrap')) return null;
    var items = opciones.items || [].slice.call(document.querySelectorAll('.product-vip__attribute-item'));
    if (!items.length) return null;

    function esHolo(el) {
      if (!el) return false;
      var txt = (
        (el.getAttribute('data-value') || '') + ' ' +
        (el.textContent || '') + ' ' +
        (el.getAttribute('title') || '') + ' ' +
        (el.getAttribute('aria-label') || '') + ' ' +
        (el.getAttribute('value') || '')
      ).toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return txt.indexOf('HOLO') >= 0 || txt.indexOf('3D') >= 0 || txt.indexOf('IRIDISCENTE') >= 0;
    }

    var hayHolo = items.some(esHolo);
    if (!hayHolo) return null;

    asegurarEstilos();

    var svgNS = 'http://www.w3.org/2000/svg', xlinkNS = 'http://www.w3.org/1999/xlink';
    var idSvg = prefijo + '-svg';
    var idFiltro = prefijo + '-blanco';
    var idMascara = prefijo + '-mascara';
    var idMascaraImg = prefijo + '-mascara-img';
    var idCaja = prefijo + '-caja';
    var idInfo = prefijo + '-info';

    // Si quedó una instancia vieja (por ejemplo, el modal cambió de producto),
    // la sacamos para no duplicar IDs ni capas.
    var vieja = document.getElementById(idCaja);
    var wrapViejo = vieja && vieja.closest ? vieja.closest('.melkh-holo-wrap') : null;
    if (vieja && (!wrapViejo || !wrapViejo.contains(img))) {
      vieja.remove();
      var viejaInfo = document.getElementById(idInfo);
      if (viejaInfo) viejaInfo.remove();
    }

    if (!document.getElementById(idSvg)) {
      var svg = document.createElementNS(svgNS, 'svg');
      svg.id = idSvg; svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
      svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
      var defs = document.createElementNS(svgNS, 'defs');
      var filtroBlanco = document.createElementNS(svgNS, 'filter'); filtroBlanco.id = idFiltro; filtroBlanco.setAttribute('color-interpolation-filters', 'sRGB');
      var matrizBlanco = document.createElementNS(svgNS, 'feColorMatrix'); matrizBlanco.setAttribute('type', 'matrix'); matrizBlanco.setAttribute('values', '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1 0');
      filtroBlanco.appendChild(matrizBlanco);
      var mascara = document.createElementNS(svgNS, 'mask'); mascara.id = idMascara; mascara.setAttribute('maskUnits', 'objectBoundingBox'); mascara.setAttribute('maskContentUnits', 'objectBoundingBox'); mascara.setAttribute('style', 'mask-type:alpha');
      var mascaraImg = document.createElementNS(svgNS, 'image'); mascaraImg.id = idMascaraImg; mascaraImg.setAttribute('x', '0'); mascaraImg.setAttribute('y', '0'); mascaraImg.setAttribute('width', '1'); mascaraImg.setAttribute('height', '1'); mascaraImg.setAttribute('preserveAspectRatio', 'none'); mascaraImg.setAttribute('filter', 'url(#' + idFiltro + ')');
      mascara.appendChild(mascaraImg); defs.appendChild(filtroBlanco); defs.appendChild(mascara); svg.appendChild(defs); document.body.appendChild(svg);
    }

    var wrap = document.createElement('div'); wrap.className = 'melkh-holo-wrap';
    var padre = img.parentNode; padre.insertBefore(wrap, img); wrap.appendChild(img);
    if (img.style.transform || img.style.filter) {
      wrap.style.transform = img.style.transform; wrap.style.filter = img.style.filter; wrap.style.transition = img.style.transition; img.style.transform = ''; img.style.filter = '';
    }

    var caja = document.createElement('span'); caja.className = 'melkh'; caja.id = idCaja; caja.setAttribute('aria-hidden', 'true');
    var capa = document.createElement('span'); capa.className = 'melkh__capa';
    capa.style.webkitMaskImage = 'url(#' + idMascara + ')';
    capa.style.maskImage = 'url(#' + idMascara + ')';
    caja.appendChild(capa);
    var badge = document.createElement('span'); badge.className = 'melkh-badge'; badge.innerHTML = 'PASÁ EL MOUSE<br>PARA VER<br>LOS COLORES';
    wrap.appendChild(badge); wrap.appendChild(caja);

    var actualizarMascara = function () {
      var src = img.currentSrc || img.src || ''; if (!src) return;
      var mascaraImg = document.getElementById(idMascaraImg); if (!mascaraImg) return;
      mascaraImg.setAttribute('href', src);
      mascaraImg.setAttributeNS(xlinkNS, 'xlink:href', src);
    };

    var ubicar = function () {
      var w = img.offsetWidth || img.getBoundingClientRect().width; var h = img.offsetHeight || img.getBoundingClientRect().height;
      if (!w || !h) return;
      caja.style.left = '0px'; caja.style.top = '0px'; caja.style.width = w + 'px'; caja.style.height = h + 'px';
    };

    actualizarMascara(); ubicar();
    img.addEventListener('load', function () { ubicar(); actualizarMascara(); });
    window.addEventListener('resize', ubicar);
    if (window.ResizeObserver) new ResizeObserver(ubicar).observe(img);
    new MutationObserver(function () { actualizarMascara(); ubicar(); }).observe(img, { attributes: true, attributeFilter: ['src', 'srcset'] });

    var puedeHover = window.matchMedia && window.matchMedia('(hover: hover)').matches;
    if (puedeHover) {
      img.addEventListener('mouseenter', function () { caja.classList.add('melkh--moviendo'); badge.classList.add('melkh-badge--oculto'); });
      img.addEventListener('mouseleave', function () { caja.classList.remove('melkh--moviendo'); badge.classList.remove('melkh-badge--oculto'); });
    }

    var info = document.createElement('div'); info.className = 'melkh-info'; info.id = idInfo; info.style.display = 'none';
    var tag = document.createElement('span'); tag.className = 'melkh-info__tag'; tag.textContent = 'INFORMACIÓN IMPORTANTE SOBRE STICKERS HOLOGRÁFICOS';
    var cajaInfo = document.createElement('div'); cajaInfo.className = 'melkh-info__caja';
    var texto = document.createElement('span'); texto.textContent = 'Material que cambia de color según la luz y el ángulo. El corte se hace sobre el holo. Si el diseño tiene borde de color, se agrega un margen de 1 a 2 mm.';
    var aviso = document.createElement('b'); aviso.className = 'melkh-info__aviso'; aviso.textContent = 'No incluye tinta blanca. Imagen ilustrativa.';
    cajaInfo.appendChild(texto); cajaInfo.appendChild(aviso); info.appendChild(tag); info.appendChild(cajaInfo);

    if (opciones.insertarInfo) {
      opciones.insertarInfo(info);
    } else {
      var cantidad = document.querySelector('.product-vip__quantity');
      var filaCantidad = cantidad && cantidad.closest ? cantidad.closest('.uk-grid') : null;
      var contenedorAtributos = document.getElementById('product-vip__attributes');
      if (filaCantidad && filaCantidad.parentNode) filaCantidad.parentNode.insertBefore(info, filaCantidad);
      else if (contenedorAtributos && contenedorAtributos.parentNode) contenedorAtributos.parentNode.insertBefore(info, contenedorAtributos.nextSibling);
      else if (cantidad && cantidad.parentNode) cantidad.parentNode.insertBefore(info, cantidad);
    }

    function actualizar() {
      // Un producto puede tener varios atributos (ej. TAMAÑO + MATERIAL).
      // Hay que revisar TODAS las opciones seleccionadas, no solo la primera:
      // si tomamos la primera, gana "6CM" y el holográfico nunca se activa.
      var activo = items.some(function (a) {
        var seleccionado =
          a.classList.contains('product-vip__attribute-item--selected') ||
          a.classList.contains('product-modal__attribute-item--selected') ||
          a.classList.contains('product-vip__attribute-item--active') ||
          a.classList.contains('is-active') ||
          a.classList.contains('selected') ||
          a.getAttribute('aria-checked') === 'true';
        return seleccionado && esHolo(a);
      });
      caja.classList.toggle('activo', activo);
      if (badge) badge.classList.toggle('melkh-badge--visible', activo);
      if (info) info.style.display = activo ? 'block' : 'none';
      if (activo && puedeHover) {
        try { if (img.matches(':hover')) caja.classList.add('melkh--moviendo'); } catch (e) { }
      }
    }

    for (var k = 0; k < items.length; k++) {
      (function (a) {
        a.addEventListener('click', function () { window.setTimeout(actualizar, 40); });
        new MutationObserver(actualizar).observe(a, { attributes: true, attributeFilter: ['class'] });
      })(items[k]);
    }
    actualizar();
    return caja;
  }

  /* ----- Ficha de producto ----- */
  function iniciarProducto() { melkHolo(); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciarProducto);
  else iniciarProducto();

  var melkHoloVueltas = 0;
  function intentarHolo() {
    melkHoloVueltas++;
    if (document.getElementById('melkh-caja') || melkHoloVueltas > 20) return;
    melkHolo();
    setTimeout(intentarHolo, 300);
  }
  setTimeout(intentarHolo, 300);

  /* ----- Vista previa (modal) de /productos ----- */
  function insertarInfoModal(info) {
    var cont = document.getElementById('product-modal__attributes');
    if (cont && cont.parentNode) { cont.parentNode.insertBefore(info, cont.nextSibling); return; }
    var cantidad = document.querySelector('#product-modal .product-modal__quantity');
    if (cantidad && cantidad.parentNode) cantidad.parentNode.insertBefore(info, cantidad);
  }

  function iniciarHoloModal() {
    var modal = document.getElementById('product-modal');
    if (!modal) return;
    var cs = window.getComputedStyle ? window.getComputedStyle(modal) : null;
    if (cs && cs.display === 'none') return;
    var img = modal.querySelector('img.product-modal-image');
    if (!img) return;
    if (img.closest && img.closest('.melkh-holo-wrap')) return;
    var items = [].slice.call(modal.querySelectorAll('.product-modal__attribute-item'));
    if (!items.length) return;
    melkHolo({
      img: img,
      items: items,
      prefijo: 'melkh-modal',
      insertarInfo: insertarInfoModal
    });

    // Mismo tilt 3D que la ficha, pero solo con mouse (pointer fino).
    // En mobile/touch no se engancha para no complicar el scroll.
    var punteroFino = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (punteroFino && window.melmakTilt) window.melmakTilt();
  }

  var timerModal = null;
  function revisarModal() {
    if (timerModal) window.clearTimeout(timerModal);
    timerModal = window.setTimeout(function () { timerModal = null; iniciarHoloModal(); }, 120);
  }

  function observarModal(modal) {
    if (!modal || modal.getAttribute('data-melkh-obs')) return;
    modal.setAttribute('data-melkh-obs', '1');
    new MutationObserver(revisarModal).observe(modal, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', revisarModal);
  else revisarModal();

  new MutationObserver(function () {
    var modal = document.getElementById('product-modal');
    if (modal) observarModal(modal);
    revisarModal();
  }).observe(document.body, { childList: true });
})();
/* ---------- MANTENER LA SELECCIÓN ENTRE ATRIBUTOS (TAMAÑO + MATERIAL) ---------- */
/* Empretienda resetea los atributos posteriores al primero cuando se toca uno
   anterior: al elegir 9CM, el material vuelve solo a "VINILO BLANCO". Este parche
   guarda la selección previa y, si esa combinación tiene stock, la vuelve a aplicar.
   Funciona igual en la ficha de producto y en la vista previa del modal. */
(function () {
  var restaurando = false;

  function contexto(item) {
    if (!item || !item.closest) return null;
    var cont = item.closest('#product-vip__attributes, #product-modal__attributes');
    if (!cont) return null;
    if (item.classList.contains('product-vip__attribute-item')) {
      return { cont: cont, prefijo: 'product-vip__attribute-item' };
    }
    if (item.classList.contains('product-modal__attribute-item')) {
      return { cont: cont, prefijo: 'product-modal__attribute-item' };
    }
    return null;
  }

  function grupos(ctx) {
    var lista = [].slice.call(ctx.cont.querySelectorAll('.' + ctx.prefijo + 's'));
    lista.sort(function (a, b) {
      return parseInt(a.getAttribute('data-attribute-key'), 10) - parseInt(b.getAttribute('data-attribute-key'), 10);
    });
    return lista;
  }

  function valorSeleccionado(grupo, prefijo) {
    var sel = grupo.querySelector('.' + prefijo + '--selected');
    return sel ? sel.getAttribute('data-value') : null;
  }

  function buscarValor(grupo, valor, prefijo) {
    if (valor === null) return null;
    var items = grupo.querySelectorAll('.' + prefijo);
    for (var i = 0; i < items.length; i++) {
      if (items[i].getAttribute('data-value') === valor) return items[i];
    }
    return null;
  }

  function estado(ctx) {
    var mapa = {};
    grupos(ctx).forEach(function (grupo) {
      mapa[grupo.getAttribute('data-attribute-key')] = valorSeleccionado(grupo, ctx.prefijo);
    });
    return mapa;
  }

  function restaurar(ctx, antes, claveTocada) {
    var lista = grupos(ctx);
    // De menor a mayor: tocar un atributo posterior no resetea los anteriores.
    for (var i = 0; i < lista.length; i++) {
      var grupo = lista[i];
      var clave = grupo.getAttribute('data-attribute-key');
      if (clave === claveTocada) continue;
      if (valorSeleccionado(grupo, ctx.prefijo) === antes[clave]) continue;

      var el = buscarValor(grupo, antes[clave], ctx.prefijo);
      // Solo si esa combinación existe: Empretienda la dejó marcada como disponible.
      if (el && el.classList.contains(ctx.prefijo + '--available')) {
        restaurando = true;
        el.click();
        restaurando = false;
      }
    }
  }

  document.addEventListener('click', function (e) {
    if (restaurando) return;
    var objetivo = e.target;
    var item = objetivo && objetivo.closest ? objetivo.closest('.product-vip__attribute-item, .product-modal__attribute-item') : null;
    if (!item) return;
    var ctx = contexto(item);
    if (!ctx) return;

    var claveTocada = item.getAttribute('data-attribute-key');
    var antes = estado(ctx);

    // Esperamos a que Empretienda procese el clic y recién ahí restauramos.
    window.setTimeout(function () {
      if (restaurando) return;
      restaurar(ctx, antes, claveTocada);
    }, 0);
  }, true);
})();

/* ---------- BOTÓN "TAMBIÉN EN POSTER / STICKER" ---------- */
/* Detecta el mismo diseño en el otro formato y muestra un botón debajo de los
   atributos. Solo se ve con VINILO BLANCO; al elegir holográfico se oculta para
   dejarle el lugar al aviso holográfico. */
(function () {
  var GENERICAS = {};
  'POSTER POSTERS PACK PACKS STICKER STICKERS PRINT PRINTS LAMINA LAMINAS CUADRO CUADROS VINILO DECO SET COMBO NUEVO NUEVA OFERTA EDICION LIMITADA TAMANO TAMANOS CHICO CHICA GRANDE MEDIANO MINI DE DEL LA EL LOS LAS Y CON PARA X A4 A3 A5'.split(' ').forEach(function (p) { GENERICAS[p] = 1; });
  var FORMATOS = {};
  'STICKER STICKERS PRINT PRINTS POSTER POSTERS LAMINA LAMINAS CUADRO CUADROS VINILO UV HOLO HOLOGRAFICO HOLOGRAFICA'.split(' ').forEach(function (p) { FORMATOS[p] = 1; });

  function limpiar(t) { return (t || '').toUpperCase().replace(/[^A-Z0-9ÁÉÍÓÚÑÜ ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function clave(t) { return limpiar(t).normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function palabras(t) { return limpiar(t).split(' ').filter(function (p) { return p.length > 1 && !/\d/.test(p) && !GENERICAS[p]; }); }
  function rutaDe(href) { try { return new URL(href, location.origin).pathname.replace(/\/+$/, ''); } catch (e) { return ''; } }
  function formato(nombre, url) {
    var txt = clave(nombre);
    if (/\b(STICKER|STICKERS)\b/.test(txt)) return 'STICKER';
    if (/\b(PRINT|PRINTS|POSTER|POSTERS|LAMINA|LAMINAS|CUADRO|CUADROS)\b/.test(txt)) return 'PRINT';
    var r = rutaDe(url).toLowerCase();
    if (r.indexOf('/stickers') === 0) return 'STICKER';
    if (r.indexOf('/prints') === 0) return 'PRINT';
    return '';
  }
  function tokensDiseno(t) {
    return clave(t).split(' ').filter(function (p) {
      return p.length > 1 && !FORMATOS[p] && !GENERICAS[p];
    });
  }
  function puntajeDiseno(actual, candidato) {
    var a = tokensDiseno(actual), b = tokensDiseno(candidato);
    if (!a.length || !b.length) return 0;
    var na = a.filter(function (p) { return /^\d+$/.test(p); });
    var nb = b.filter(function (p) { return /^\d+$/.test(p); });
    if (na.length && nb.length) {
      var coincide = false;
      for (var n = 0; n < na.length; n++) { if (nb.indexOf(na[n]) >= 0) coincide = true; }
      if (!coincide) return 0;
    }
    var comunes = 0;
    for (var i = 0; i < a.length; i++) { if (b.indexOf(a[i]) >= 0) comunes++; }
    if (!comunes) return 0;
    var contenido = a.every(function (x) { return b.indexOf(x) >= 0; }) ||
      b.every(function (x) { return a.indexOf(x) >= 0; });
    if (comunes < 2 && !contenido) return 0;
    return comunes * 10 + Math.round((comunes / Math.min(a.length, b.length)) * 10);
  }

  var ruta = location.pathname.replace(/\/+$/, '');
  var h1 = document.querySelector('.product-vip h1, h1');
  if (!h1) return;
  var fmtActual = formato(h1.textContent, ruta);
  if (!fmtActual) return;
  var tema = palabras(h1.textContent).join(' ');
  if (!tema) return;

  var caja = null;

  function bajar(url) {
    return fetch(url, { credentials: 'same-origin' }).then(function (r) {
      if (!r.ok) throw new Error('http');
      return r.text();
    });
  }
  function extraer(html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var nodos = doc.querySelectorAll('.products-feed__product');
    var salida = [], vistos = {};
    for (var k = 0; k < nodos.length; k++) {
      var c = nodos[k];
      var a = c.querySelector('.products-feed__product-link');
      var img = c.querySelector('.products-feed__product-image');
      var nom = c.querySelector('.products-feed__product-name');
      var pre = c.querySelector('.products-feed__product-price');
      if (!a || !img || !nom) continue;
      var href = a.getAttribute('href') || '';
      if (href.indexOf('http') !== 0 || rutaDe(href) === ruta || vistos[href]) continue;
      var texto = c.textContent.toUpperCase();
      if (texto.indexOf('SIN STOCK') >= 0 || texto.indexOf('AGOTADO') >= 0) continue;
      var boton = c.querySelector('[class*="product-buttons-buy"]');
      if (boton && boton.className.indexOf('disabled') >= 0) continue;
      vistos[href] = 1;
      salida.push({ url: href, nom: nom.textContent.trim(), pre: pre ? pre.textContent.trim() : '', busca: limpiar(nom.textContent) });
    }
    return salida;
  }

  function buscarPar() {
    var tokens = tema.split(' ');
    var consultas = [tokens];
    if (tokens.length > 1) consultas.push([tokens[0]]);
    return Promise.all(consultas.map(function (t) {
      return bajar('/search?q=' + encodeURIComponent(t.join(' '))).then(function (html) {
        return extraer(html).filter(function (p) {
          for (var k = 0; k < t.length; k++) {
            if (p.busca.indexOf(t[k]) < 0) return false;
          }
          return true;
        });
      }).catch(function () { return []; });
    })).then(function (resultados) {
      var pool = [], vistos = {};
      resultados.forEach(function (items) {
        items.forEach(function (p) {
          if (vistos[p.url]) return;
          vistos[p.url] = 1;
          pool.push(p);
        });
      });
      var otros = [];
      pool.forEach(function (p) {
        if (formato(p.nom, p.url) === fmtActual) return;
        var score = puntajeDiseno(h1.textContent, p.nom);
        if (score > 0) otros.push({ p: p, score: score });
      });
      if (!otros.length) return null;
      otros.sort(function (a, b) { return b.score - a.score; });
      return otros[0].p;
    });
  }

  function materialBlanco() {
    // Buscamos el grupo MATERIAL / ACABADO y miramos qué opción tiene seleccionada.
    var grupos = document.querySelectorAll('#product-vip__attributes .product-vip__attribute');
    for (var g = 0; g < grupos.length; g++) {
      var nombre = (grupos[g].querySelector('.product-vip__attribute-name') || {}).textContent || '';
      if (!/MATERIAL|ACABADO|VINILO/.test(clave(nombre))) continue;
      var sel = grupos[g].querySelector('.product-vip__attribute-item--selected');
      if (!sel) return false;
      var valor = clave((sel.getAttribute('data-value') || '') + ' ' + (sel.textContent || ''));
      return valor.indexOf('BLANCO') >= 0 && valor.indexOf('HOLO') < 0;
    }
    // Sin grupo identificable: mostramos salvo que haya holográfico seleccionado.
    var items = document.querySelectorAll('#product-vip__attributes .product-vip__attribute-item--selected');
    var hayVinilo = false, esBlanco = false;
    for (var i = 0; i < items.length; i++) {
      var t = clave((items[i].getAttribute('data-value') || '') + ' ' + (items[i].textContent || ''));
      if (t.indexOf('HOLO') >= 0 || t.indexOf('3D') >= 0 || t.indexOf('IRIDISCENTE') >= 0) return false;
      if (t.indexOf('VINILO') >= 0) {
        hayVinilo = true;
        if (t.indexOf('BLANCO') >= 0) esBlanco = true;
      }
    }
    return hayVinilo ? esBlanco : true;
  }

  function actualizar() {
    if (!caja) return;
    caja.style.display = materialBlanco() ? 'block' : 'none';
  }

  function observar() {
    var items = document.querySelectorAll('.product-vip__attribute-item');
    if (!items.length) return false;
    for (var i = 0; i < items.length; i++) (function (el) {
      if (el.getAttribute('data-melk-cross')) return;
      el.setAttribute('data-melk-cross', '1');
      el.addEventListener('click', function () { window.setTimeout(actualizar, 40); });
      new MutationObserver(actualizar).observe(el, { attributes: true, attributeFilter: ['class'] });
    })(items[i]);
    actualizar();
    return true;
  }

  function insertar(datos) {
    if (document.getElementById('melk-cross')) return;
    if (!document.getElementById('melk-cross-style')) {
      var estilo = document.createElement('style');
      estilo.id = 'melk-cross-style';
      estilo.textContent = [
        '.melk-cross { margin: 4px 0 20px; width: 100%; box-sizing: border-box; font-family: \'Rubik\', system-ui, sans-serif; }',
        '.melk-cross__link { display: flex; align-items: center; gap: 10px; width: 100%; box-sizing: border-box; padding: 10px 14px; border: 2px solid #353535; border-radius: 12px; background: #ffe600; color: #353535; text-decoration: none; box-shadow: 3px 3px 0 #353535; transition: transform .15s ease, box-shadow .15s ease, background .15s ease; }',
        '.melk-cross__link:hover, .melk-cross__link:focus { background: #fff34d; color: #353535; text-decoration: none; transform: translate(-1px, -1px); box-shadow: 4px 4px 0 #353535; }',
        '.melk-cross__texto { display: flex; flex-direction: column; gap: 2px; min-width: 0; flex: 1 1 auto; }',
        '.melk-cross__titulo { font-size: 12px; font-weight: 800; line-height: 1.1; letter-spacing: .04em; text-transform: uppercase; }',
        '.melk-cross__sub { font-size: 11px; font-weight: 500; line-height: 1.2; letter-spacing: .01em; }',
        '.melk-cross__flecha { flex: 0 0 auto; font-size: 18px; font-weight: 800; line-height: 1; }',
        '@media (max-width: 639px) { .melk-cross__link { padding: 12px 14px; } .melk-cross__titulo { font-size: 11.5px; } }'
      ].join('');
      document.head.appendChild(estilo);
    }

    caja = document.createElement('div');
    caja.className = 'melk-cross';
    caja.id = 'melk-cross';
    var a = document.createElement('a');
    a.className = 'melk-cross__link';
    a.href = datos.url;
    var texto = document.createElement('span'); texto.className = 'melk-cross__texto';
    var titulo = document.createElement('span'); titulo.className = 'melk-cross__titulo'; titulo.textContent = datos.titulo;
    var sub = document.createElement('span'); sub.className = 'melk-cross__sub'; sub.textContent = datos.sub;
    texto.appendChild(titulo); texto.appendChild(sub);
    var flecha = document.createElement('span'); flecha.className = 'melk-cross__flecha'; flecha.textContent = '→';
    a.appendChild(texto); a.appendChild(flecha); caja.appendChild(a);

    var cantidad = document.querySelector('.product-vip__quantity');
    var filaCantidad = cantidad && cantidad.closest ? cantidad.closest('.uk-grid') : null;
    var contenedorAtributos = document.getElementById('product-vip__attributes');
    if (filaCantidad && filaCantidad.parentNode) filaCantidad.parentNode.insertBefore(caja, filaCantidad);
    else if (contenedorAtributos && contenedorAtributos.parentNode) contenedorAtributos.parentNode.insertBefore(caja, contenedorAtributos.nextSibling);
    else if (cantidad && cantidad.parentNode) cantidad.parentNode.insertBefore(caja, cantidad);
    else return;

    if (!observar()) {
      var vueltas = 0;
      var timer = window.setInterval(function () {
        vueltas++;
        if (observar() || vueltas > 20) window.clearInterval(timer);
      }, 300);
    }
    actualizar();
  }

  function iniciar() {
    var guardado = null;
    try { guardado = sessionStorage.getItem('melkcross1:' + ruta); } catch (e) { }
    if (guardado) {
      try {
        var dato = JSON.parse(guardado);
        if (dato && dato.url) { insertar(dato); return; }
      } catch (e) { }
    }
    buscarPar().then(function (p) {
      if (!p) return;
      var datos = {
        url: p.url,
        titulo: 'TAMBIÉN EN ' + (fmtActual === 'STICKER' ? 'POSTER' : 'STICKER'),
        sub: fmtActual === 'STICKER' ? 'Mismo diseño en tamaño grande' : 'Mismo diseño en vinilo UV'
      };
      insertar(datos);
      try { sessionStorage.setItem('melkcross1:' + ruta, JSON.stringify(datos)); } catch (e) { }
    }).catch(function () { });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();

(function () {
  var estilo = document.createElement('style');
  estilo.id = 'melk-menu-fix';
  estilo.textContent = [
    '.header-menu__desktop-list__container-list .desktop-list__menu > ul > li > ul,',
    '.header-menu__desktop-list__container-list .desktop-list__menu li.desktop-list__subitem > ul,',
    '.header-menu__desktop-list__container-list .desktop-list__menu a.desktop-list-link__default { display: none !important; }',
    '.header-menu__desktop-list__container-list { background-color: #ffee26 !important; border-radius: 16px !important; overflow: hidden !important; }',
    '.header-menu__desktop-list__container-list .desktop-list__menu { display: flex !important; flex-wrap: wrap !important; gap: 4px 12px !important; padding: 4px 12px 14px 12px !important; }',
    '.header-menu__desktop-list__container-list * { background-color: transparent !important; }',
    '.header-menu__desktop-list__container-list > a:first-child { background-color: #ffffff !important; margin: 12px 12px 0 12px; padding: 10px 14px; border-radius: 10px !important; display: block; }',
    '.header-menu__desktop-list__container-list hr { border-color: rgba(53,53,53,0.25) !important; }',
    '.header-menu__desktop-list__container-list a { color: #353535 !important; }',
    '.desktop-list__menu > ul > li > a.desktop-list-link__text--bold:hover, .desktop-list__menu > ul > li > a.desktop-list-link__text--bold:focus { animation: melk-levitar 2.6s ease-in-out infinite !important; transform-origin: 50% 60% !important; transition: transform .3s ease !important; will-change: transform; }',
    '@keyframes melk-levitar { 0%, 100% { transform: translateY(0) scale(1.04); } 50% { transform: translateY(-4px) scale(1.05); } }',
    '.desktop-list__menu ul ul a.desktop-list-link__text:hover, .desktop-list__menu ul ul a.desktop-list-link__text:focus { animation: none !important; transform: none !important; }',
    '.desktop-list__menu > ul > li > a.desktop-list-link__text--bold:hover, .desktop-list__menu > ul > li > a.desktop-list-link__text--bold:focus { background: transparent !important; background-color: transparent !important; box-shadow: none !important; color: #353535 !important; -webkit-text-fill-color: #353535 !important; text-shadow: none !important; }',
    '.melk-ver-todo-wrap { display: block !important; text-align: right; margin: 18px 4px 2px; }',
    '#melk-ver-todo-btn { display: inline-flex !important; align-items: center !important; justify-content: center !important; padding: 10px 18px !important; border: 0 !important; border-radius: 8px !important; background: #353535 !important; background-color: #353535 !important; color: #ffee26 !important; font-family: Rubik, system-ui, sans-serif !important; font-size: 11px !important; font-weight: 800 !important; line-height: 1 !important; letter-spacing: .06em !important; text-transform: uppercase !important; text-decoration: none !important; box-shadow: none !important; transition: background .2s ease, transform .2s ease !important; }',
    '#melk-ver-todo-btn:hover, #melk-ver-todo-btn:focus { background: #000 !important; background-color: #000 !important; color: #ffee26 !important; transform: translateY(-2px); }'
  ].join('\n');
  document.head.appendChild(estilo);
  function arreglarMenu() {
    var dropdown = document.querySelector('.header-menu__desktop-list__container-list');
    if (!dropdown) return;
    var barra = null;
    for (var i = 0; i < dropdown.children.length; i++) {
      var el = dropdown.children[i];
      if (el.tagName === 'A' && el.className.indexOf('desktop-list__hover') >= 0) { barra = el; break; }
    }
    if (barra) {
      var siguiente = barra.nextElementSibling;
      dropdown.removeChild(barra);
      if (siguiente && siguiente.tagName === 'HR') dropdown.removeChild(siguiente);
    }
    var menu = dropdown.querySelector('.desktop-list__menu');
    if (menu && !dropdown.querySelector('.melk-ver-todo')) {
      var wrap = document.createElement('div'); wrap.className = 'melk-ver-todo-wrap';
      var a = document.createElement('a'); a.className = 'melk-ver-todo'; a.id = 'melk-ver-todo-btn'; a.href = '/productos'; a.textContent = 'VER TODO';
      wrap.appendChild(a); menu.parentNode.insertBefore(wrap, menu.nextSibling);
    }
  }
  function iniciar() {
    arreglarMenu();
    var n = 0;
    function intentarMenu() {
      arreglarMenu();
      n++;
      if (n >= 15) return;
      if (document.querySelector('#melk-ver-todo-btn')) return;
      setTimeout(intentarMenu, 500);
    }
    setTimeout(intentarMenu, 500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();

(function () {
  var estilo = document.createElement('style');
  estilo.id = 'melk-prodinfo-style';
  estilo.textContent = [
    '.melk-prodinfo { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; font-family: Rubik, system-ui, sans-serif !important; color: #353535 !important; }',
    '.melk-prodinfo .melk-prodinfo__tag { display: inline-block !important; max-width: 100% !important; box-sizing: border-box !important; margin: 0 0 8px !important; padding: 7px 14px !important; border: 2px solid #353535 !important; border-radius: 999px !important; background: #ffe600 !important; color: #353535 !important; font-family: Rubik, system-ui, sans-serif !important; font-size: 10.5px !important; font-weight: 700 !important; line-height: 1.25 !important; letter-spacing: .04em !important; text-transform: uppercase !important; text-align: center !important; }',
    '.melk-prodinfo .melk-prodinfo__caja { width: 100% !important; max-width: 100% !important; box-sizing: border-box !important; padding: 12px 14px !important; border: 2px solid #353535 !important; border-radius: 12px !important; background: #fff !important; color: #353535 !important; font-family: Rubik, system-ui, sans-serif !important; font-size: 12.5px !important; font-weight: 400 !important; line-height: 1.5 !important; overflow-wrap: break-word !important; }',
    '.melk-prodinfo .melk-prodinfo__caja p { margin: 0 0 8px !important; }',
    '.melk-prodinfo .melk-prodinfo__caja p:last-child { margin-bottom: 0 !important; }',
    '.melk-prodinfo .melk-prodinfo__caja strong, .melk-prodinfo .melk-prodinfo__caja b { font-weight: 700 !important; }',
    '.melk-prodinfo .melk-prodinfo__caja em, .melk-prodinfo .melk-prodinfo__caja i { font-style: italic !important; }',
    '.melk-prodinfo .melk-prodinfo__caja ul, .melk-prodinfo .melk-prodinfo__caja ol { margin: 0 0 8px 18px !important; padding: 0 !important; }',
    '.melk-alerta { display: flex !important; align-items: flex-start !important; gap: 10px !important; margin: 0 !important; padding: 12px 14px !important; border: 0 !important; border-radius: 12px !important; background: #353535 !important; color: #fff !important; font-family: Rubik, system-ui, sans-serif !important; font-size: 13px !important; font-weight: 400 !important; line-height: 1.5 !important; }',
    '.melk-alerta .uk-icon { flex: 0 0 22px !important; width: 22px !important; height: 22px !important; border-radius: 50% !important; background: #ffe600 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important; color: #111 !important; }',
    '.melk-alerta .uk-icon svg { width: 15px !important; height: 15px !important; }',
    '.melk-alerta .uk-icon svg circle { stroke: #111 !important; }',
    '.melk-alerta .uk-icon svg path { fill: #111 !important; }',
    '.melk-alerta__texto { flex: 1 1 auto !important; min-width: 0 !important; display: flex !important; flex-direction: column !important; gap: 2px !important; }',
    '.melk-alerta__linea { display: block !important; }',
    '.melk-alerta-padre { background: transparent !important; padding: 0 !important; }',
    '.product-vip__attribute-item { border-radius: 8px !important; }'
  ].join('\n');
  document.head.appendChild(estilo);
  function envolver() {
    var descs = document.querySelectorAll('.product-vip__description');
    for (var i = 0; i < descs.length; i++) {
      var d = descs[i];
      if (d.getAttribute('data-melk-prodinfo')) continue;
      d.setAttribute('data-melk-prodinfo', '1');
      d.classList.add('melk-prodinfo');
      var tag = document.createElement('span'); tag.className = 'melk-prodinfo__tag'; tag.textContent = 'INFORMACIÓN DEL PRODUCTO';
      var caja = document.createElement('div'); caja.className = 'melk-prodinfo__caja';
      while (d.firstChild) caja.appendChild(d.firstChild);
      d.appendChild(tag); d.appendChild(caja);
    }
  }
  function respaldo() {
    if (document.querySelector('.melk-prodinfo')) return;
    var cantidad = document.querySelector('.product-vip__quantity');
    if (!cantidad) return;
    var fila = cantidad.closest ? cantidad.closest('.uk-grid') : null;
    var info = document.createElement('div'); info.className = 'melk-prodinfo';
    var tag = document.createElement('span'); tag.className = 'melk-prodinfo__tag'; tag.textContent = 'INFORMACIÓN DEL PRODUCTO';
    var caja = document.createElement('div'); caja.className = 'melk-prodinfo__caja';
    info.appendChild(tag); info.appendChild(caja);
    if (fila && fila.parentNode) fila.parentNode.insertBefore(info, fila);
    else if (cantidad.parentNode) cantidad.parentNode.insertBefore(info, cantidad);
  }
  function alerta() {
    var a = document.querySelector('.product-vip__alert-text');
    if (!a) return;
    a.classList.add('melk-alerta');
    if (a.parentElement) a.parentElement.classList.add('melk-alerta-padre');
    if (!/^\/prints\//.test(location.pathname) || a.getAttribute('data-melk-alerta-prints')) return;
    a.setAttribute('data-melk-alerta-prints', '1');
    var icono = a.querySelector('.uk-icon');
    var texto = document.createElement('div'); texto.className = 'melk-alerta__texto';
    var linea1 = document.createElement('span'); linea1.className = 'melk-alerta__linea'; linea1.textContent = 'TIEMPO DE ELABORACIÓN - 2 DÍAS HÁBILES (MÁS TIEMPO DE ENVÍO)';
    var linea2 = document.createElement('span'); linea2.className = 'melk-alerta__linea'; linea2.textContent = 'EN CASO DE COMBINAR POSTERS + STICKERS, EL TIEMPO DE ELABORACIÓN ES DE 7 A 10 DÍAS HÁBILES.';
    texto.appendChild(linea1); texto.appendChild(linea2);
    a.textContent = ''; if (icono) a.appendChild(icono); a.appendChild(texto);
  }
  function iniciar() { envolver(); respaldo(); alerta(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
  var n = 0;
  function intentar() {
    envolver(); respaldo(); alerta();
    n++;
    if (n >= 12) return;
    var infoListo = !!document.querySelector('.melk-prodinfo');
    var alertListo = !document.querySelector('.product-vip__alert-text') || !!document.querySelector('.melk-alerta');
    if (infoListo && alertListo) return;
    setTimeout(intentar, 500);
  }
  setTimeout(intentar, 500);
})();

(function arreglarHeaderYMarquee() {
  var styleHeader = document.createElement('style');
  styleHeader.textContent = [
    '@keyframes melmak-logo-float { 0% { transform: scale(1) translateY(0); } 50% { transform: scale(1.02) translateY(-2px); } 100% { transform: scale(1) translateY(0); } }',
    '.header-logo, .header-logo__image, a.header-logo { transform-origin: center center !important; animation: melmak-logo-float 6s ease-in-out infinite !important; display: inline-block !important; }',
    '.header-logo:hover, .header-logo__image:hover, a.header-logo:hover { animation-play-state: paused !important; transform: scale(1.04) !important; transition: transform 0.3s ease !important; }',
    '@media (max-width: 768px) { .header, header, .header__container { padding-top: 25px !important; padding-bottom: 30px !important; margin-top: 0 !important; margin-bottom: 0 !important; position: relative !important; } .header-logo, .header__left { margin-top: 15px !important; margin-bottom: 15px !important; position: relative !important; z-index: 5 !important; } .header-announcement { position: relative !important; z-index: 10 !important; } }'
  ].join('\n');
  document.head.appendChild(styleHeader);
  function forzarTodasLasAnimaciones() {
    var targets = document.querySelectorAll('.mbbs-barra-inner, .marquee-track, .msn-carrusel__onda');
    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      var estilo = window.getComputedStyle(el);
      if (estilo.animationName !== 'none') {
        el.style.animation = 'none';
        void el.offsetWidth;
        el.style.animation = '';
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', forzarTodasLasAnimaciones);
  else forzarTodasLasAnimaciones();
  window.addEventListener('load', forzarTodasLasAnimaciones);
  if (document.fonts) document.fonts.ready.then(forzarTodasLasAnimaciones);
  setTimeout(forzarTodasLasAnimaciones, 300);
  setTimeout(forzarTodasLasAnimaciones, 1000);
})();

(function avisoEnvioGratis() {
  var ficha = document.querySelector('.product-vip');
  if (!ficha) return;
  var erroneos = document.querySelectorAll('.msn-carrusel .melmak-aviso-envio, .products-feed__product .melmak-aviso-envio');
  for (var e = 0; e < erroneos.length; e++) erroneos[e].remove();
  function buscarBoton() {
    var botones = ficha.querySelectorAll('button, a, input[type="submit"]');
    for (var i = 0; i < botones.length; i++) {
      var texto = (botones[i].textContent || botones[i].value || '').toLowerCase();
      if (texto.includes('agregar al carrito') || texto.includes('comprar') || texto.includes('añadir al carrito')) return botones[i];
    }
    return null;
  }
  var intentos = 0;
  function intentarAviso() {
    if (document.getElementById('melmak-aviso-envio') || intentos >= 20) return;
    intentos++;
    var btnCompra = buscarBoton();
    if (btnCompra) {
      var aviso = document.createElement('div');
      aviso.id = 'melmak-aviso-envio';
      aviso.innerHTML = '🚚 <strong>ENVÍO GRATIS</strong> a sucursal (Andreani/Correo) en compras +$70.000';
      aviso.style.cssText = 'background: #ffee26 !important; color: #353535 !important; font-family: "Rubik", Arial, sans-serif !important; font-size: 13px !important; font-weight: 500 !important; padding: 12px 15px !important; border-radius: 8px !important; margin: 15px 0 !important; text-align: center !important; border: 2px solid #353535 !important; line-height: 1.4 !important; box-sizing: border-box !important; width: 100% !important; display: block !important';
      btnCompra.parentNode.insertBefore(aviso, btnCompra);
      return;
    }
    setTimeout(intentarAviso, 500);
  }
  setTimeout(intentarAviso, 500);
})();

(function estilizarBotonCompra() {
  var ficha = document.querySelector('.product-vip');
  if (!ficha) return;
  if (!document.getElementById('melmak-btn-style')) {
    var styleBtn = document.createElement('style');
    styleBtn.id = 'melmak-btn-style';
    styleBtn.textContent = [
      '.melmak-btn-compra { border-radius: 100px !important; border: 3px solid #ffee26 !important; background-color: #353535 !important; color: #ffee26 !important; font-family: "Rubik", system-ui, sans-serif !important; font-weight: 700 !important; letter-spacing: 0.05em !important; text-transform: uppercase !important; transition: all 0.3s ease !important; box-shadow: none !important; box-sizing: border-box !important; }',
      '.melmak-btn-compra:hover { background-color: #ffee26 !important; color: #353535 !important; border: 3px solid #353535 !important; transform: translateY(-2px) !important; }'
    ].join('\n');
    document.head.appendChild(styleBtn);
  }
  function buscarBotonCompra() {
    var botones = ficha.querySelectorAll('button, a, input[type="submit"]');
    for (var i = 0; i < botones.length; i++) {
      var texto = (botones[i].textContent || botones[i].value || '').toLowerCase();
      if (texto.includes('agregar al carrito') || texto.includes('comprar') || texto.includes('añadir al carrito')) return botones[i];
    }
    return null;
  }
  var intentos = 0;
  function intentarBoton() {
    var boton = buscarBotonCompra();
    if (boton) {
      boton.classList.add('melmak-btn-compra');
      return;
    }
    intentos++;
    if (intentos >= 30) return;
    setTimeout(intentarBoton, 500);
  }
  setTimeout(intentarBoton, 500);
})();
/* ==========================================================
   FIX width y height a las imágenes
   ========================================================== */
(function arreglarDimensionesImagenes() {
  function aplicar() {
    var imgs = document.querySelectorAll('img:not([width]):not([height])');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.naturalWidth && img.naturalHeight) {
        img.setAttribute('width', img.naturalWidth);
        img.setAttribute('height', img.naturalHeight);
      } else {
        // Fallback: si la imagen aún no cargó, usamos onload
        img.addEventListener('load', function () {
          this.setAttribute('width', this.naturalWidth);
          this.setAttribute('height', this.naturalHeight);
        }, { once: true });
      }
    }
  }
  aplicar();
  if (window.MutationObserver) {
    new MutationObserver(debounce(aplicar, 1500)).observe(document.body, { childList: true, subtree: true });
  }
})();
/* ==========================================================
   FIX MENÚ INFORMACIÓN (V8 - MATANDO EL FANTASMA)
   ========================================================== */
(function () {
  var s = document.createElement('style');
  s.textContent = [
    /* 1. ANULAR FANTASMAS DE UIKIT (Pseudo-elementos, sombras de foco, etc.) */
    '.header-menu li::before,',
    '.header-menu li::after,',
    '.header-menu a::before,',
    '.header-menu a::after,',
    '.header-menu .uk-dropdown::before,',
    '.header-menu .uk-dropdown::after {',
    '  display: none !important;',
    '  content: none !important;',
    '}',

    '.header-menu li, .header-menu a, .header-menu .uk-dropdown {',
    '  background: transparent !important;',
    '  background-color: transparent !important;',
    '  box-shadow: none !important;',
    '  outline: none !important;',
    '  border: none !important;',
    '  backdrop-filter: none !important;',
    '}',

    /* 2. Z-INDEX: El texto por encima, el dropdown por detrás */
    '.header-menu li {',
    '  position: relative !important;',
    '}',
    '.header-menu a {',
    '  position: relative !important;',
    '  z-index: 100 !important;', /* El texto siempre arriba */
    '}',
    '.header-menu .uk-dropdown {',
    '  z-index: 50 !important;',  /* La caja amarilla abajo */
    '}',

    /* 3. ANIMACIÓN DE LEVITACIÓN (Igual a CATÁLOGO) */
    'a.desktop-list-link__text--bold:hover,',
    'a.desktop-list-link__text--bold:focus {',
    '  display: inline-block !important;',
    '  animation: melk-levitar 2.6s ease-in-out infinite !important;',
    '  transform-origin: 50% 60% !important;',
    '}',
    '@keyframes melk-levitar {',
    '  0%, 100% { transform: translateY(0) scale(1.04); }',
    '  50% { transform: translateY(-4px) scale(1.05); }',
    '}',

    /* 4. CAJA AMARILLA (Posición y estilo) */
    '.header-menu .uk-dropdown,',
    '.uk-dropdown-bottom-left,',
    '.uk-dropdown-bottom-right {',
    '  background-color: #ffee26 !important;',
    '  border-radius: 16px !important;',
    '  padding: 12px 16px !important;',
    '  box-shadow: 0 8px 24px rgba(0,0,0,0.15) !important;',
    '  border: none !important;',
    '  margin-top: 0px !important;',
    '  top: 100% !important;',
    '}',

    /* 5. ENLACES INTERNOS */
    '.header-menu .uk-dropdown a {',
    '  color: #353535 !important;',
    '  font-weight: 500 !important;',
    '  display: block !important;',
    '  padding: 8px 12px !important;',
    '  border-radius: 8px !important;',
    '}',
    '.header-menu .uk-dropdown a:hover {',
    '  background-color: rgba(255,255,255,0.4) !important;',
    '}'
  ].join('\n');
  document.head.appendChild(s);
})();