/* BILL ARENA · Heraldry. Each stamp has its own paint servers, even inside a repeated row. */
(() => {
  'use strict';
  let serial = 0;
  const path = (d, fill, stroke = 'none', width = 0) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const mirror = part => part + '<g transform="translate(128 0) scale(-1 1)">' + part + '</g>';
  const metal = {
    gold: ['#fffaaf','#ffce47','#c86b0e','#ffec7c','#db7c20'],
    ice: ['#ffffff','#c2eeff','#477eb5','#d0f9ff','#71a8d1']
  };

  function stamp(size, fallback, icy, draw) {
    const prefix = 'bill-emblem-' + (++serial) + '-';
    const px = Number.isFinite(+size) && +size > 0 ? +size : fallback;
    let defs = '';
    function paint(key, colors, from = 5, to = 120) {
      defs += `<linearGradient id="${prefix + key}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${from}" y2="${to}">` +
        colors.map((color,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('') + '</linearGradient>';
      return 'url(#' + prefix + key + ')';
    }
    const colors = {
      edge: paint('metal', icy ? metal.ice : metal.gold),
      light: icy ? '#edffff' : '#fffbb6',
      deep: icy ? '#2b5b95' : '#924212',
      dark: icy ? '#0c2343' : '#421705',
      ink: '#080d1a',
      paint
    };
    const body = draw(colors);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="${px}" height="${px}" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true" focusable="false"><defs>${defs}</defs>${body}</svg>`;
  }

  function shield(p, id) {
    const field = p.paint('field', id === 'den' ? ['#158ffe','#153885','#091947'] :
      id === 'bill' ? ['#d8520b','#8f2408','#4a0f09'] : ['#1a4770','#101f3e','#08162b'], 10);
    const outer = 'M64 7Q39 22 9 22L13 63Q16 101 64 124Q112 101 115 63L119 22Q89 22 64 7Z';
    return path(outer,p.edge,p.ink,5) +
      path('M10 23Q36 23 64 8Q92 23 118 23L112 28Q87 26 64 15Q41 26 16 28Z',p.light) +
      mirror(path('M10 23L20 30L23 61L15 69Z',p.deep) +
        path('M15 68Q22 101 64 123L64 113Q34 101 23 61Z',p.deep) +
        path('M15 68L23 61Q26 89 47 104Q23 92 15 68Z',p.light)) +
      path('M64 16Q41 27 19 29L22 61Q25 93 64 114Q103 93 106 61L109 29Q87 27 64 16Z',field,p.dark,3) +
      path('M64 18L64 112Q26 92 24 61L21 31Q43 28 64 18Z','#fff2') +
      mirror(path('M15 25L19 29L16 33L12 29Z',p.light,p.deep,1));
  }

  function lion(p) {
    const mane = p.paint('mane',['#ffbd30','#ad450c','#591804'],23,95);
    const face = p.paint('face',['#fff28d','#ffb627','#bf500e'],30,88);
    return path('M64 17L33 23L7 52L20 50L8 76L22 72L19 93L37 87L45 104L51 99L64 116L77 99L83 104L91 87L109 93L106 72L120 76L108 50L121 52L95 23Z',mane,p.dark,4) +
      mirror(
        path('M39 26L12 49L28 43L13 71L30 58L23 88L41 69L35 88L45 99L42 82L58 98L45 60Z',p.edge) +
        path('M13 48L30 36L25 44ZM15 70L32 46L28 58ZM24 86L31 63L32 74Z',p.light) +
        path('M44 37Q37 24 28 30Q18 38 32 52L43 50Z','#ffb725',p.dark,3) +
        path('M38 40Q30 29 28 38L34 47Z',p.dark)
      ) +
      path('M42 31L64 27L86 31L96 48L92 70L79 82L64 104L49 82L36 70L32 48Z',face,p.dark,3) +
      mirror(
        path('M35 44L43 34L56 38L47 40L42 47L36 52Z','#ffe16d') +
        path('M34 50L42 56L47 65L52 66L48 76L39 66Z','#b64b0d') +
        path('M37 45L61 53L57 61L46 58Z',p.dark) +
        path('M44 51L57 55L50 56Z','#fffece') +
        path('M58 54L55 67L45 71L43 62L50 65Z','#ffe375')
      ) +
      path('M64 77L81 78L75 90L64 98L53 90L47 78Z',p.dark) +
      path('M55 86L64 84L73 86L64 94Z','#ffe9a6') +
      mirror(path('M64 69L53 65L43 71L47 80L55 83L64 78Z','#fff4ba',p.dark,2.4)) +
      path('M52 67L57 63H71L76 67L64 77Z',p.dark) +
      path('M56 67L59 65H69L62 68Z','#fb9644') +
      path('M38 32L27 6L51 18L64 3L77 18L101 6L90 32L64 38Z',p.edge,p.dark,4) +
      path('M31 10L50 20L41 26ZM64 6L77 21L64 29L51 21ZM97 10L87 25L78 21Z',p.light) +
      path('M39 27L64 32L89 27L88 31L64 36L40 31Z','#ffcc3b') +
      path('M64 12L72 22L64 31L56 22Z','#a51a08','#7c3405',2) +
      path('M64 14V22L58 22Z','#ffb366') + path('M64 14V22L70 22Z','#ff4934');
  }

  function wolf(p) {
    const fur = p.paint('fur',['#c7fcff','#5386b8','#21467c'],12,89);
    return path('M64 22L44 25L21 4L19 40L12 60L23 57L11 82L31 76L34 94L45 88L64 111L83 88L94 94L97 76L117 82L105 57L116 60L109 40L107 4L84 25Z',fur,p.dark,5) +
      mirror(
        path('M22 8L42 30L26 48L22 39Z','#e7ffff') +
        path('M26 17L39 32L26 42Z','#204978') +
        path('M26 17L39 32L33 33Z','#84bce7') +
        path('M64 23L44 26L29 41L50 33L35 49L49 48L64 72Z','#adcfe8') +
        path('M64 23L53 38L64 63Z',p.light) +
        path('M40 36L15 58L37 50L18 76L41 65L37 87L49 81L64 105V78L53 60L40 54L31 43Z',p.light) +
        path('M39 59L20 74L39 66L37 87L47 71L45 78L57 89L56 76Z','#91c6ee') +
        path('M29 43L56 52L62 68L44 63Z','#071837') +
        path('M38 49L55 54L56 59L47 57Z','#08eaff') +
        path('M40 50L51 53L51 55L46 55Z','#ffffff') +
        path('M60 58L53 68L50 79L64 87V64Z','#edfaff')
      ) +
      path('M64 64L56 76L64 80L72 76Z','#83aad6') +
      path('M52 76L57 73H71L76 76L64 87Z',p.dark) +
      path('M55 76L59 75H68L62 78Z','#5791b6') +
      path('M52 85L64 88L76 85L64 94Z',p.dark) +
      path('M64 24L72 36L64 51L56 36Z','#06caff',p.dark,2.6) +
      path('M64 24L64 40L57 36Z','#e9ffff') +
      path('M64 40L71 36L64 49Z','#0a69eb');
  }

  function blades(p) {
    return mirror(
      path('M6 4L30 14L93 78L78 93L14 30Z','#94c8ed',p.ink,4) +
      path('M7 6L29 15L92 78L85 85Z','#efffff') +
      path('M8 9L85 85L79 91L15 30Z','#4782ba') +
      path('M20 20L87 83L82 87Z','#a5eaff') +
      path('M82 94L94 82L117 105L105 117Z','#af4712',p.ink,4) +
      path('M91 100L100 91M98 107L107 98','none','#ffcb50',4) +
      path('M100 112L112 100L123 105L120 120L105 123Z',p.edge,p.ink,3.8) +
      path('M103 112L113 103L113 112Z',p.light) +
      path('M64 98L78 79L99 63L109 65L101 75L92 79L79 92L75 101L65 109Z',p.edge,p.ink,3.5) +
      path('M68 97L80 80L99 66L104 66L84 84Z',p.light)
    ) +
    path('M64 35L89 61L64 91L39 61Z',p.edge,p.ink,4) +
    path('M64 42L81 61L64 82L47 61Z','#0877ea','#503115',2) +
    path('M64 43V62H48Z','#d4ffff') +
    path('M64 43V62H80Z','#00cfff') +
    path('M48 62H64V81Z','#28aeff') +
    path('M64 54L71 62L64 71L57 62Z','#f1ffff');
  }

  window.crest = (id, size = 48) => stamp(size,48,id === 'den',p =>
    shield(p,id) + (id === 'den' ? wolf(p) : id === 'bill' ? lion(p) : blades(p)));

  window.medal = (rank, size = 32) => stamp(size,32,Number(rank) === 2,p => {
    const second = Number(rank) === 2;
    const enamel = p.paint('disc',second ? ['#205485','#0a1c38'] : ['#994906','#4a200b'],14,95);
    const digit = second ?
      'M44 38Q48 25 65 25Q84 25 84 41Q84 51 71 60L62 67H85V78H43V69L61 53Q71 45 71 41Q71 36 65 36Q58 36 55 44Z' :
      'M42 40L61 26H74V67H85V78H44V67H59V43L49 50Z';
    return mirror(
      path('M36 67L66 82L43 123L35 107L15 111Z',second?'#1d6eaf':'#ca3315',p.ink,4) +
      path('M41 74L47 78L30 105L22 107Z',second?'#84d9ff':'#ffaf3e')
    ) +
      '<circle cx="64" cy="51" r="47" fill="'+p.edge+'" stroke="'+p.ink+'" stroke-width="5"/>' +
      '<circle cx="64" cy="51" r="38" fill="'+enamel+'" stroke="'+p.light+'" stroke-width="2"/>' +
      path(digit,p.light);
  });
})();
