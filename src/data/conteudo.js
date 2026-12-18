/* Texto público da LP, conforme o briefing V2.0 (Notta Marketing). */

import nv1Capa from '../assets/img/fotos/nv1-capa.jpg';
import nv1CapaThumb from '../assets/img/fotos/nv1-capa-thumb.jpg';
import nv1Casco from '../assets/img/fotos/nv1-casco.jpg';
import nv1CascoThumb from '../assets/img/fotos/nv1-casco-thumb.jpg';
import nv1Popa from '../assets/img/fotos/nv1-popa.jpg';
import nv1PopaThumb from '../assets/img/fotos/nv1-popa-thumb.jpg';
import nv1Cabine from '../assets/img/fotos/nv1-cabine.jpg';
import nv1CabineThumb from '../assets/img/fotos/nv1-cabine-thumb.jpg';
import nv1Camarote from '../assets/img/fotos/nv1-camarote.jpg';
import nv1CamaroteThumb from '../assets/img/fotos/nv1-camarote-thumb.jpg';

import nv2Capa from '../assets/img/fotos/nv2-capa.jpg';
import nv2CapaThumb from '../assets/img/fotos/nv2-capa-thumb.jpg';
import nv2TresQuartos from '../assets/img/fotos/nv2-tres-quartos.jpg';
import nv2TresQuartosThumb from '../assets/img/fotos/nv2-tres-quartos-thumb.jpg';
import nv2Lateral from '../assets/img/fotos/nv2-lateral.jpg';
import nv2LateralThumb from '../assets/img/fotos/nv2-lateral-thumb.jpg';
import nv2Popa from '../assets/img/fotos/nv2-popa.jpg';
import nv2PopaThumb from '../assets/img/fotos/nv2-popa-thumb.jpg';
import nv2Proa from '../assets/img/fotos/nv2-proa.jpg';
import nv2ProaThumb from '../assets/img/fotos/nv2-proa-thumb.jpg';

import marcaNv1 from '../assets/img/logo/nv-i.png';
import marcaNv2 from '../assets/img/logo/nv-ii.png';

export const SERVICOS = [
  {
    nome: 'Apoio marítimo',
    texto: 'Apoio com embarcação para as atividades da sua empresa no mar. Informe o local e o tipo de operação para consultar a disponibilidade.',
  },
  {
    nome: 'Embarque e desembarque de passageiros',
    texto: 'Para planejar o embarque ou desembarque, informe os pontos de origem e destino e o número de passageiros.',
  },
  {
    nome: 'Cabotagem',
    texto: 'Consulte a NV para operações de cabotagem. Informe a origem, o destino e a data prevista.',
  },
  {
    nome: 'Serviço de rancho',
    texto: 'Apoio logístico ao rancho de bordo. O serviço não inclui o fornecimento de alimentos pela NV.',
  },
];

/* Ficha técnica: manter a notação "+1" até o cliente esclarecer o significado.
   `principais` aparecem em destaque; `outros` logo abaixo.
   Fotos: cada barco usa só as próprias fotos (nunca repetir entre as embarcações). */
export const EMBARCACOES = [
  {
    id: 'nv1',
    nome: 'NV 1',
    marca: { src: marcaNv1, w: 548, h: 177 },
    // Confirmado pelo letreiro "NV-I" pintado no casco.
    ficha: {
      principais: [
        ['Comprimento', '9,90 m'],
        ['Porte informado', '32 pés'],
        ['Capacidade interior', '15 + 1'],
        ['Capacidade costeira', '9 + 1'],
      ],
      outros: [
        ['Fabricante', 'Carbrasmar'],
        ['Motorização', '2 motores Mercedes 352'],
      ],
    },
    fotos: [
      { src: nv1Capa, thumb: nv1CapaThumb, w: 960, h: 723, alt: 'NV 1 fundeada, com casco laranja e flybridge branco' },
      { src: nv1Casco, thumb: nv1CascoThumb, w: 1280, h: 720, alt: 'Casco da NV 1 em terra, com a marca NV Serviços Marítimos' },
      { src: nv1Popa, thumb: nv1PopaThumb, w: 1280, h: 720, alt: 'NV 1 em terra, com o nome NV-I pintado no casco' },
      { src: nv1Cabine, thumb: nv1CabineThumb, w: 960, h: 1280, alt: 'Interior da NV 1, com assentos e passagem central' },
      { src: nv1Camarote, thumb: nv1CamaroteThumb, w: 960, h: 1280, alt: 'Cabine de proa da NV 1, com coletes salva-vidas guardados' },
    ],
  },
  {
    id: 'nv2',
    nome: 'NV 2',
    marca: { src: marcaNv2, w: 595, h: 172 },
    // A confirmar com o cliente: o casco destas fotos não traz marca da NV.
    ficha: {
      principais: [
        ['Comprimento', '8,90 m'],
        ['Porte informado', '30 pés'],
        ['Capacidade interior', '11 + 1'],
        ['Capacidade costeira', '11 + 1'],
      ],
      outros: [
        ['Fabricante', 'Cobra'],
        ['Motorização', 'OM 250 MerCruiser Diesel'],
      ],
    },
    fotos: [
      { src: nv2Capa, thumb: nv2CapaThumb, w: 1600, h: 1200, alt: 'NV 2 em terra, vista lateral do casco preto e cinza' },
      { src: nv2TresQuartos, thumb: nv2TresQuartosThumb, w: 1600, h: 1200, alt: 'NV 2 em terra, vista de três quartos pela proa' },
      { src: nv2Lateral, thumb: nv2LateralThumb, w: 1600, h: 1200, alt: 'NV 2 em terra, vista lateral' },
      { src: nv2Popa, thumb: nv2PopaThumb, w: 1200, h: 1600, alt: 'Popa da NV 2, com plataforma e rabeta' },
      { src: nv2Proa, thumb: nv2ProaThumb, w: 1200, h: 1600, alt: 'Proa da NV 2 vista de frente' },
    ],
  },
];
