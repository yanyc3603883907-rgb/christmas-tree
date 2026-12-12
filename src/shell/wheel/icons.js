// 在 28 × 28 的模具里刻线。反光沿和槽底共用路径，避免另建位图或滤镜层。
const strokes = {
  spacex: '<path d="M11.4 21V9.2Q11.4 5 14 1.8Q16.6 5 16.6 9.2V21L19.5 24.8L16.6 24H11.4L8.5 24.8Z M11.6 12H16.4 M11.6 7.5L9.7 10 M16.4 7.5L18.3 10"/>',
  doubao: '<path d="M8 18.8L4.4 17.6L5.1 11C5.3 5.8 9 2.8 14 2.8S22.7 6.1 22.9 11L23.6 17.6L20 18.8 M8 11Q12.5 10.1 14.2 6.8Q16 10 20 11V13.4C20 17 17.4 19 14 19S8 17 8 13.4Z M11.5 13V13.7 M16.5 13V13.7 M9 17.4Q5.4 20.6 9 22Q14 24 19 22Q22.6 20.6 19 17.4 M16 23L17.6 25.8L21 25L19 22"/>',
  claude: [0,29,61,88,119,151,181,209,237,267,296,329].map((a,i)=>
    `<path transform="rotate(${a} 14 14)" d="M14 14L13.5 ${[3,4.5,2.7,4][i%4]}"/>`).join(''),
  gemini: '<path d="M14 2.6C15.3 9.4 18.6 12.7 25.4 14C18.6 15.3 15.3 18.6 14 25.4C12.7 18.6 9.4 15.3 2.6 14C9.4 12.7 12.7 9.4 14 2.6Z"/>',
  gpt: Array.from({length:6},(_,i)=>
    `<path transform="rotate(${i*60} 14 14)" d="M10.4 16.08V8.35C10.4 1.8 19 1.4 20.6 7.1L14 10.25"/>`).join(''),
  deepseek: '<path d="M2.8 13.7Q7.6 9.2 12 12.7C16.3 16.1 20.6 16.6 21.7 10.2Q17 10 17.1 5.8Q20.4 5.8 22 8Q23.1 5.1 26 5Q26.4 9 23 10.4C22 21.7 12.9 25.5 5.2 19.2Q2.9 17.2 2.8 13.7Z M7.7 15.4H8 M14 17.8Q14 20.4 11.2 21.8"/>'
};

export function stamp(id) {
  const layer = '<g>'+strokes[id]+'</g>';
  return `<svg viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#fff5e6" opacity=".82" transform="translate(.36 .88)">${layer}</g>
    <g stroke="#4c4036" transform="translate(-.12 -.2)">${layer}</g>
    <g stroke="#817267" stroke-width=".9">${layer}</g>
  </svg>`;
}