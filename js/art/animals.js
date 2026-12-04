/* Animals (viewBox 0 0 120 100, facing right). Leg counts in each drawing match
   lexicon "legs" (4 for mammals, frogs and turtles, 2 for birds, 0 for fish).
   bow = where a ribbon sits; neck = where a collar sits [x, y, rx, ry, rotation]. */
(function (root) {
  'use strict';
  const ARA = root.ARA = root.ARA || {};
  const A = ARA.art;
  const S = (f) => A.st(f);
  const leg = (x, y1, y2, col, w) => `<rect x="${x}" y="${y1}" width="${w || 8}" height="${y2 - y1}" rx="${(w || 8) / 2}" ${S(col)}/>`;
  // big glossy cartoon eye: a dark oval with two highlights
  const eye = (x, y, r) => { const R = (r || 2.8) * 1.3; return `<ellipse cx="${x}" cy="${y}" rx="${R * 0.92}" ry="${R * 1.1}" fill="${A.OL}"/><circle cx="${x + R * 0.3}" cy="${y - R * 0.38}" r="${R * 0.4}" fill="#fff"/><circle cx="${x - R * 0.34}" cy="${y + R * 0.42}" r="${R * 0.18}" fill="#fff" opacity=".85"/>`; };
  const whisk = (x, y) => `<path d="M${x},${y} l14,-3 M${x},${y + 3} l14,1 M${x - 2},${y} l-10,-3 M${x - 2},${y + 3} l-10,1" stroke="${A.OL}" stroke-width="1.2"/>`;

  const D = A.animalDefs = {};
  D.chat = (c) => {
    const b = A.hex(c || 'gris'), far = A.shade(b, -0.25);
    return { bow: [96, 26], neck: [79, 55, 7, 10, -20], svg:
      `<path d="M30,58 Q12,50 16,26" fill="none" stroke="${A.OL}" stroke-width="9" stroke-linecap="round"/><path d="M30,58 Q12,50 16,26" fill="none" stroke="${b}" stroke-width="5.5" stroke-linecap="round"/>` +
      leg(38, 66, 90, far) + leg(72, 66, 90, far) +
      `<ellipse cx="55" cy="62" rx="28" ry="15" ${S(b)}/>` + leg(30, 66, 90, b) + leg(64, 66, 90, b) +
      `<path d="M76,34 L79,16 L89,29 Z" ${S(b)}/><path d="M92,29 L101,15 L102,34 Z" ${S(b)}/>` +
      `<circle cx="88" cy="44" r="16" ${S(b)}/>` + eye(84, 41) + eye(95, 41) +
      `<path d="M89,47 l3,0 l-1.5,2.5 Z" fill="#ff7f9f" stroke="${A.OL}" stroke-width="1"/>` + whisk(93, 50) +
      `<path d="M86,52 Q90.5,56 95,52" fill="none" stroke="${A.OL}" stroke-width="1.5"/>` };
  };
  D.chien = (c) => {
    const b = A.hex(c || 'marron'), far = A.shade(b, -0.22), ear = A.shade(b, -0.3);
    return { bow: [84, 26], neck: [77, 54, 7, 10, -15], svg:
      `<path d="M28,56 Q18,40 24,32" fill="none" stroke="${A.OL}" stroke-width="9" stroke-linecap="round"/><path d="M28,56 Q18,40 24,32" fill="none" stroke="${b}" stroke-width="5.5" stroke-linecap="round"/>` +
      leg(38, 64, 90, far, 9) + leg(72, 64, 90, far, 9) +
      `<ellipse cx="54" cy="60" rx="29" ry="15" ${S(b)}/>` + leg(29, 64, 90, b, 9) + leg(63, 64, 90, b, 9) +
      `<circle cx="86" cy="40" r="15" ${S(b)}/><ellipse cx="101" cy="47" rx="11" ry="7.5" ${S(A.shade(b, 0.25))}/>` +
      `<circle cx="110" cy="45" r="3.6" fill="${A.OL}"/>` + eye(89, 36) +
      `<path d="M78,30 Q66,34 72,56 Q80,50 82,34 Z" ${S(ear)}/>` +
      `<path d="M98,53 Q103,57 108,52" fill="none" stroke="${A.OL}" stroke-width="1.5"/><path d="M102,55 q2,6 5,0" fill="#ff7f9f" stroke="${A.OL}" stroke-width="1"/>` };
  };
  D.lapin = (c) => {
    const b = A.hex(c || 'blanc'), far = A.shade(b, -0.18), inner = '#ffb3c7';
    return { bow: [80, 28], neck: [74, 56, 7, 9, -10], svg:
      `<ellipse cx="74" cy="20" rx="5.5" ry="17" transform="rotate(-18 74 20)" ${S(far)}/>` +
      `<ellipse cx="46" cy="86" rx="12" ry="6" ${S(far)}/><ellipse cx="78" cy="86" rx="5" ry="6" ${S(far)}/>` +
      `<ellipse cx="54" cy="64" rx="26" ry="20" ${S(b)}/><circle cx="29" cy="60" r="7" ${S('#ffffff')}/>` +
      `<ellipse cx="40" cy="84" rx="14" ry="7" ${S(b)}/><ellipse cx="70" cy="86" rx="5" ry="6" ${S(b)}/>` +
      `<circle cx="82" cy="47" r="14.5" ${S(b)}/>` +
      `<ellipse cx="86" cy="20" rx="5.5" ry="18" transform="rotate(8 86 20)" ${S(b)}/><ellipse cx="86" cy="21" rx="2.4" ry="12" transform="rotate(8 86 21)" fill="${inner}"/>` +
      eye(87, 44) + `<path d="M94,49 l3,0 l-1.5,2.5 Z" fill="#ff7f9f" stroke="${A.OL}" stroke-width="1"/>` + whisk(97, 52) };
  };
  D.poisson = (c) => {
    const b = A.hex(c || 'bleu');
    return { bow: [60, 28], neck: [78, 50, 4, 14, 0], svg:
      `<path d="M30,50 L8,32 L12,50 L8,68 Z" ${S(A.shade(b, -0.15))}/>` +
      `<path d="M50,32 Q62,16 76,32 Z" ${S(A.shade(b, -0.15))}/>` +
      `<ellipse cx="58" cy="50" rx="32" ry="20" ${S(b)}/>` +
      `<path d="M58,56 Q66,66 72,58" ${S(A.shade(b, 0.3))}/>` + `<circle cx="78" cy="44" r="5" fill="#fff" stroke="${A.OL}" stroke-width="1.5"/>` + eye(79, 44, 2.6) +
      `<path d="M84,54 Q88,56 90,52" fill="none" stroke="${A.OL}" stroke-width="1.6"/>` +
      `<path d="M44,40 Q48,50 44,60 M52,38 Q56,50 52,62" fill="none" stroke="${A.shade(b, -0.25)}" stroke-width="1.6"/>` };
  };
  D.souris = (c) => {
    const b = A.hex(c || 'gris'), far = A.shade(b, -0.2);
    return { bow: [74, 44], neck: [76, 66, 5, 8, -20], svg:
      `<path d="M38,72 Q14,76 12,60 Q10,48 22,46" fill="none" stroke="${A.OL}" stroke-width="3.2" stroke-linecap="round"/><path d="M38,72 Q14,76 12,60 Q10,48 22,46" fill="none" stroke="#ffb3c7" stroke-width="1.6" stroke-linecap="round"/>` +
      leg(46, 74, 88, far, 5) + leg(70, 74, 88, far, 5) +
      `<ellipse cx="58" cy="70" rx="24" ry="14" ${S(b)}/>` + leg(41, 74, 88, b, 5) + leg(64, 74, 88, b, 5) +
      `<circle cx="72" cy="50" r="9" ${S(b)}/><circle cx="72" cy="50" r="5" fill="#ffb3c7"/>` +
      `<path d="M74,58 Q86,56 98,66 Q86,74 76,72 Z" ${S(b)}/>` +
      `<circle cx="99" cy="66" r="2.6" fill="#ff7f9f" stroke="${A.OL}" stroke-width="1"/>` + eye(85, 62, 2.2) + whisk(94, 68) };
  };
  D.oiseau = (c) => {
    const b = A.hex(c || 'bleu');
    return { bow: [76, 22], neck: [72, 46, 6, 8, -10], svg:
      `<path d="M38,58 L14,70 L18,58 L12,48 Z" ${S(A.shade(b, -0.2))}/>` +
      `<path d="M54,72 L52,90 M50,90 L56,90 M64,72 L64,90 M61,90 L68,90" stroke="#e08a00" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="56" cy="56" rx="25" ry="19" ${S(b)}/>` +
      `<ellipse cx="80" cy="56" rx="8" ry="6" fill="${A.shade(b, 0.45)}"/>` +
      `<path d="M42,50 Q56,44 66,58 Q52,68 40,60 Z" ${S(A.shade(b, -0.18))}/>` +
      `<circle cx="78" cy="36" r="13" ${S(b)}/>` + eye(82, 33) +
      `<path d="M90,34 L102,38 L90,42 Z" ${S('#ffa000')}/>` };
  };
  D.vache = () => {
    const b = '#fbfbf7', s = '#262626';
    return { bow: [98, 18], neck: [84, 44, 6, 11, -10], svg:
      `<path d="M24,46 Q14,56 18,74" fill="none" stroke="${A.OL}" stroke-width="4"/><circle cx="18" cy="76" r="4" fill="${s}"/>` +
      leg(36, 60, 92, '#d9d9d4', 9) + leg(70, 60, 92, '#d9d9d4', 9) +
      `<ellipse cx="54" cy="52" rx="33" ry="19" ${S(b)}/>` +
      `<path d="M38,38 Q48,34 50,46 Q44,54 36,48 Z" fill="${s}"/><path d="M62,56 Q72,50 78,60 Q70,68 62,62 Z" fill="${s}"/><path d="M28,56 Q34,54 34,62 Q28,64 26,60 Z" fill="${s}"/>` +
      leg(27, 60, 92, b, 9) + leg(61, 60, 92, b, 9) +
      `<path d="M27,88 h9 v4 h-9 Z M61,88 h9 v4 h-9 Z" fill="${A.OL}"/>` +
      `<path d="M86,22 Q82,12 88,10 M100,22 Q104,12 98,10" fill="none" stroke="${A.OL}" stroke-width="4" stroke-linecap="round"/>` +
      `<ellipse cx="94" cy="36" rx="13" ry="15" ${S(b)}/><ellipse cx="95" cy="48" rx="12" ry="8" ${S('#ffb3c7')}/>` +
      `<circle cx="91" cy="48" r="1.8" fill="${A.OL}"/><circle cx="99" cy="48" r="1.8" fill="${A.OL}"/>` + eye(90, 32) + eye(100, 32) +
      `<ellipse cx="80" cy="28" rx="6" ry="3.5" ${S(b)}/><ellipse cx="108" cy="28" rx="6" ry="3.5" ${S(b)}/>` };
  };
  D.cochon = () => {
    const b = '#ffb3c7', d = A.shade('#ffb3c7', -0.15);
    return { bow: [86, 26], neck: [80, 52, 6, 10, -10], svg:
      `<path d="M26,56 q-8,-4 -4,-10 q6,-2 2,6" fill="none" stroke="${A.OL}" stroke-width="2.5"/>` +
      leg(38, 64, 90, d, 9) + leg(70, 64, 90, d, 9) +
      `<ellipse cx="54" cy="60" rx="30" ry="20" ${S(b)}/>` + leg(30, 66, 90, b, 9) + leg(62, 66, 90, b, 9) +
      `<circle cx="86" cy="46" r="15" ${S(b)}/><path d="M78,34 L80,22 L88,32 Z" ${S(d)}/>` +
      `<ellipse cx="100" cy="50" rx="7" ry="6" ${S('#ff8fb0')}/><circle cx="98" cy="50" r="1.4" fill="${A.OL}"/><circle cx="102" cy="50" r="1.4" fill="${A.OL}"/>` + eye(88, 42) };
  };
  D.mouton = (c) => {
    const b = A.hex(c === 'noir' ? 'noir' : 'blanc'), f = c === 'noir' ? '#1b1b1b' : '#4a4a4a';
    const puff = [[34, 50], [46, 42], [60, 42], [72, 48], [74, 62], [60, 68], [44, 68], [32, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" ${S(b)}/>`).join('');
    return { bow: [86, 26], neck: [80, 50, 6, 9, -10], svg:
      leg(38, 62, 92, f, 6) + leg(68, 62, 92, f, 6) + leg(30, 64, 92, f, 6) + leg(60, 64, 92, f, 6) +
      puff + `<ellipse cx="53" cy="55" rx="22" ry="12" fill="${b}"/>` +
      `<ellipse cx="88" cy="44" rx="11" ry="14" ${S(f)}/><ellipse cx="78" cy="36" rx="7" ry="3.5" ${S(f)}/>` +
      `<circle cx="86" cy="32" r="7" ${S(b)}/>` + `<circle cx="91" cy="42" r="2.6" fill="#fff"/><circle cx="91.5" cy="42" r="1.3" fill="${A.OL}"/>` };
  };
  D.poule = (c) => {
    const b = A.hex(c || 'blanc');
    return { bow: [72, 20], neck: [70, 46, 6, 8, -10], svg:
      `<path d="M36,48 Q24,30 32,22 Q36,34 42,40 Q40,26 48,22 Q48,36 50,42 Z" ${S(A.shade(b, -0.12))}/>` +
      `<path d="M54,76 L52,92 M48,92 L56,92 M64,76 L64,92 M60,92 L68,92" stroke="#e08a00" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="56" cy="60" rx="24" ry="19" ${S(b)}/>` +
      `<path d="M44,56 Q58,50 66,62 Q54,72 42,64 Z" ${S(A.shade(b, -0.15))}/>` +
      `<circle cx="74" cy="36" r="11" ${S(b)}/>` +
      `<path d="M68,26 Q70,18 74,24 Q76,16 80,24 Q84,20 82,28 Z" ${S('#e53935')}/>` +
      `<path d="M84,36 L94,39 L84,42 Z" ${S('#ffa000')}/><path d="M82,44 q3,7 -1,8 q-3,-4 1,-8" ${S('#e53935')}/>` + eye(78, 33, 2.4) };
  };
  D.canard = (c) => {
    const b = A.hex(c || 'blanc');
    return { bow: [82, 26], neck: [76, 50, 6, 8, -10], svg:
      `<path d="M50,74 L50,90 L44,92 L56,92 M64,74 L64,90 L58,92 L70,92" stroke="#ff8a00" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
      `<path d="M30,58 L16,50 L22,62 Z" ${S(b)}/>` +
      `<ellipse cx="54" cy="62" rx="28" ry="15" ${S(b)}/>` +
      `<path d="M40,58 Q54,50 68,60 Q54,70 40,64 Z" ${S(A.shade(b, -0.12))}/>` +
      `<path d="M74,56 Q72,44 76,40 L86,44 Q86,54 80,60 Z" ${S(b)}/>` +
      `<circle cx="82" cy="38" r="12" ${S(b)}/>` +
      `<path d="M91,40 Q104,38 106,42 Q104,46 92,46 Z" ${S('#ff8a00')}/>` + eye(85, 34, 2.4) };
  };
  D.cheval = (c) => {
    const b = A.hex(c || 'marron'), far = A.shade(b, -0.22), mane = c === 'noir' ? '#555' : A.shade(b, -0.45);
    return { bow: [92, 10], neck: [84, 36, 6, 12, -35], svg:
      `<path d="M26,44 Q10,54 14,78 Q20,66 26,56" ${S(mane)}/>` +
      leg(36, 58, 92, far, 7) + leg(68, 58, 92, far, 7) +
      `<ellipse cx="52" cy="50" rx="30" ry="15" ${S(b)}/>` + leg(28, 58, 92, b, 7) + leg(60, 58, 92, b, 7) +
      `<path d="M27,88 h8 v5 h-8 Z M60,88 h8 v5 h-8 Z" fill="${A.OL}"/>` +
      `<path d="M70,44 L80,16 L94,14 L86,46 Z" ${S(b)}/>` +
      `<path d="M78,14 Q92,6 100,14 L112,30 Q112,38 104,38 L92,32 Q84,26 80,22 Z" ${S(b)}/>` +
      `<path d="M78,16 Q72,30 72,44 L78,40 L82,22 Z" fill="${mane}" stroke="${A.OL}" stroke-width="1.5"/>` +
      `<path d="M84,8 L86,0 L90,8 Z" ${S(b)}/>` + eye(92, 18, 2.4) + `<circle cx="107" cy="33" r="1.6" fill="${A.OL}"/>` };
  };
  D.renard = () => {
    const b = '#f2711c', w = '#fffaf0', blk = '#2b2b2b';
    return { bow: [92, 24], neck: [80, 52, 6, 10, -15], svg:
      `<path d="M30,60 Q4,56 8,34 Q22,42 34,52 Z" ${S(b)}/><path d="M8,34 Q4,42 12,46 Q14,38 8,34 Z" fill="${w}" stroke="${A.OL}" stroke-width="1.5"/>` +
      leg(40, 64, 90, '#a54a10', 7) + leg(72, 64, 90, '#a54a10', 7) +
      `<ellipse cx="56" cy="60" rx="28" ry="14" ${S(b)}/>` + leg(32, 64, 90, b, 7) + leg(64, 64, 90, b, 7) +
      `<path d="M32,84 h7 v6 h-7 Z M64,84 h7 v6 h-7 Z" fill="${blk}"/>` +
      `<path d="M78,32 L80,14 L90,28 Z" ${S(b)}/><path d="M92,28 L100,12 L102,32 Z" ${S(b)}/>` +
      `<path d="M74,40 Q86,24 100,34 L114,46 Q104,54 88,54 Q76,52 74,40 Z" ${S(b)}/>` +
      `<path d="M88,54 Q104,54 114,46 Q104,48 96,44 Z" fill="${w}"/><circle cx="114" cy="46" r="2.6" fill="${blk}"/>` + eye(92, 38, 2.4) };
  };
  D.ecureuil = () => {
    const b = '#b5651d', l = '#f4d6a6';
    return { bow: [74, 20], neck: [70, 48, 6, 8, 0], svg:
      `<path d="M50,82 Q16,90 14,56 Q14,26 36,18 Q50,16 48,32 Q30,34 34,56 Q38,72 56,72 Z" ${S(A.shade(b, 0.12))}/>` +
      `<ellipse cx="62" cy="80" rx="10" ry="5" ${S(A.shade(b, -0.2))}/>` +
      `<ellipse cx="64" cy="64" rx="15" ry="20" ${S(b)}/><ellipse cx="68" cy="66" rx="8" ry="13" fill="${l}"/>` +
      `<ellipse cx="72" cy="82" rx="10" ry="5" ${S(b)}/>` +
      `<circle cx="80" cy="62" r="5" ${S('#8d5524')}/>` +
      `<path d="M72,60 Q78,64 76,58 M80,58 Q84,64 84,58" stroke="${A.OL}" stroke-width="2" fill="${b}"/>` +
      `<circle cx="72" cy="36" r="13" ${S(b)}/><path d="M66,26 L66,14 L74,24 Z" ${S(b)}/>` +
      `<ellipse cx="84" cy="40" rx="6" ry="4" fill="${l}"/><circle cx="89" cy="39" r="1.8" fill="${A.OL}"/>` + eye(76, 33, 2.4) };
  };
  D.herisson = () => {
    const sp = '#6d4c33', f = '#f0d5b0';
    let spikes = 'M22,74 ';
    for (let i = 0; i <= 12; i++) { const a = Math.PI - i * Math.PI / 12; const r1 = 40, r2 = 30; spikes += `L${(56 + Math.cos(a - 0.12) * r2).toFixed(1)},${(74 - Math.sin(a - 0.12) * r2 * 0.95).toFixed(1)} L${(56 + Math.cos(a) * r1).toFixed(1)},${(74 - Math.sin(a) * r1 * 0.95).toFixed(1)} `; }
    spikes += 'L90,74 Z';
    return { bow: [70, 36], neck: [84, 64, 5, 8, 0], svg:
      leg(36, 74, 88, A.shade(f, -0.25), 6) + leg(66, 74, 88, A.shade(f, -0.25), 6) +
      `<path d="${spikes}" ${S(sp)}/>` + leg(30, 74, 88, f, 6) + leg(60, 74, 88, f, 6) +
      `<path d="M76,58 Q92,56 108,72 Q96,82 80,80 Q72,72 76,58 Z" ${S(f)}/>` +
      `<circle cx="108" cy="72" r="3" fill="${A.OL}"/>` + eye(90, 66, 2.4) };
  };
  D.hibou = () => {
    const b = '#8d6e63', l = '#d7ccc8';
    return { bow: [60, 14], neck: [60, 46, 12, 5, 0], svg:
      `<path d="M50,84 L48,92 M54,84 L54,92 M66,84 L66,92 M70,84 L72,92" stroke="#ff8a00" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="60" cy="56" rx="26" ry="32" ${S(b)}/><ellipse cx="60" cy="64" rx="16" ry="20" fill="${l}"/>` +
      `<path d="M60,58 q-4,4 0,8 M54,66 q-4,4 0,8 M66,66 q-4,4 0,8 M60,74 q-4,4 0,8" stroke="${A.shade(b, -0.2)}" stroke-width="1.6" fill="none"/>` +
      `<path d="M34,48 Q26,66 38,82 Q40,64 36,50 Z" ${S(A.shade(b, -0.2))}/><path d="M86,48 Q94,66 82,82 Q80,64 84,50 Z" ${S(A.shade(b, -0.2))}/>` +
      `<path d="M38,30 L36,16 L48,26 Z M82,30 L84,16 L72,26 Z" ${S(b)}/>` +
      `<circle cx="49" cy="38" r="10" ${S('#fff')}/><circle cx="71" cy="38" r="10" ${S('#fff')}/>` +
      `<circle cx="50" cy="38" r="5" fill="${A.OL}"/><circle cx="70" cy="38" r="5" fill="${A.OL}"/><circle cx="51.5" cy="36.5" r="1.6" fill="#fff"/><circle cx="71.5" cy="36.5" r="1.6" fill="#fff"/>` +
      `<path d="M57,44 L63,44 L60,52 Z" ${S('#ffa000')}/>` };
  };
  D.ours = () => {
    const b = '#7a4a24', far = A.shade('#7a4a24', -0.25);
    return { bow: [84, 20], neck: [80, 46, 7, 11, -10], svg:
      leg(36, 64, 90, far, 12) + leg(70, 64, 90, far, 12) +
      `<ellipse cx="54" cy="56" rx="34" ry="22" ${S(b)}/>` + leg(26, 64, 90, b, 12) + leg(60, 64, 90, b, 12) +
      `<circle cx="78" cy="24" r="7" ${S(b)}/><circle cx="98" cy="24" r="7" ${S(b)}/>` +
      `<circle cx="88" cy="38" r="17" ${S(b)}/><ellipse cx="98" cy="46" rx="10" ry="7" fill="#c49a6c" stroke="${A.OL}" stroke-width="2"/>` +
      `<circle cx="104" cy="43" r="3" fill="${A.OL}"/>` + eye(86, 34) + eye(96, 34) };
  };
  D.tortue = () => {
    const sh = '#3a8f3e', sk = '#9ccc65';
    return { bow: [96, 46], neck: [92, 60, 4, 6, 0], svg:
      leg(36, 66, 86, A.shade(sk, -0.2), 10) + leg(68, 66, 86, A.shade(sk, -0.2), 10) +
      `<path d="M22,70 L14,74 L22,76 Z" ${S(sk)}/>` +
      `<path d="M88,62 Q100,50 108,56 Q112,64 104,68 Q96,70 88,68 Z" ${S(sk)}/>` + eye(103, 58, 2.2) +
      `<path d="M20,70 Q24,30 56,28 Q88,30 92,70 Z" ${S(sh)}/>` +
      `<path d="M40,44 L56,38 L72,44 L70,60 L56,66 L42,60 Z" fill="none" stroke="${A.shade(sh, -0.35)}" stroke-width="2.4"/>` +
      `<path d="M56,28 L56,38 M40,44 L28,40 M72,44 L84,40 M42,60 L30,68 M70,60 L82,68 M56,66 L56,70" stroke="${A.shade(sh, -0.35)}" stroke-width="2.4"/>` +
      `<path d="M18,70 L94,70" stroke="${A.OL}" stroke-width="3"/>` +
      leg(28, 70, 88, sk, 10) + leg(76, 70, 88, sk, 10) };
  };
  D.grenouille = () => {
    const g = '#43a047', l = '#a5d6a7';
    return { bow: [84, 30], neck: [70, 60, 10, 5, 0], svg:
      `<path d="M28,78 Q14,70 22,58 Q30,64 40,74 L30,88 L18,90 Z" ${S(A.shade(g, -0.15))}/>` +
      `<path d="M92,78 Q106,70 98,58 Q90,64 80,74 L90,88 L102,90 Z" ${S(A.shade(g, -0.15))}/>` +
      `<ellipse cx="60" cy="64" rx="30" ry="22" ${S(g)}/><ellipse cx="60" cy="72" rx="18" ry="11" fill="${l}"/>` +
      leg(42, 74, 92, g, 7) + leg(71, 74, 92, g, 7) +
      `<circle cx="46" cy="42" r="10" ${S(g)}/><circle cx="74" cy="42" r="10" ${S(g)}/>` +
      `<circle cx="46" cy="41" r="6" fill="#fff"/><circle cx="74" cy="41" r="6" fill="#fff"/>` + eye(47, 41, 3) + eye(75, 41, 3) +
      `<path d="M44,62 Q60,72 76,62" fill="none" stroke="${A.OL}" stroke-width="2.2" stroke-linecap="round"/>` };
  };
  D.perroquet = (c) => {
    const b = A.hex(c || 'vert'), alt = c === 'rouge' ? '#1f5fd6' : '#ffd21a';
    return { bow: [68, 16], neck: [64, 40, 6, 6, 0], svg:
      `<path d="M50,72 L40,98 L50,96 L56,74 Z" ${S(alt)}/><path d="M56,72 L54,98 L62,94 L62,74 Z" ${S(A.shade(b, -0.2))}/>` +
      `<path d="M54,78 L52,86 M62,78 L62,86" stroke="#7d7d7d" stroke-width="3" stroke-linecap="round"/>` +
      `<ellipse cx="58" cy="56" rx="18" ry="24" ${S(b)}/>` +
      `<path d="M46,48 Q40,66 48,80 Q58,66 56,50 Z" ${S(alt)}/>` +
      `<circle cx="66" cy="30" r="14" ${S(b)}/><circle cx="70" cy="28" r="6" fill="#fff" stroke="${A.OL}" stroke-width="1.2"/>` + eye(71, 28, 2.2) +
      `<path d="M78,26 Q90,26 88,40 Q84,34 78,36 Z" ${S('#f5e6c8')}/>` };
  };

  function bow(x, y, col) {
    const c = A.hex(col);
    return `<g transform="translate(${x} ${y})"><path d="M0,0 L-11,-7 L-11,7 Z" ${S(c)}/><path d="M0,0 L11,-7 L11,7 Z" ${S(c)}/>` +
      `<path d="M-1,1 L-6,12 M1,1 L6,12" stroke="${A.OL}" stroke-width="4.5" stroke-linecap="round"/><path d="M-1,1 L-6,12 M1,1 L6,12" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>` +
      `<circle r="3.4" ${S(A.shade(c, -0.2))}/></g>`;
  }
  function collar(n, col) {
    const c = A.hex(col);
    const [x, y, rx, ry, rot] = n;
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${A.OL}" stroke-width="7"/>` +
      `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${c}" stroke-width="4"/>` +
      `<circle cx="${x + 1}" cy="${y + ry + 3}" r="3.4" fill="#ffc400" stroke="${A.OL}" stroke-width="1.5"/>`;
  }

  A.animalInner = function (spec) {
    spec = A.parse(spec);
    const d = D[spec.t]; if (!d) return '';
    const r = d(spec.c);
    let s = r.svg;
    (spec.acc || []).forEach(a => {
      if (a.t === 'collier') s += collar(r.neck, a.c || 'rouge');
    });
    (spec.acc || []).forEach(a => {
      if (a.t === 'ruban') s += bow(r.bow[0], r.bow[1], a.c || 'rouge');
    });
    const k = spec.size === 'petit' ? 0.72 : spec.size === 'grand' ? 1.0 : 0.88;
    return `<g transform="translate(${60 - 60 * k} ${96 - 96 * k}) scale(${k})">${s}</g>`;
  };
  A.animal = function (spec, opts) {
    spec = A.parse(spec);
    opts = opts || {};
    const nn = ARA.lex.nouns[spec.t];
    const mv = opts.animate && nn && nn.move ? ' mv-' + nn.move : '';
    return A.svg('0 0 120 100', A.animalInner(spec), 'pic animal' + mv + ' ' + (opts.cls || ''), opts.label);
  };
})(typeof window !== 'undefined' ? window : globalThis);
