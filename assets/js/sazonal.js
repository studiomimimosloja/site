'use strict';
// Carregado no <head>, antes de a página aparecer: marca a temporada de Natal
// (1º de outubro a 25 de dezembro). Fora dela, o main.js esconde a vitrine, o popup,
// a aba e os produtos de Natal. Mudou as datas? Mude também em scripts/gerar-paginas.mjs.
// A marca também serve para a vitrine já nascer com o espaço reservado e não
// "empurrar" a página quando os produtos chegarem do banco.
var hojeSazonal = new Date();
window.TEMPORADA_NATAL = hojeSazonal.getMonth() >= 9 && !(hojeSazonal.getMonth() === 11 && hojeSazonal.getDate() > 25);
if (window.TEMPORADA_NATAL) document.documentElement.classList.add('natal-temporada');
