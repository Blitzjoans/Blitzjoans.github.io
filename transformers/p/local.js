/* Lo que la página tiene de más cuando corre en el programa del PC. Se carga después del código de la web y amplía sus pantallas. */
(function () {
  var PC = { enlazado: false, conflictos: 0, pendientes: 0, avisos: [], fotos: { fase: 'nada' }, excel: {} }, pc = CTF.pc, ventana = null, oculta = '';
  var num = function (n) { return Number(n || 0).toLocaleString('es-ES'); }, megas = function (b) { return b > 9.5e8 ? (b / 1e9).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' GB' : Math.max(1, Math.round(b / 1e6)) + ' MB'; };
  var n = function (x, uno, varios) { return num(x) + ' ' + (x === 1 ? uno : varios); };
  var cuando = function (t) { return t ? new Date(t).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : 'nunca'; };
  var falla = function (e) { aviso(errorTexto(e), true); };

  /* ---------- Fotos: primero la guardada en este equipo ---------- */
  if (CTF.movil) { var fotos0 = fotos; fotos = function (it, grande) { var l = fotos0(it, grande); return grande && l.length && !/robotmode\.jpg$/.test(l[0]) ? [l[0] + '#g'].concat(l.slice(1)) : l; }; } // «#g»: esta va en grande
  function previa(l) { return !CTF.movil || !/#g$|robotmode\.jpg$/.test(l[0]) ? '' : ' class="previa" style="background-image:url(&quot;foto?c=' + encodeURIComponent(l.map(function (u) { return u.replace(/#g$/, ''); }).filter(function (u) { return !/robotmode\.jpg$/.test(u); }).join(' ')) + '&quot;)"'; } // mientras llega la grande, la pequeña que ya se tiene
  imgHtml = function (lista, extra) {
    if (!lista.length) return ''; var k = lista.join(' ');
    if (ARCH[k]) return '<img src="' + ARCH[k] + '" alt=""' + (extra || '') + '>'; if (ARCH[k] === '') return '';
    return '<img src="' + (CTF.movil ? '' : '/') + 'foto?c=' + encodeURIComponent(k) + '" data-mas="' + esc(k) + '" data-todas="' + esc(k) + '" alt="" loading="lazy" referrerpolicy="no-referrer"' + (extra || previa(lista)) + '>';
  };
  if (CTF.movil) CTFMovil.adelanta(function () { return PC; });

  document.addEventListener('load', function (e) { if (e.target.tagName === 'IMG') e.target.classList.add('ya'); }, true); // mientras carga se ve el robot, no un icono roto

  var SINRED = function (t) { return t === 'red' || t === 'puente'; };
  /* ---------- Estado, arriba ---------- */
  function resumenEstado() {
    if (!PC.enlazado) return [CTF.movil ? 'En este móvil' : 'En este equipo', ''];
    if (PC.freno || PC.conflictos) return [PC.conflictos ? n(PC.conflictos, 'dato que revisar', 'datos que revisar') : 'Necesita que mires algo', 'pc-ojo'];
    if (PC.tipoError && !SINRED(PC.tipoError)) return ['Problema con Drive', 'err'];
    if (PC.oculto === 'entrando') return ['Esperando a que inicies sesión', 'pc-ojo'];
    if (PC.puente === 'fallo' && PC.causa === 'sesion') return ['Falta iniciar sesión' + (PC.pendientes ? ' · ' + num(PC.pendientes) + ' por enviar' : ''), 'pc-ojo'];
    if (PC.puente !== 'listo') return [(PC.puente === 'fallo' ? (navigator.onLine ? 'Sin conectar con Drive' : 'Sin conexión') : 'Conectando con Drive…') + (PC.pendientes ? ' · ' + num(PC.pendientes) + ' por enviar' : ''), PC.puente === 'fallo' && navigator.onLine ? 'pc-ojo' : ''];
    if (PC.haciendo) return [PC.haciendo, ''];
    if (PC.enLinea === false) return ['Sin conexión' + (PC.pendientes ? ' · ' + num(PC.pendientes) + ' por enviar' : ''), ''];
    if (PC.porAprobar) return [num(PC.pendientes) + ' por enviar', 'pc-ojo'];
    if (PC.pendientes) return [num(PC.pendientes) + ' por enviar', ''];
    return [PC.enLinea ? 'Al día con Drive' : 'Conectando…', ''];
  }
  var ponerEstadoWeb = ponerEstado;
  ponerEstado = function () {
    ponerEstadoWeb(); var el = document.getElementById('estado'); if (!el) return; el.title = 'Ver la sincronización';
    if (S.estadoErr || (S.estado && S.estado !== 'Conectado' && S.estado !== 'Actualizando…')) return;
    var r = resumenEstado(); el.textContent = r[0]; el.className = 'estado ' + r[1];
  };

  /* ---------- Aviso de abajo: solo cuando hay algo que decidir ---------- */
  function barra() {
    var x = null, f = PC.freno;
    if (X && CTF.nueva) x = ['nueva', 'Hay una versión nueva de la app.', [['nueva', 'Actualizar', 'azul'], ['luegoN', 'Luego']]];
    else if (PC.excel && PC.excel.cambiado) { var r = PC.excel.resumen; x = ['excel', 'Has cambiado el Excel ' + (PC.excel.k === 'P' ? 'de la plantilla' : 'de tu colección') + ' a mano: ' + [r.altas && n(r.altas, 'figura nueva', 'figuras nuevas'), r.cambios && n(r.cambios, 'cambiada', 'cambiadas'), r.bajas && n(r.bajas, 'quitada', 'quitadas'), r.otros && n(r.otros, 'dato de otras pestañas', 'datos de otras pestañas')].filter(Boolean).join(', ') + '.', [['excelSi', 'Traer los cambios', 'azul'], ['excelNo', 'Dejarlo como estaba']]]; }
    else if (f && f.tipo === 'menos') x = ['freno', 'En Drive hay muchas menos figuras que antes (' + num(f.ahora) + ' en vez de ' + num(f.antes) + '). No he tocado nada aquí. ¿Es correcto?', [['frenoSi', 'Sí, copiar lo de Drive'], ['frenoNo', 'Volver a mirar', 'azul']]];
    else if (f) x = ['freno', 'Vas a quitar ' + num(f.n) + ' figuras de Drive de una vez.', [['verPend', 'Ver cuáles'], ['frenoSi', 'Quitarlas', 'azul']]];
    else if (PC.conflictos) x = ['conf', n(PC.conflictos, 'dato es distinto', 'datos son distintos') + ' aquí y en Drive porque ' + (PC.conflictos === 1 ? 'lo cambiaste' : 'los cambiaste') + ' en los dos sitios.', [['verConf', 'Elegir', 'azul']]];
    else if (PC.porAprobar && PC.pendientes) x = ['apr', n(PC.pendientes, 'cambio listo', 'cambios listos') + ' para enviar a Drive. Las primeras veces te lo pregunto.', [['verPend', 'Revisar y enviar', 'azul']]];
    else if (PC.enlazado && PC.oculto === 'entrando') x = ['entrando', 'Inicia sesión en la ventana de Google que se ha abierto, con la cuenta de la colección. Cuando te diga que ya puedes cerrarla, ciérrala.', []];
    else if (PC.enlazado && PC.puente === 'fallo' && PC.causa === 'sesion') x = ['puente', 'Para conectar con Drive, inicia sesión en Google una vez dentro del programa. Después no hará falta ninguna ventana.', [['entrar', 'Iniciar sesión', 'azul'], ['conectar', 'Usar una ventana']]];
    else if (PC.enlazado && PC.puente === 'listo' && PC.via === 'ventana' && PC.oculto === 'sesion') x = ['ventana', 'Estás conectado con una ventana aparte. Si inicias sesión una vez dentro del programa, ya no la necesitarás.', [['entrar', 'Iniciar sesión', 'azul'], ['luegoV', 'Ahora no']]];
    else if (PC.enlazado && PC.puente === 'fallo' && PC.causa === 'cookies') x = ['puente', 'Tu navegador no deja que esta página se conecte con Drive en segundo plano. Se arregla una sola vez. Mientras, lo que guardes se queda aquí.', [['ayudaCookies', 'Cómo arreglarlo', 'azul'], ['conectar', 'Usar una ventana']]];
    else if (PC.enlazado && PC.puente === 'listo' && PC.via === 'ventana' && PC.causa === 'cookies') x = ['ventana', 'Conectado con la ventana aparte. Si le das permiso al navegador una vez, no la necesitarás más.', [['ayudaCookies', 'Cómo quitarla', 'azul'], ['luegoV', 'Ahora no']]];
    else if (PC.enlazado && PC.puente === 'fallo' && PC.oculto === 'marcha') { if (PC.causa === 'duda') x = ['puente', 'No consigo conectar con tu Drive. Si Google te ha cerrado la sesión, iníciala otra vez. Lo que guardes se queda aquí y se enviará al conectar.', [['entrar', 'Iniciar sesión', 'azul'], ['reintenta', 'Reintentar']]]; else if (navigator.onLine) x = ['puente', 'Ahora mismo no llego a tu Drive. Lo sigo intentando solo; lo que guardes se queda aquí y se enviará al conectar.', [['reintenta', 'Reintentar', 'azul'], ['luego', 'Ahora no']]]; }
    else if (PC.enlazado && PC.puente === 'fallo' && navigator.onLine) x = ['puente', 'No he podido conectar con tu Drive desde este navegador. Lo que guardes se queda aquí y se enviará al conectar.', X ? [['ayudaMovil', 'Qué hago', 'azul'], ['luego', 'Ahora no']] : [['conectar', 'Conectar', 'azul'], ['luego', 'Ahora no']]];
    else if (PC.tipoError && !SINRED(PC.tipoError) && PC.enlazado) x = ['err' + PC.error, PC.error + ' Lo que guardes se queda aquí y se enviará cuando se arregle.', [['cerrarBarra', 'Vale']]];
    else if (PC.avisos && PC.avisos.length) { var a = PC.avisos, u = a[a.length - 1]; x = ['av', '«' + u.figura + '» (' + u.h + '): ' + (u.t === 'recuperada' ? 'se había quitado en un sitio y cambiado aquí. La he conservado.' : 'la quitaste aquí, pero en Drive había cambiado. La he conservado.') + (a.length > 1 ? ' Y ' + (a.length - 1) + ' más.' : ''), [['avisosOk', 'Entendido']]]; }
    var el = document.getElementById('pc-barra'); if (!x || oculta === x[0]) { if (el) el.remove(); return; }
    var h = '<span>' + esc(x[1]) + '</span>' + x[2].map(function (b) { return '<button class="bt ' + (b[2] || '') + '" data-pc="' + b[0] + '">' + b[1] + '</button>'; }).join('');
    if (!el) { el = document.createElement('div'); el.id = 'pc-barra'; el.setAttribute('role', 'status'); document.body.appendChild(el); } if (el._h !== h) { el.innerHTML = h; el._h = h; }
  }

  /* ---------- Ventana propia ---------- */
  function abrirV(pinta) { cerrarV(); ventana = document.createElement('div'); ventana.id = 'pc-vent'; ventana.innerHTML = '<div class="pc-caja" role="dialog" aria-modal="true"></div>'; document.body.appendChild(ventana); var c = ventana.firstChild; pinta(c); var b = document.createElement('button'); b.className = 'cerrar'; b.setAttribute('aria-label', 'Cerrar'); b.textContent = '×'; b.onclick = cerrarV; c.appendChild(b); ventana.onclick = function (e) { if (e.target === ventana) cerrarV(); }; b.focus(); }
  function cerrarV() { if (ventana) ventana.remove(); ventana = null; CTF.alPaso = null; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ventana) { e.stopPropagation(); cerrarV(); } }, true);
  var val = function (x) { return x === '' || x === null || x === undefined ? '<i>vacío</i>' : esc(typeof x === 'number' ? x.toLocaleString('es-ES') : x); };
  function verPendientes() {
    pc('pendientes').then(function (r) {
      abrirV(function (c) {
        c.innerHTML = '<h2>Lo que se va a enviar a Drive</h2><p>' + ([r.altas && n(r.altas, 'figura nueva', 'figuras nuevas'), r.cambios && n(r.cambios, 'figura cambiada', 'figuras cambiadas'), r.bajas && n(r.bajas, 'figura quitada', 'figuras quitadas'), r.otros && n(r.otros, 'apunte de precios o valor', 'apuntes de precios o valor')].filter(Boolean).join(', ') || 'Fotos o enlaces de la plantilla') + '.</p>' +
          (r.ejemplos.length ? '<ul class="pc-lista">' + r.ejemplos.map(function (e) { return '<li><b>' + esc(e.figura) + '</b> <small>' + esc(e.linea) + '</small> ' + (e.t === 'alta' ? '· nueva' : e.t === 'baja' ? '· se quita' : e.cambios.map(function (x) { return '<br><small>' + esc(x[0]) + ':</small> ' + val(x[1]) + ' → ' + val(x[2]); }).join('')) + '</li>'; }).join('') + '</ul>' : '') +
          '<p class="pc-nota">Al enlazar se guardó una copia de tu colección en Drive, en «Copias de seguridad», con el nombre «…antes_del_PC».</p><div class="pc-acc"><button class="bt azul" data-pc="enviarSiempre">Enviar, y a partir de ahora hacerlo solo</button><button class="bt" data-pc="enviarUna">Enviar solo esta vez</button></div>';
      });
    }, falla);
  }
  function verConflictos() {
    pc('conflictos').then(function (l) {
      if (!l.length) { cerrarV(); return; }
      abrirV(function (c) {
        c.innerHTML = '<h2>¿Con cuál te quedas?</h2><p>Son datos que cambiaste aquí y también en otro sitio antes de que se juntaran.</p><ul class="pc-lista">' + l.map(function (x, i) { return '<li><b>' + esc(x.figura) + '</b> <small>' + esc(x.h) + ' · ' + esc(x.c) + '</small><div class="pc-dos"><button data-pc="res" data-i="' + i + '" data-c="mio"><small>Lo de este equipo</small>' + val(x.mio) + '</button><button data-pc="res" data-i="' + i + '" data-c="drive"><small>Lo de Drive</small>' + val(x.drive) + '</button></div></li>'; }).join('') + '</ul>' +
          (l.length > 3 ? '<div class="pc-acc"><button class="bt" data-pc="resT" data-c="mio">Todo lo de este equipo</button><button class="bt" data-pc="resT" data-c="drive">Todo lo de Drive</button></div>' : '');
      });
    }, falla);
  }
  function refrescar() { // la colección ha cambiado por detrás
    if (!S.version) return; if (aMedias()) { clearTimeout(refrescar.t); refrescar.t = setTimeout(refrescar, 3000); return; }
    sincronizar().then(function () { estado('Conectado'); pintar(); traerLinea(S.linea); precargar(); cargarVal(); }).catch(function () {});
  }

  /* ---------- Ajustes ---------- */
  var X = CTF.movil ? window.CTFMovil : null, util = { b: function (a, t, c) { return '<button class="bt ' + (c || '') + '" data-pc="' + a + '">' + t + '</button>'; }, n: n, num: num, megas: megas, cuando: cuando, falla: falla, SINRED: SINRED, resumenEstado: resumenEstado, abrirV: abrirV, cerrarV: cerrarV };
  if (X) for (var q = AJ_TABS.length - 1; q >= 0; q--) if (AJ_TABS[q][0] === 'archivos') AJ_TABS.splice(q, 1); // en el móvil está en su propia sección
  AJ_TABS.unshift(['pc', X ? X.tab : 'Este equipo']);
  function fotosHtml() {
    var f = PC.fotos || {}, b = function (a, t, c) { return '<button class="bt ' + (c || '') + '" data-pc="' + a + '">' + t + '</button>'; };
    if (f.fase === 'mirando') return ajFila('Fotos', 'Mirando qué fotos hay en Drive… ' + (f.n ? num(f.n) + ' vistas.' : ''), '');
    if (f.fase === 'listo') return ajFila('Fotos', 'Faltan ' + num(f.faltan) + ' de ' + num(f.hay) + '. Ocupan ' + megas(f.bytes) + '.', b('bajarFotos', 'Descargar ' + megas(f.bytes), 'azul'));
    if (f.fase === 'bajando') { var p = f.bytes ? Math.round(100 * f.van / f.bytes) : 0; return '<div class="aj-fila"><div class="tx"><b>Descargando fotos</b><div class="pc-prog"><i style="width:' + p + '%"></i></div><small>' + num(f.hechas) + ' de ' + num(f.faltan) + ' · ' + megas(f.van) + ' de ' + megas(f.bytes) + '. Puedes seguir usando la web mientras, y pararla cuando quieras: no repite lo que ya está.</small></div><div class="aj-acc">' + (f.parando ? '<small>Parando…</small>' : b('pararFotos', 'Parar')) + '</div></div>'; }
    if (f.fase === 'pausa') return ajFila('Fotos', 'Se ha parado en ' + num(f.hechas) + ' de ' + num(f.faltan) + '. ' + esc(f.error || '') + ' Al seguir, no repite las que ya están.', b('mirarFotos', 'Seguir', 'azul'));
    if (f.fase === 'vacio') return ajFila('Fotos', 'En Drive no hay fotos guardadas. Actívalo en la web: Ajustes → Fotos.', b('mirarFotos', 'Volver a mirar'));
    if (f.fase === 'hecho') return ajFila('Fotos', 'Guardadas en este equipo. Las que se añadan en Drive se traen solas.' + (f.malas ? ' No se han podido leer ' + num(f.malas) + '.' : ''), b('mirarFotos', 'Comprobar'));
    return ajFila('Traer las fotos de Drive', 'Para verlas sin internet. Antes de descargarlas te digo cuánto ocupan.' + (f.error ? ' ' + esc(f.error) : ''), b('mirarFotos', 'Ver cuánto ocupan', 'azul'));
  }
  function pestanaPC() {
    if (X) return X.pestana(PC, util);
    var b = function (a, t, c) { return '<button class="bt ' + (c || '') + '" data-pc="' + a + '">' + t + '</button>'; }, L = [];
    if (!PC.enlazado) L.push(ajFila('Enlazar con Drive', 'Ahora mismo todo se guarda solo en este equipo.', b('enlazar', 'Enlazar', 'azul')));
    else {
      var r = resumenEstado(), t = PC.tipoError && !SINRED(PC.tipoError) ? PC.error : 'Última vez: ' + cuando(PC.ultimaOk) + '.' + (PC.pendientes ? ' Por enviar: ' + num(PC.pendientes) + '.' : '');
      L.push(ajFila(esc(r[0]), esc(t), PC.puente === 'fallo' ? (PC.causa === 'sesion' ? '' : PC.oculto === 'marcha' ? b('reintenta', 'Reintentar') + (PC.causa === 'duda' ? b('entrar', 'Iniciar sesión', 'azul') : '') : b('conectar', 'Conectar', 'azul')) : b('ahora', 'Sincronizar ahora')));
      if (PC.conflictos) L.push(ajFila('Datos distintos en los dos sitios', n(PC.conflictos, 'dato', 'datos') + ' por decidir.', b('verConf', 'Elegir', 'azul')));
      if (PC.pendientes && !PC.automatico) L.push(ajFila('Cambios por enviar', 'Míralos antes de que lleguen a Drive.', b('verPend', 'Revisar', 'azul')));
      if (PC.oculto === 'marcha' && PC.puente === 'listo') L.push(ajFila('Sesión de Google del programa', 'Se usa solo para tu colección, sin ventana a la vista. La guarda tu navegador en este equipo.', b('olvidar', 'Cerrar sesión')));
      else if (PC.oculto === 'sesion' && (PC.puente === 'fallo' || PC.via === 'ventana')) L.push(ajFila('Conectar sin ventana extra', 'Inicia sesión en Google una vez dentro del programa.', b('entrar', 'Iniciar sesión', 'azul') + b('detalles', 'Copiar detalles')));
      else if (PC.oculto === 'entrando') L.push(ajFila('Esperando a que inicies sesión', 'Hazlo en la ventana de Google que se ha abierto y ciérrala cuando te lo diga.', ''));
      else if (PC.puente === 'listo' && PC.via === 'ventana') L.push(ajFila('Conectado con una ventana aparte', 'Déjala minimizada' + (PC.causa === 'cookies' ? ', o dale permiso al navegador y se cierra sola.' : '.'), PC.causa === 'cookies' ? b('ayudaCookies', 'Cómo quitarla') : b('detalles', 'Copiar detalles')));
      else if (PC.puente === 'fallo') L.push(ajFila('No conecta', PC.causa === 'cookies' ? 'El navegador bloquea la conexión en segundo plano.' : 'Google no ha dejado abrir tu web desde aquí.', PC.causa === 'cookies' ? b('ayudaCookies', 'Cómo arreglarlo') : b('detalles', 'Copiar detalles')));
      L.push(ajFila('Enviar mis cambios solo', 'Al momento si hay internet; si no, en cuanto vuelva.', '<label class="sw"><input type="checkbox" role="switch" data-pcs="automatico"' + (PC.automatico ? ' checked' : '') + ' aria-label="Enviar mis cambios solo"><span aria-hidden="true"></span></label>'));
    }
    return ajSec('Drive', L) + (PC.enlazado ? ajSec('Fotos', [fotosHtml()]) : '') +
      ajSec('Tus archivos en este equipo', [ajFila('La carpeta', esc(PC.carpeta || ''), b('carpeta', 'Abrir')), ajFila('Tu colección en Excel', 'Se actualiza sola. Si la cambias a mano y la guardas, te preguntaré si quieres traer los cambios.', b('xlsC', 'Abrir')), ajFila('La plantilla en Excel', '', b('xlsP', 'Abrir'))],
        'Para llevártelo todo a otro equipo o a un pendrive, cierra el programa y copia la carpeta entera. Dentro no va ninguna clave de tu cuenta de Google.') +
      ajSec('El programa', [ajFila('Abrirlo en su propia ventana', 'Sin pestañas ni barra de direcciones. Se nota la próxima vez que lo abras.', '<label class="sw"><input type="checkbox" role="switch" data-pcs="ventana"' + (PC.ventana ? ' checked' : '') + ' aria-label="Abrirlo en su propia ventana"><span aria-hidden="true"></span></label>'), ajFila('Acceso directo', 'Pone un icono en tu escritorio.', b('acceso', 'Crear')), ajFila('Cerrar el programa', 'Se cierra solo al cerrar esta ventana.', b('salir', 'Cerrar'))].concat(PC.enlazado ? [ajFila('Desenlazar de Drive', 'Todo se queda en este equipo y deja de sincronizarse.', b('soltar', 'Desenlazar'))] : []), 'Versión ' + esc(PC.version || '') + '.');
  }
  var CAMBIOS = [['Copia de las fotos en tu Drive', 'Buscar fotos en sus webs'], [/>Guardar las fotos en Drive</g, '>Descargar las que falten<'], ['aria-label="Guardar las fotos en Drive"', 'aria-label="Descargar las que falten"'], ['por si su web cae. Sigue sola cada 10 minutos, aunque cierres la página, y se apaga al terminar.', 'bajándolas de TFU, Unicron o TFWiki. Con Drive enlazado normalmente no hace falta. Sigue mientras el programa esté abierto y se apaga al terminar.'],
    ['Cada domingo por la noche, aunque no abras la web.', 'Cada domingo por la noche o, si el programa estaba cerrado, la próxima vez que lo abras.'], ['van a la papelera de Drive', 'van a la carpeta «Papelera» y se borran a los 30 días'], ['La hoja de Google Sheets donde se guarda todo.', 'El Excel de este equipo.'], ['La carpeta en Drive', 'La carpeta de este equipo'], ['Ordenar la carpeta de Drive', 'Ordenar la carpeta'],
    ['El día 1 de cada mes.', 'El día 1 de cada mes. Si ya lo ha hecho Drive, aquí no se repite.'], ['Lee en tu navegador las ventas', 'Con este programa abierto, lee en tu navegador las ventas']];
  var ajustesWeb = ajustes;
  ajustes = function () {
    var h = ajustesWeb(); if (!h) return h;
    if (S.ajTab === 'pc') return h.replace(/<div class="aj-cuerpo">[\s\S]*$/, function () { return '<div class="aj-cuerpo">' + pestanaPC() + '</div></div></div>'; });
    if (X && S.ajTab === 'fotos') h = h.replace(/<section class="aj-sec"><h3>Copia de las fotos en tu Drive[\s\S]*?<\/section>/, ''); (X ? X.cambios : CAMBIOS).forEach(function (c) { h = typeof c[0] === 'string' ? h.split(c[0]).join(c[1]) : h.replace(c[0], c[1]); }); return h;
  };
  S.ajTab = 'pc';

  /* ---------- Botones ---------- */
  var HACER = {
    reintenta: function () { pc('reintenta').catch(falla); aviso('Vuelvo a intentarlo…'); },
    entrar: function () { if (CTFP.estado === 'listo' && CTFP.via === 'ventana') CTFP.soltarVentana(); pc('entrar').catch(falla); }, olvidar: function () { pc('olvidar').then(function () { aviso('Sesión cerrada. Tus datos siguen aquí.'); }, falla); },
    conectar: function () { if (!CTFP.abrirVentana()) aviso('El navegador ha bloqueado la ventana. Permite las ventanas emergentes de esta página.', true); oculta = 'puente'; barra(); }, luego: function () { oculta = 'puente'; barra(); }, luegoV: function () { oculta = 'ventana'; barra(); }, luegoN: function () { oculta = 'nueva'; barra(); }, ayudaCookies: function () { abrirV(function (c) { c.innerHTML = ayudaCookies(); }); },
    detalles: function () { navigator.clipboard.writeText('Versión ' + PC.version + '\n' + (CTFP.diag.join('\n') || 'Sin detalles') + '\nVía: ' + (PC.via || '-') + '  Causa: ' + (PC.causa || '-') + '\n' + navigator.userAgent).then(function () { aviso('Detalles copiados. Pégalos donde los necesites.'); }, falla); },
    acceso: function () { pc('acceso').then(function () { aviso('Ya tienes «Colección Transformers» en el escritorio.'); }, falla); },
    ahora: function () { pc('ahora').catch(falla); }, verPend: verPendientes, verConf: verConflictos, enlazar: function () { abrirV(function (c) { pintarEnlace(c, function () { location.reload(); }); }); },
    enviarSiempre: function () { cerrarV(); pc('aprobar', { siempre: true }).catch(falla); }, enviarUna: function () { cerrarV(); pc('aprobar', { siempre: false }).catch(falla); },
    frenoSi: function () { pc('freno', { si: true }).catch(falla); }, frenoNo: function () { pc('freno', { si: false }).then(function () { return pc('ahora'); }).catch(falla); },
    excelSi: function () { pc('excelTraer', { si: true }).then(function (r) { aviso('Traídos los cambios del Excel.'); }, falla); }, excelNo: function () { pc('excelTraer', { si: false }).then(function () { aviso('Tu Excel cambiado queda en «Copias de seguridad».'); }, falla); },
    avisosOk: function () { pc('quitarAvisos').catch(falla); }, cerrarBarra: function () { oculta = 'err' + PC.error; barra(); },
    mirarFotos: function () { pc('mirarFotos').catch(falla); }, bajarFotos: function () { pc('bajarFotos').catch(falla); }, pararFotos: function () { pc('pararFotos').catch(falla); },
    carpeta: function () { pc('abrir', { r: '' }).catch(falla); }, xlsC: function () { pc('abrir', { r: 'Coleccion_Transformers.xlsx' }).catch(falla); }, xlsP: function () { pc('abrir', { r: 'Plantilla_Coleccion_Transformers.xlsx' }).catch(falla); },
    salir: function () { pc('cerrar').catch(function () {}); },
    soltar: function () { abrirV(function (c) { c.innerHTML = '<h2>¿Desenlazar de Drive?</h2><p>No se borra nada, ni aquí ni en Drive. ' + (PC.pendientes ? '<b>Hay ' + n(PC.pendientes, 'cambio', 'cambios') + ' sin enviar.</b>' : '') + '</p><div class="pc-acc"><button class="bt peligro" data-pc="soltarSi">Desenlazar</button></div>'; }); }, soltarSi: function () { cerrarV(); pc('soltar').catch(falla); },
    res: function (b) { pc('resolver', { i: Number(b.getAttribute('data-i')), cual: b.getAttribute('data-c') }).then(function (l) { if (l.length) verConflictos(); else { cerrarV(); aviso('Resuelto.'); } refrescar(); }, falla); }, resT: function (b) { pc('resolver', { cual: b.getAttribute('data-c') }).then(function () { cerrarV(); aviso('Resuelto.'); refrescar(); }, falla); }
  };
  if (X) Object.assign(HACER, X.hacer(util));
  function abrirArchivo(r) { if (X) pc('leer', { r: r }).then(function (x) { CTF.bajar(x); aviso('Descargado: ' + x.n); }, falla); else pc('abrir', { r: r }).catch(falla); }
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var b = t.closest('[data-pc]'); if (b) { e.preventDefault(); e.stopPropagation(); HACER[b.getAttribute('data-pc')](b); return; }
    if (t.id === 'estado') { e.preventDefault(); e.stopPropagation(); S.ajTab = 'pc'; S.ajustesAbierto = true; pintar(); return; }
    var a = t.closest('a[href]'); if (!a) return; var h = a.getAttribute('href'), m = /docs\.google\.com\/spreadsheets\/d\/(COLECCION|PLANTILLA)\//.exec(h), r = null;
    if (m) r = m[1] === 'COLECCION' ? 'Coleccion_Transformers.xlsx' : 'Plantilla_Coleccion_Transformers.xlsx'; else if (/^\/(archivo|carpeta)\?r=/.test(h)) r = decodeURIComponent(h.split('r=')[1]);
    if (r !== null) { e.preventDefault(); e.stopPropagation(); abrirArchivo(r); }
  }, true);
  document.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-pcs'); if (k) { e.stopPropagation(); pc(k, { v: e.target.checked }).catch(falla); } }, true);

  window.addEventListener('pagehide', function () { pc('meVoy', { c: CTFP.cid }, true).catch(function () {}); });
  /* ---------- Avisos del programa ---------- */
  var es = new EventSource('/eventos?t=' + CTF.token + '&c=' + CTFP.cid), vivo = true; CTFP.escuchar(es);
  window.addEventListener('online', repinta); window.addEventListener('offline', repinta);
  CTF.alNueva = CTF.alInstalar = function () { repinta(); };
  function repinta() { ponerEstado(); barra(); if (S.ajustesAbierto && S.datos) pintar(); }
  function otraVez() { if (aMedias()) { setTimeout(otraVez, 3000); return; } var h = false; Object.keys(ARCH).forEach(function (k) { if (ARCH[k] === '') { delete ARCH[k]; delete PIDIENDO[k]; h = true; } }); if (h && S.datos) { delete PUESTO['z-cont']; delete PUESTO['z-vent']; pintar(); } } // fotos que no llegaron por falta de conexión
  es.addEventListener('estado', function (e) { var antes = PC.puente; PC = JSON.parse(e.data); if (PC.puente === 'listo' && antes !== 'listo') setTimeout(otraVez, 300); vivo = true; if ((PC.puente === 'listo' && oculta === 'puente') || (PC.via !== 'ventana' && oculta === 'ventana')) oculta = ''; if (CTF.alPaso) CTF.alPaso(PC.paso); repinta(); });
  es.addEventListener('datos', function (e) { var d = JSON.parse(e.data); refrescar(); if (d.n) aviso(d.k === 'P' ? 'El catálogo ha cambiado en Drive y ya está al día aquí.' : 'Al día: ' + n(d.n, 'cambio que ha llegado', 'cambios que han llegado') + '.'); });
  es.addEventListener('tarea', function () { refrescar(); });
  es.addEventListener('adios', function () { es.close(); document.body.innerHTML = '<div style="max-width:520px;margin:18vh auto;padding:0 20px;text-align:center"><h1>El programa se ha cerrado</h1><p>Todo está guardado. Ya puedes cerrar esta pestaña.</p></div>'; });
  es.onerror = function () {
    if (vivo) { vivo = false; setTimeout(function () { if (!vivo) { S.estado = 'Programa cerrado'; S.estadoErr = true; ponerEstado(); } }, 4000); }
    if (es.readyState === 2) setInterval(function () { fetch('/quien').then(function (r) { if (r.ok) location.reload(); }, function () {}); }, 3000);
  };
})();
