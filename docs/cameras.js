// Botoes do mapa: posicao em pixels do mapa de 230x270, igual a do jogo
(function () {
  var cams = [['1A', 'palco', 94, 77], ['1B', 'salão', 94, 131], ['1C', 'toca do pirata', 23, 169], ['5', 'bastidores', 19, 107], ['3', 'fliperamas', 41, 202],
    ['2A', 'corredor oeste', 67, 226], ['4A', 'corredor leste', 122, 226], ['2B', 'corredor sul', 94, 256], ['6', 'cozinha', 146, 202], ['7', 'banheiros', 196, 91], ['8', 'entrada', 94, 29]];
  var img = document.getElementById('camera'), nome = document.getElementById('nome'), mapa = document.getElementById('mapa'), quadro = img.parentNode, vez = 0;
  var botoes = cams.map(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = c[0]; b.setAttribute('aria-label', 'Câmera ' + c[0] + ', ' + c[1]); b.setAttribute('aria-pressed', i === 0);
    b.style.left = c[2] / 2.3 + '%'; b.style.top = c[3] / 2.7 + '%';
    b.addEventListener('click', function () {
      var minha = ++vez, nova = new Image();
      quadro.classList.add('chiado');
      botoes.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      nome.textContent = 'CAM ' + c[0] + ', ' + c[1];
      nova.onload = function () { if (minha === vez) { img.src = nova.src; img.alt = 'Câmera: ' + c[1]; setTimeout(function () { if (minha === vez) quadro.classList.remove('chiado'); }, 140); } };
      nova.onerror = function () { if (minha === vez) { quadro.classList.remove('chiado'); nome.textContent = 'CAM ' + c[0] + ' sem sinal. Toque de novo.'; } };
      nova.src = 'img/cam' + i + '.webp';
    });
    mapa.appendChild(b);
    return b;
  });
})();
