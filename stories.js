// ストーリー定義と実データとの照合。DOM と three.js に依存しない。
export { findEdgesBetween, validateStories } from './engine/stories_lib.js';

export const STORIES = [
  {
    id: 'S1',
    title: '祖語への旅',
    title_en: 'Journey to the proto-language',
    nodeIds: ['WILLIAM_JONES', 'INDO_IRANIAN', 'PROTO_INDO_EUROPEAN', 'GERMANIC_BRANCH'],
    edgeTypes: ['影響', '系譜', '系譜'],
    text: [
      '1786年、ジョーンズはサンスクリットとヨーロッパの古典語に共通の源がある可能性を口にした。',
      'その源はインド・ヨーロッパ祖語として再建され、語族全体の出発点になった。',
      '祖語は各地で分かれていき、ゲルマン語派もその一枝として姿を現した。',
    ],
    text_en: [
      'In 1786, Jones suggested that Sanskrit and the classical languages of Europe might share a common source.',
      'That source was reconstructed as Proto-Indo-European, the starting point of the whole family.',
      'The proto-language split region by region, and the Germanic branch emerged as one of its limbs.',
    ],
    focus: [[0], [1], [2]],
  },
  {
    id: 'S2',
    title: '文字の旅',
    title_en: 'The journey of writing',
    nodeIds: ['PROTO_SINAITIC', 'PHOENICIAN_ALPHABET', 'GREEK_ALPHABET', 'LATIN_ALPHABET'],
    edgeTypes: ['系譜', '系譜', '系譜'],
    text: [
      '原シナイ文字はフェニキア文字へ受け継がれ、子音だけを書く文字体系になった。',
      'ギリシアはフェニキア文字を取り入れ、母音の字を足してアルファベットを完成させた。',
      'ギリシア文字はイタリア半島へ渡り、ラテン文字の祖になった。',
    ],
    text_en: [
      'Proto-Sinaitic was inherited by the Phoenician script, a system writing consonants only.',
      'Greece adopted the Phoenician letters and added vowel signs, completing the alphabet.',
      'The Greek alphabet crossed to Italy and became the ancestor of the Latin script.',
    ],
    focus: [[0], [1], [2]],
  },
  {
    id: 'S3',
    title: '漢字の受容',
    title_en: 'The reception of kanji',
    nodeIds: ['KANJI', 'KANJI_IN_JAPAN', 'MAN_YOGANA'],
    edgeTypes: ['系譜', '派生'],
    text: [
      '中国で成立した漢字は海を渡り、日本列島の文字運用の出発点になった。',
      '漢字の音を借りて日本語の音節を書く方法が、万葉仮名として編み出された。',
    ],
    text_en: [
      'Kanji, developed in China, crossed the sea and became the starting point of writing in the Japanese archipelago.',
      'Borrowing the sounds of kanji to write Japanese syllables produced man\u2019y\u014dgana.',
    ],
    focus: [[0], [1]],
  },
];
