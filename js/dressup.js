// dress-up room
const P={
 shape:'M86 172 Q120 160 154 172 Q160 204 148 236 Q178 290 196 360 Q172 374 146 366 Q120 378 94 366 Q68 374 44 360 Q62 290 92 236 Q80 204 86 172Z',
 shade:'M128 164 Q148 168 154 172 Q160 204 148 236 Q178 290 196 360 Q180 370 160 368 Q156 290 136 236 Q140 200 128 164Z',
 detail:(c,t='#ffffff')=>{const d=shade(c,-.3),l=shade(c,.45);return `<path d="M100 250 Q92 300 74 360 M120 252 L120 372 M140 250 Q148 300 166 360" stroke="${d}" stroke-width="2.4" fill="none" opacity=".35" stroke-linecap="round"/><path d="M110 252 Q104 300 92 362 M130 252 Q136 300 148 362" stroke="${l}" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/><path d="M62 318 ${Array.from({length:11},(_,i)=>{const x=62+(i+1)*10.5;return `Q${x-5.2} ${330} ${x} ${318+Math.abs(i-5)*.4}`}).join(' ')}" fill="${l}" opacity=".35" stroke="${d}" stroke-width="1.2"/><path d="M46 360 Q68 372 94 364 Q120 376 146 364 Q172 372 194 360" stroke="${t}" stroke-width="4" fill="none" opacity=".9"/><path d="M50 366 ${Array.from({length:14},(_,i)=>`q5 6 10 0`).join(' ')}" stroke="${t}" stroke-width="1.6" fill="none" opacity=".8"/><path d="M98 176 Q109 186 120 180 Q131 186 142 176" stroke="${t}" stroke-width="2.2" fill="none" opacity=".9"/><path d="M98 179 ${Array.from({length:6},()=>'q2 3 4 0').join(' ')} M120 183 ${Array.from({length:5},()=>'q2 3 4.4 0').join(' ')}" stroke="${t}" stroke-width="1.2" fill="none" opacity=".75"/><path d="M114 192 L126 200 L114 208 L126 216 L114 224 M126 192 L114 200 L126 208 L114 216 L126 224" stroke="${t}" stroke-width="1.5" fill="none" opacity=".85"/><ellipse cx="90" cy="184" rx="13" ry="14" fill="${l}"/><ellipse cx="150" cy="184" rx="13" ry="14" fill="${l}"/><path d="M79 180 Q90 172 101 182 M139 182 Q150 172 161 180" stroke="${d}" stroke-width="1.6" fill="none" opacity=".6"/><path d="M78 192 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0 M138 192 q3 4 6 0 q3 4 6 0 q3 4 6 0 q3 4 6 0" stroke="${t}" stroke-width="1.4" fill="none" opacity=".85"/>`},
 belt:c=>`<path d="M90 232 Q120 244 150 232 L152 248 Q120 260 88 248Z" fill="${c}"/><circle cx="120" cy="248" r="5" fill="${shade(c,-.25)}"/><path d="M88 246 q-14 -10 -18 2 q8 8 18 0Z M152 246 q14 -10 18 2 q-8 8 -18 0Z" fill="${c}" stroke="${shade(c,-.3)}" stroke-width="1"/>`
};
const side='<path d="M112 176 Q40 110 4 160 Q20 170 18 186 Q2 196 8 214 Q26 210 34 222 Q24 240 36 252 Q66 236 104 214Z" fill="#1f3a93"/><path d="M112 180 Q50 132 22 168 Q34 176 32 190 Q20 200 26 212 Q40 210 48 220 Q46 232 54 240 Q80 228 106 212Z" fill="#2ec4b6"/><path d="M112 184 Q66 152 44 176 Q54 184 52 196 Q62 204 70 214 Q90 210 108 206Z" fill="#ffcf4a"/>';
const star=(x,y,s=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -6 L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#fff3a0"/>`;
const ART={
 band:()=>`<path d="M74 72 Q120 54 166 72 L166 82 Q120 64 74 82Z" fill="#ffcf4a"/><path d="M74 72 Q120 54 166 72 L166 75 Q120 58 74 75Z" fill="#fff0a8"/><path d="M120 66 Q110 52 120 40 Q130 52 120 66Z" fill="#f48fb1"/><path d="M120 66 Q108 60 104 48 Q116 52 120 66Z M120 66 Q132 60 136 48 Q124 52 120 66Z" fill="#f06292"/>`,
 tiara:()=>`<g transform="translate(78 20) scale(.7)">${TIARA.replace(/<\/?svg[^>]*>/g,'')}</g>`,
 moon:()=>`<path d="M74 72 Q120 54 166 72 L166 82 Q120 64 74 82Z" fill="#dfe6f5"/><path d="M114 62 V50 M126 62 V50" stroke="#b8c4e8" stroke-width="4"/><path d="M110 22 A20 20 0 1 0 140 48 A15 15 0 1 1 110 22Z" fill="#f2f5ff" stroke="#b8c4e8" stroke-width="2"/>${star(96,44)}${star(146,24,.8)}<circle cx="90" cy="70" r="4" fill="#9c7ae0"/><circle cx="150" cy="70" r="4" fill="#9c7ae0"/>`,
 linen:c=>`<path d="${P.shape}" fill="${c}"/><path d="${P.shade}" fill="#000" opacity=".1"/><path d="M60 310 Q120 326 180 310" stroke="#fff" stroke-opacity=".5" stroke-width="4" fill="none"/>${P.belt('#ffcf4a')}`,
 midnight:()=>`<path d="${P.shape}" fill="#1b2a6b"/><path d="${P.shade}" fill="#000" opacity=".18"/>${[[90,200],[140,215],[110,280],[160,300],[70,330],[120,340],[150,260],[96,240],[176,350]].map(([x,y],i)=>star(x,y,i%2?.8:1.2)).join('')}<path d="M48 362 H192" stroke="#c9d4f2" stroke-width="6"/>${P.belt('#c9d4f2')}`,
 snowgown:()=>{const flake=(x,y,k)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke="#fff" stroke-width="1.3" stroke-linecap="round">${[0,60,120].map(a=>`<path transform="rotate(${a})" d="M0 -7 V7 M-2.4 -4.6 L0 -2.6 L2.4 -4.6 M-2.4 4.6 L0 2.6 L2.4 4.6"/>`).join('')}</g>`;return `<defs><linearGradient id="snw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ccbf0"/><stop offset="1" stop-color="#5a9ad8"/></linearGradient></defs><path d="${P.shape}" fill="url(#snw)"/><path d="${P.shade}" fill="#fff" opacity=".22"/><path d="M112 230 L104 362 H136 L128 230Z" fill="#eef6ff" opacity=".9"/>${[[84,220],[156,226],[76,300],[164,296],[66,346],[174,344],[120,262],[120,318]].map(([x,y],i)=>flake(x,y,i>5?.9:1.1)).join('')}<path d="M48 362 H192" stroke="#e8f4ff" stroke-width="6"/>${P.belt('#e8f4ff')}`},
 rainbow:()=>`<defs><linearGradient id="rbw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f48fb1"/><stop offset=".22" stop-color="#ffb74d"/><stop offset=".42" stop-color="#fff176"/><stop offset=".62" stop-color="#81c784"/><stop offset=".8" stop-color="#64b5f6"/><stop offset="1" stop-color="#b388eb"/></linearGradient></defs><path d="${P.shape}" fill="url(#rbw)"/><path d="${P.shade}" fill="#fff" opacity=".18"/>${[[90,210],[150,240],[100,300],[160,330],[70,345]].map(([x,y])=>star(x,y,1.1)).join('')}${P.belt('#fff')}`,
 collar:()=>`<clipPath id="dcl"><rect x="0" y="168" width="240" height="80"/></clipPath><g clip-path="url(#dcl)"><ellipse cx="120" cy="168" rx="46" ry="30" fill="#ffcf4a"/><ellipse cx="120" cy="168" rx="38" ry="23" fill="#2ec4b6"/><ellipse cx="120" cy="168" rx="30" ry="16" fill="#e0405a"/><ellipse cx="120" cy="168" rx="22" ry="9" fill="#f1cdb6"/></g>`,
 scarab:()=>`<path d="M98 172 Q120 204 142 172" stroke="#ffcf4a" stroke-width="3" fill="none"/><path d="M111 194 Q98 186 100 200 Q106 198 111 198Z M129 194 Q142 186 140 200 Q134 198 129 198Z" fill="#ffcf4a"/><ellipse cx="120" cy="198" rx="9" ry="11" fill="#1f3a93"/><path d="M120 188 V208" stroke="#2ec4b6" stroke-width="2"/>`,
 bracelets:()=>`<rect x="61" y="262" width="22" height="10" rx="5" fill="#ffcf4a"/><rect x="157" y="262" width="22" height="10" rx="5" fill="#ffcf4a"/><circle cx="72" cy="267" r="3" fill="#2ec4b6"/><circle cx="168" cy="267" r="3" fill="#2ec4b6"/>`,
 sandals:()=>`<ellipse cx="104" cy="400" rx="14" ry="7" fill="#c98a4a"/><ellipse cx="136" cy="400" rx="14" ry="7" fill="#b87a3c"/><path d="M96 392 H112 M128 392 H144" stroke="#8a5424" stroke-width="4" stroke-linecap="round"/>`,
 goldsandals:()=>`<ellipse cx="104" cy="400" rx="15" ry="7" fill="#ffcf4a"/><ellipse cx="136" cy="400" rx="15" ry="7" fill="#e8b23a"/><path d="M95 391 H113 M127 391 H145" stroke="#e89a1c" stroke-width="5" stroke-linecap="round"/><circle cx="104" cy="391" r="3.5" fill="#e0405a"/><circle cx="136" cy="391" r="3.5" fill="#e0405a"/>`,
 slippers:()=>`<ellipse cx="103" cy="399" rx="17" ry="9" fill="#f48fb1"/><ellipse cx="137" cy="399" rx="17" ry="9" fill="#ec7aa3"/><circle cx="103" cy="393" r="4.5" fill="#2ec4b6"/><circle cx="137" cy="393" r="4.5" fill="#2ec4b6"/>${star(92,396,.6)}${star(148,396,.6)}`,
 stars:()=>[[84,74,1.6],[120,40,2],[156,74,1.6],[100,52,1.1],[140,52,1.1]].map(([x,y,k])=>`<path transform="translate(${x} ${y}) scale(${k})" d="M0 -8 L2.2 -2.2 8 0 2.2 2.2 0 8 -2.2 2.2 -8 0 -2.2 -2.2Z" fill="#fff" stroke="#b8c4e8" stroke-width="1.2"/>`).join(''),
 stargown:()=>`<path d="${P.shape}" fill="#fffaf5"/><path d="${P.shade}" fill="#e8d8dc" opacity=".6"/>${[[90,210],[140,230],[110,290],[160,310],[70,340],[120,330],[176,350]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(1.2)" d="M0 -6 L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#ffcf4a"/>`).join('')}${P.belt('#ffcf4a')}`,
 boots:()=>`<rect x="97" y="346" width="20" height="50" rx="7" fill="#2b1640"/><rect x="123" y="346" width="20" height="50" rx="7" fill="#3b2550"/><ellipse cx="104" cy="399" rx="15" ry="7" fill="#2b1640"/><ellipse cx="136" cy="399" rx="15" ry="7" fill="#3b2550"/><rect x="96" y="350" width="22" height="6" fill="#ffcf4a"/><rect x="122" y="350" width="22" height="6" fill="#ffcf4a"/>`,
 pearlnecklace:()=>`${[...Array(11)].map((_,i)=>{const t=i/10,x=98+44*t,y=172+28*Math.sin(Math.PI*t);return `<circle cx="${x}" cy="${y}" r="4" fill="#fffaf8" stroke="#e8d8e8" stroke-width="1.2"/>`}).join('')}<circle cx="120" cy="204" r="7" fill="#fff" stroke="#f0b8d8" stroke-width="2"/>`,
 shellcrown:()=>`<path d="M80 66 Q120 54 160 66" stroke="#f0b8d8" stroke-width="5" fill="none"/>${[[88,62],[104,56],[120,52],[136,56],[152,62]].map(([x,y],i)=>`<path d="M${x} ${y} L${x-9} ${y-14} Q${x} ${y-26} ${x+9} ${y-14}Z" fill="${['#ffd8e8','#fff4e0','#ffd8e8','#fff4e0','#ffd8e8'][i]}" stroke="#e8a8c8" stroke-width="1.5"/>`).join('')}<circle cx="120" cy="38" r="4" fill="#fffaf8"/>`,
 shellsandals:()=>`<ellipse cx="103" cy="400" rx="15" ry="7" fill="#f8d8c8"/><ellipse cx="137" cy="400" rx="15" ry="7" fill="#f8d8c8"/><path d="M98 394 L103 386 L108 394Z M132 394 L137 386 L142 394Z" fill="#ff9ac0"/>`,
 mermaidtail:()=>`<path d="M84 172 Q120 160 156 172 L160 260 Q150 330 130 370 Q124 384 120 390 Q116 384 110 370 Q90 330 80 260Z" fill="#2ab8b0"/>${[[104,200],[136,200],[120,222],[104,244],[136,244],[120,266],[110,290],[130,290],[120,314],[120,340]].map(([x,y])=>`<path d="M${x-9} ${y} q9 9 18 0" stroke="#7ae0d8" stroke-width="2.5" fill="none"/>`).join('')}<path d="M120 384 Q80 380 60 410 Q96 402 120 392 Q144 402 180 410 Q160 380 120 384Z" fill="#1a9a9a"/><path d="M84 176 Q120 188 156 176" stroke="#ffd8e8" stroke-width="6" fill="none"/>`,
 elfwings:()=>`${[1,-1].map(d=>`<g transform="translate(120 0) scale(${d} 1) translate(-120 0)"><path d="M112 196 Q60 110 14 130 Q30 170 70 190 Q30 200 30 236 Q70 236 112 208Z" fill="#e8f4f8" stroke="#a8c8d8" stroke-width="3" opacity=".9"/><path d="M112 198 Q70 150 30 136 M112 204 Q70 210 40 230" stroke="#a8c8d8" stroke-width="2" fill="none"/></g>`).join('')}`,
 elfslippers:()=>`<ellipse cx="103" cy="399" rx="17" ry="8" fill="#5aa06a"/><ellipse cx="137" cy="399" rx="17" ry="8" fill="#4a8a5a"/><path d="M96 394 q7 -8 14 0 M130 394 q7 -8 14 0" stroke="#e8b84a" stroke-width="3" fill="none"/>`,
 elfpendant:()=>`<path d="M98 172 Q120 204 142 172" stroke="#c8d4e4" stroke-width="2.5" fill="none"/><path d="M120 190 l5 8 l9 1 l-7 6 l2 9 l-9 -5 l-9 5 l2 -9 l-7 -6 l9 -1Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="2"/>`,
 snow:()=>`<svg x="40" y="152" width="160" height="216" viewBox="10 120 140 180"><use href="#livP_snow" width="160" height="300"/></svg>`,
 goldsilver:()=>`<svg x="40" y="152" width="160" height="216" viewBox="10 120 140 180"><use href="#livP_goldsilver" width="160" height="300"/></svg>`,
 elfgown:()=>`<path d="${P.shape}" fill="#5aa06a"/><path d="${P.shade}" fill="#2a5a3a" opacity=".5"/>${[[84,230,-30],[150,250,20],[100,300,-20],[160,320,30],[76,350,-30],[130,350,10]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="12" ry="6" fill="#e8b84a" transform="rotate(${r} ${x} ${y})"/>`).join('')}${P.belt('#e8b84a')}`,
 crystaltiara:()=>`<path d="M80 74 L88 46 L100 66 L110 34 L120 60 L130 34 L140 66 L152 46 L160 74Z" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="2.5"/>${[['#ff7ab0',88,50],['#ffcf4a',110,40],['#7ad8e8',120,22],['#8ae07a',130,40],['#b8a8f0',152,50]].map(([c,x,y])=>`<path d="M${x} ${y} l6 8 l-6 10 l-6 -10Z" fill="${c}" stroke="#fff" stroke-width="1.5"/>`).join('')}<path d="M80 74 Q120 84 160 74" stroke="#c8b8f8" stroke-width="5" fill="none"/>`,
 goldmedal:()=>`<path d="M104 168 L120 196 L136 168" stroke="#3a78b8" stroke-width="6" fill="none"/><circle cx="120" cy="204" r="12" fill="#ffd34a" stroke="#c8941a" stroke-width="2.5"/><circle cx="120" cy="204" r="5" fill="#a8885a"/>`,
 greekgown:()=>`<path d="${P.shape}" fill="#fffaf2"/><path d="${P.shade}" fill="#e8e0d0" opacity=".7"/><path d="M60 360 H180" stroke="#e8b84a" stroke-width="8" stroke-dasharray="10 6"/>${P.belt('#e8b84a')}`,
 pegwings:()=>`${[1,-1].map(d=>`<g transform="translate(120 0) scale(${d} 1) translate(-120 0)">${[0,1,2,3,4].map(i=>`<path d="M110 196 Q${70-i*10} ${150-i*8} ${20+i*6} ${130+i*22} Q${60-i*4} ${190+i*6} 110 ${206+i*3}Z" fill="${i%2?'#ffffff':'#f0f4fa'}" stroke="#cfd8e8" stroke-width="2"/>`).join('')}</g>`).join('')}`,
 firenecklace:()=>`<path d="M98 172 Q120 204 142 172" stroke="#ffcf4a" stroke-width="3" fill="none"/><ellipse cx="120" cy="198" rx="10" ry="12" fill="#ff7a4a" stroke="#ffcf4a" stroke-width="2.5"/><ellipse cx="117" cy="194" rx="3" ry="4" fill="#ffe0a8"/>`,
 crystalwings:()=>`${[1,-1].map(d=>`<g transform="translate(120 0) scale(${d} 1) translate(-120 0)"><path d="M112 196 L40 120 L20 180 L70 196 L30 240 L112 210Z" fill="#c8f4ff" stroke="#7ad8e8" stroke-width="3" opacity=".85"/><path d="M112 198 L40 120 M70 196 L20 180 M112 206 L30 240" stroke="#f0b8e8" stroke-width="2"/></g>`).join('')}`,
 crystalslippers:()=>`<ellipse cx="103" cy="399" rx="17" ry="8" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="2"/><ellipse cx="137" cy="399" rx="17" ry="8" fill="#e8f8ff" stroke="#7ad8e8" stroke-width="2"/><path d="M100 394 l3 -5 l3 5Z M134 394 l3 -5 l3 5Z" fill="#f0b8e8"/>`,
 olivecrown:()=>`<path d="M78 66 Q120 40 162 66" stroke="#c8941a" stroke-width="5" fill="none"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,x=78+84*t,y=66-26*Math.sin(Math.PI*t);return `<ellipse cx="${x}" cy="${y-4}" rx="9" ry="4.5" fill="#ffd34a" stroke="#c8941a" stroke-width="1.5" transform="rotate(${-60+120*t} ${x} ${y-4})"/>`}).join('')}<circle cx="120" cy="38" r="5" fill="#5ab8e8"/>`,
 witchboots:()=>`<path d="M96 372 H112 V396 Q112 404 104 404 H82 Q76 404 80 398 Q90 396 96 392Z" fill="#5a2a8a"/><path d="M128 372 H144 V392 Q150 396 160 398 Q164 404 158 404 H136 Q128 404 128 396Z" fill="#46207a"/><path d="M80 398 Q74 396 72 388" stroke="#5a2a8a" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M160 398 Q166 396 168 388" stroke="#46207a" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="95" y="380" width="18" height="5" fill="#ff9f2e"/><rect x="127" y="380" width="18" height="5" fill="#ff9f2e"/>${star(104,375,.5)}${star(136,375,.5)}`,
 batwings:()=>`<path d="M110 190 Q70 120 6 130 Q22 150 14 172 Q40 166 44 190 Q66 180 74 206 Q94 192 110 210Z" fill="#5a2a8a"/><path d="M130 190 Q170 120 234 130 Q218 150 226 172 Q200 166 196 190 Q174 180 166 206 Q146 192 130 210Z" fill="#5a2a8a"/><path d="M110 192 Q80 150 30 142 M110 196 Q76 176 46 186 M130 192 Q160 150 210 142 M130 196 Q164 176 194 186" stroke="#b388eb" stroke-width="3" fill="none"/>${[[40,150],[70,170],[200,150],[170,170],[90,190],[150,190]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -5 L1.3 -1.3 5 0 1.3 1.3 0 5 -1.3 1.3 -5 0 -1.3 -1.3Z" fill="#e8e0ff"/>`).join('')}`,
 witchdress:()=>`<path d="${P.shape}" fill="#5a2a8a"/><path d="${P.shade}" fill="#2a1240" opacity=".55"/>${[[90,220],[150,240],[110,300],[166,316],[76,346],[130,340]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(1.2)" d="M0 -6 L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#e8e0ff"/>`).join('')}<g transform="translate(120 280)"><path d="M0 0 Q-10 -10 -24 -6 Q-18 -2 -20 4 Q-12 2 -8 8Z M0 0 Q10 -10 24 -6 Q18 -2 20 4 Q12 2 8 8Z" fill="#ff9f2e"/><circle r="5" fill="#ff9f2e"/></g>${P.belt('#ff9f2e')}`,
 witchhat:()=>`<ellipse cx="120" cy="30" rx="62" ry="11" fill="#3a1a5a"/><path d="M82 28 Q96 -6 120 -40 Q128 -58 160 -54 Q142 -46 140 -30 Q150 0 158 28Z" fill="#5a2a8a"/><path d="M84 22 Q120 34 156 22 L158 30 Q120 42 82 30Z" fill="#ff9f2e"/><path d="M120 20 l3 6 l7 1 l-5 4 l1 7 l-6 -4 l-6 4 l1 -7 l-5 -4 l7 -1Z" fill="#ffcf4a"/>${[[104,4],[132,-14],[112,-22]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="M0 -4 L1 -1 4 0 1 1 0 4 -1 1 -4 0 -1 -1Z" fill="#e8e0ff"/>`).join('')}`,
 cape:()=>`<path d="M84 172 Q40 290 26 404 Q120 418 214 404 Q200 290 156 172Z" fill="#1f2a6b"/><path d="M120 172 Q150 300 170 410 Q196 408 214 404 Q200 290 156 172Z" fill="#16204f"/>${[[60,330],[90,260],[150,300],[180,370],[110,380],[70,390],[190,330]].map(([x,y],i)=>`<path transform="translate(${x} ${y}) scale(${i%2?.9:1.3})" d="M0 -6 L1.6 -1.6 6 0 1.6 1.6 0 6 -1.6 1.6 -6 0 -1.6 -1.6Z" fill="#fff3a0"/>`).join('')}<path d="M88 176 Q120 190 152 176" stroke="#ffcf4a" stroke-width="6" fill="none"/>`,
 wings:()=>`<g>${side}</g><g transform="translate(240 0) scale(-1 1)">${side}</g>`
};
const ITEMS=[
 {id:'band',cat:'crown',n:'Lotus headband',start:1,vb:'70 34 100 52'},
 {id:'tiara',cat:'crown',n:'Golden Lotus Tiara',lv:1,vb:'70 14 100 64'},
 {id:'moon',cat:'crown',n:'Moonlight crown',price:30,vb:'70 14 100 72'},
 {id:'def',cat:'dress',n:'Royal purple gown',start:true,vb:'40 152 160 216'},
 {id:'linen',cat:'dress',n:'Nile linen dress',start:1,vb:'40 152 160 216'},
 {id:'midnight',cat:'dress',n:'Midnight starlight dress',price:40,vb:'40 152 160 216'},
 {id:'rainbow',cat:'dress',n:'Sparkle rainbow dress',lv:3,vb:'40 152 160 216'},
 {id:'snowgown',cat:'dress',n:'Snowflake ice gown',price:40,vb:'40 152 160 216'},
 {id:'collar',cat:'jewel',n:'Royal collar',start:1,vb:'70 160 100 50'},
 {id:'bracelets',cat:'jewel',n:'Gold bracelets',price:15,vb:'56 246 128 40'},
 {id:'scarab',cat:'jewel',n:'Scarab necklace',price:25,vb:'92 166 56 48'},
 {id:'sandals',cat:'shoes',n:'Sandals',start:1,vb:'82 380 76 30'},
 {id:'goldsandals',cat:'shoes',n:'Gold sandals',price:10,vb:'82 380 76 30'},
 {id:'slippers',cat:'shoes',n:'Jewelled slippers',lv:2,vb:'82 380 76 30'},
 {id:'wings',cat:'wings',n:'Golden goddess wings',lv:4,vb:'0 100 240 160'},
 {id:'stars',cat:'crown',n:'Diamond star hairpins',lv:1,world:'Sissi',vb:'70 20 100 66'},
 {id:'stargown',cat:'dress',n:'Sissi\'s star gown',lv:2,world:'Sissi',vb:'40 152 160 216'},
 {id:'boots',cat:'shoes',n:'Riding boots',lv:3,world:'Sissi',vb:'82 330 76 80'},
 {id:'cape',cat:'wings',n:'Starry night cape',lv:4,world:'Sissi',vb:'20 160 200 250'},
 {id:'witchhat',cat:'crown',n:'Purple witch hat',lv:1,world:'Halloween',vb:'50 -70 140 110'},
 {id:'witchdress',cat:'dress',n:'Midnight witch dress',lv:2,world:'Halloween',vb:'40 152 160 216'},
 {id:'batwings',cat:'wings',n:'Sparkly bat wings',lv:3,world:'Halloween',vb:'0 100 240 160'},
 {id:'pearlnecklace',cat:'jewel',n:'Pearl necklace',lv:2,world:'Mermaid Lagoon',vb:'92 166 56 48'},
 {id:'shellcrown',cat:'crown',n:'Seashell crown',lv:3,world:'Mermaid Lagoon',vb:'70 30 100 50'},
 {id:'shellsandals',cat:'shoes',n:'Seashell sandals',lv:4,world:'Mermaid Lagoon',vb:'70 366 100 44'},
 {id:'mermaidtail',cat:'dress',n:'Shimmering mermaid tail',lv:1,world:'Mermaid Lagoon',vb:'40 152 160 260'},
 {id:'elfwings',cat:'wings',n:'Silver leaf wings',lv:2,world:'Elven Kingdom',vb:'0 100 240 160'},
 {id:'elfslippers',cat:'shoes',n:'Elven slippers',lv:3,world:'Elven Kingdom',vb:'70 366 100 44'},
 {id:'elfpendant',cat:'jewel',n:'Starlight pendant',lv:4,world:'Elven Kingdom',vb:'92 166 56 48'},
 {id:'snow',cat:'dress',n:'Snow gown',lv:5,world:'Snow Queen',vb:'40 152 160 216'},
 {id:'goldsilver',cat:'dress',n:'Gold and silver gown',lv:5,world:'Gold and Silver',vb:'40 152 160 216'},
 {id:'rose',cat:'dress',n:'Rose gown',lv:5,world:'Rose Castle',vb:'40 152 160 216'},
 {id:'elfgown',cat:'dress',n:'Elven leaf gown',lv:1,world:'Elven Kingdom',vb:'40 152 160 216'},
 {id:'crystaltiara',cat:'crown',n:'Rainbow crystal tiara',lv:1,world:'Crystal Caves',vb:'70 14 100 70'},
 {id:'goldmedal',cat:'jewel',n:'Olympic gold medal',lv:2,world:'Greece',vb:'92 166 56 56'},
 {id:'greekgown',cat:'dress',n:'Greek goddess gown',lv:3,world:'Greece',vb:'40 152 160 216'},
 {id:'pegwings',cat:'wings',n:'Pegasus feather wings',lv:4,world:'Greece',vb:'0 100 240 160'},
 {id:'firenecklace',cat:'jewel',n:'Fire opal necklace',lv:2,world:'Crystal Caves',vb:'92 166 56 48'},
 {id:'crystalwings',cat:'wings',n:'Crystal fairy wings',lv:3,world:'Crystal Caves',vb:'0 100 240 160'},
 {id:'crystalslippers',cat:'shoes',n:'Glass crystal slippers',lv:4,world:'Crystal Caves',vb:'70 366 100 44'},
 {id:'olivecrown',cat:'crown',n:'Golden olive crown',lv:1,world:'Greece',vb:'70 30 100 50'},
 {id:'witchboots',cat:'shoes',n:'Pointy witch boots',lv:4,world:'Halloween',vb:'70 366 100 44'}
];
const CATS=[['dress','Dresses'],['hair','Hair'],['acc','Accessories']];
// ---------- Livia's accessories (painted, draggable on the doll) ----------
const ACC=[
 {id:'acc_tiara_gold',n:'Gold tiara',price:0,x:80,y:34,w:46,b:0},
 {id:'acc_tiara_crystal',n:'Crystal tiara',price:15,x:80,y:34,w:50,b:0},
 {id:'acc_flowercrown',n:'Flower crown',price:10,x:80,y:36,w:64,b:0},
 {id:'acc_unicornhorn',n:'Unicorn headband',price:20,x:80,y:30,w:62,b:0},
 {id:'acc_necklace',n:'Heart necklace',price:10,x:82,y:89,w:36,b:0},
 {id:'acc_bird',n:'Little bluebird',price:15,x:128,y:88,w:40,b:0},
 {id:'acc_wand',n:'Magic wand',price:10,x:131,y:142,w:28,b:0},
 {id:'acc_bouquet',n:'Flower bouquet',price:10,x:28,y:166,w:46,b:0},
 {id:'acc_handbag',n:'Sparkly handbag',price:15,x:131,y:176,w:38,b:0},
 {id:'acc_fairywings',n:'Fairy wings',price:20,x:80,y:112,w:210,b:1},
 {id:'acc_butterflywings',n:'Butterfly wings',price:25,x:80,y:108,w:200,b:1},
 {id:'acc_cape',n:'Royal cape',price:25,x:80,y:192,w:220,b:1}];
const HAIRCUT={"def":{"u":"mm_d16668fbaf.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"elfgown":{"u":"mm_4d7590e495.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"greekgown":{"u":"mm_9820060f5a.webp","a":"x=\"-13.0\" y=\"20\" width=\"186\" height=\"280\""},"linen":{"u":"mm_c65d6e751f.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"mermaidtail":{"u":"mm_ae3cec0f47.webp","a":"x=\"-17.4\" y=\"10\" width=\"194.8\" height=\"290\""},"midnight":{"u":"mm_ef3c576ad5.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"rainbow":{"u":"mm_8eb8ba07ab.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"snowgown":{"u":"mm_eeb2c3cb7b.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"stargown":{"u":"mm_5014165070.webp","a":"x=\"-13.2\" y=\"20\" width=\"186.4\" height=\"280\""},"witchdress":{"u":"mm_b9733ad87b.webp","a":"x=\"-16.0\" y=\"8\" width=\"192.1\" height=\"292\""}};
HAIRCUT.goldsilver=HAIRCUT.def;HAIRCUT.snow=HAIRCUT.def;HAIRCUT.rose=HAIRCUT.def; // before the masks below, so these gowns get a rainbow-hair mask too
const HAIRS=[['gold','Golden','#e8c25a',null],['red','Bright red','#e0202a',[[.35,.02,.04],[1,.25,.2]]],['purple','Purple','#9a4ae0',[[.2,.05,.35],[.8,.5,1]]],['pink','Pink','#f07ab8',[[.55,.15,.4],[1,.7,.88]]],['blue','Blue','#2a7ae0',[[.05,.12,.4],[.45,.75,1]]],['black','Black','#2a2a30',[[.03,.03,.05],[.38,.36,.42]]],['green','Green','#2fb84a',[[.0,.2,.06],[.3,.88,.32]]],['rainbow','Rainbow','url(#hairRBi)','rb']];
(function(){const f=HAIRS.filter(h=>Array.isArray(h[3])).map(([k,,,c])=>{const [lo,hi]=c,row=i=>`${hi[i]-lo[i]} 0 0 0 ${lo[i]}`;return `<filter id="hairF_${k}" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix type="matrix" values="${row(0)} ${row(1)} ${row(2)} 0 0 0 1 0"/></filter>`}).join('');
 const rb=`<linearGradient id="hairRB" gradientUnits="userSpaceOnUse" x1="22" y1="0" x2="138" y2="0"><stop offset="0" stop-color="#ff2a3a"/><stop offset=".2" stop-color="#ff9a1c"/><stop offset=".4" stop-color="#ffe02a"/><stop offset=".6" stop-color="#3cd04a"/><stop offset=".8" stop-color="#2a8aff"/><stop offset="1" stop-color="#a04aff"/></linearGradient><linearGradient id="hairRBi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff2a3a"/><stop offset=".25" stop-color="#ffe02a"/><stop offset=".5" stop-color="#3cd04a"/><stop offset=".75" stop-color="#2a8aff"/><stop offset="1" stop-color="#a04aff"/></linearGradient><filter id="hairF_shade" color-interpolation-filters="sRGB" x="0" y="0" width="1" height="1"><feColorMatrix type="matrix" values=".55 0 0 0 .5  .55 0 0 0 .5  .55 0 0 0 .5  0 0 0 1 0"/></filter>`+Object.entries(HAIRCUT).map(([d,c])=>`<mask id="hm_${d}" mask-type="alpha" maskUnits="userSpaceOnUse" x="-60" y="-20" width="280" height="340"><image href="${c.u}" ${c.a}/></mask>`).join('');
 document.body.insertAdjacentHTML('beforeend',`<svg id="hairDefs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${f}${rb}</defs></svg>`)})();
const hairNow=()=>{const h=who!=='ronan'&&save&&save.wear&&save.wear.hair;return h&&h!=='gold'&&HAIRS.find(x=>x[0]===h&&x[3])?h:null};
const hairLayer=d=>{const h=hairNow(),c=HAIRCUT[d];if(!h||!c)return '';if(h==='rainbow'&&!document.getElementById('hm_'+d))return '';if(h==='rainbow')return `<rect x="-40" y="0" width="240" height="300" fill="url(#hairRB)" mask="url(#hm_${d})"/><image href="${c.u}" ${c.a} filter="url(#hairF_shade)" style="mix-blend-mode:multiply"/>`;return `<image href="${c.u}" ${c.a} filter="url(#hairF_${h})"/>`};
const ITEMACC={band:[80,40,52,0],tiara:[80,33,56,0],moon:[80,31,58,0],stars:[80,30,66,0],crystaltiara:[80,31,58,0],shellcrown:[80,33,58,0],olivecrown:[80,38,62,0],witchhat:[80,20,96,0],
 collar:[82,94,46,0],scarab:[82,93,30,0],pearlnecklace:[82,89,34,0],elfpendant:[82,91,32,0],firenecklace:[82,89,34,0],goldmedal:[82,100,30,0],bracelets:[127.5,158,8,0],
 sandals:[80,279,46,0],goldsandals:[80,279,46,0],slippers:[80,280,46,0],shellsandals:[80,279,46,0],elfslippers:[80,280,46,0],crystalslippers:[80,279,46,0],witchboots:[80,281,52,0],
 wings:[80,110,215,1],pegwings:[80,106,215,1],elfwings:[80,106,200,1],crystalwings:[80,110,190,1],batwings:[80,104,205,1],cape:[80,166,240,1]};
for(const [id,[x,y,w,b]] of Object.entries(ITEMACC)){const it=ITEMS.find(i=>i.id===id);if(it&&DRESSIMG[id])ACC.push({id,n:it.n,price:it.price||0,x,y,w,b,item:it})}
if(DRESSIMG.petcrown)ACC.splice(4,0,{id:'petcrown',n:'Little gold crown',price:0,x:80,y:33,w:44,b:0,item:{id:'petcrown',world:'Sissi',lv:3}});
ACC.push({id:'bb_bow',n:'Big pink bow',price:0,x:80,y:30,w:58,b:0,item:{id:'bb_bow',world:'Bobbin',lv:1}});ACC.push({id:'bb_btnneck',n:'Button necklace',price:0,x:82,y:92,w:40,b:0,item:{id:'bb_btnneck',world:'Bobbin',lv:2}});ACC.push({id:'bb_crown',n:'Thimble crown',price:0,x:80,y:30,w:58,b:0,item:{id:'bb_crown',world:'Bobbin',lv:3}});ACC.push({id:'bb_bag',n:'Bobbin handbag',price:0,x:131,y:176,w:36,b:0,item:{id:'bb_bag',world:'Bobbin',lv:4}});ACC.push({id:'bb_shoes',n:'Patchwork shoes',price:0,x:80,y:280,w:50,b:0,item:{id:'bb_shoes',world:'Bobbin',lv:5}});
ACC.push({id:'gs_suncrown',n:'Golden sun tiara',price:0,x:80,y:31,w:60,b:0,item:{id:'gs_suncrown',world:'Gold and Silver',lv:1}});ACC.push({id:'gs_moonneck',n:'Silver moon necklace',price:0,x:82,y:92,w:36,b:0,item:{id:'gs_moonneck',world:'Gold and Silver',lv:2}});ACC.push({id:'gs_wings',n:'Gold and silver wings',price:0,x:80,y:108,w:205,b:1,item:{id:'gs_wings',world:'Gold and Silver',lv:3}});ACC.push({id:'gs_slippers',n:'Silver star slippers',price:0,x:80,y:279,w:46,b:0,item:{id:'gs_slippers',world:'Gold and Silver',lv:4}});
ACC.push({id:'sq_tiara',n:'Snowflake tiara',price:0,x:80,y:31,w:62,b:0,item:{id:'sq_tiara',world:'Snow Queen',lv:1}});ACC.push({id:'sq_skates',n:'Silver ice skates',price:0,x:80,y:279,w:46,b:0,item:{id:'sq_skates',world:'Snow Queen',lv:2}});ACC.push({id:'sq_neck',n:'Ice crystal necklace',price:0,x:82,y:92,w:38,b:0,item:{id:'sq_neck',world:'Snow Queen',lv:3}});ACC.push({id:'sq_wings',n:'Frosty fairy wings',price:0,x:80,y:108,w:205,b:1,item:{id:'sq_wings',world:'Snow Queen',lv:4}});
ACC.push({id:'acc_rosetiara',n:'Rose tiara',price:0,x:80,y:33,w:60,b:0,item:{id:'acc_rosetiara',world:'Rose Castle',lv:1}});ACC.push({id:'acc_roseslippers',n:'Rose slippers',price:0,x:80,y:279,w:46,b:0,item:{id:'acc_roseslippers',world:'Rose Castle',lv:2}});ACC.push({id:'acc_rosenecklace',n:'Rose necklace',price:0,x:81,y:88,w:44,b:0,item:{id:'acc_rosenecklace',world:'Rose Castle',lv:3}});ACC.push({id:'acc_rosewings',n:'Rose petal wings',price:0,x:80,y:108,w:205,b:1,item:{id:'acc_rosewings',world:'Rose Castle',lv:4}});
Object.assign(PARTIMG,DRESSIMG);
const accSlot=a=>a.b?'back':a.y<52?'head':a.y<115?'neck':a.y>245?'feet':'body';
const DRESSDY={mermaidtail:{head:-11,neck:-9,body:-6,back:-7,feet:0}};
const accDress=()=>{const d=outfit().dress;return d&&document.getElementById('livP_'+d)?d:'def'};
const accXY=(a,p,d)=>{const o=(DRESSDY[d]||{})[accSlot(a)]||0;return [p.x,p.y+o]};
// Where Livia's feet are in each dress picture: x = middle of the pair, b = where the soles touch the floor, w = width of the pair, hem = the dress hem just above the feet.
// Shoes sit at the feet at that size, and the part above the hem is hidden, so they peek out from under the dress. The mermaid tail has no feet, so shoes are hidden with it.
const FEET={def:{x:77,b:301,w:36,hem:291},rainbow:{x:77,b:301,w:36,hem:292},snowgown:{x:77,b:304,w:36,hem:295},snow:{x:77,b:305,w:36,hem:296},rose:{x:77,b:305,w:36,hem:297},goldsilver:{x:77,b:303,w:36,hem:294},linen:{x:77,b:300,w:39,hem:278},midnight:{x:77,b:298,w:39,hem:277},stargown:{x:76,b:298,w:34,hem:281},witchdress:{x:77,b:297,w:36,hem:252},elfgown:{x:77,b:297,w:35,hem:283},greekgown:{x:80,b:300,w:35,hem:281}};
const accGeo=(a,p,D)=>{const I=PARTIMG[a.id];if(!I)return null;if(accSlot(a)==='feet'){if(D==='mermaidtail')return null;const F=FEET[D];if(F){const w=p.w*F.w/46,h=w*I.r,home=Math.abs(p.x-a.x)<16&&Math.abs(p.y-a.y)<16;return [F.x+(p.x-a.x),F.b-h/2+(p.y-a.y),w,h,home?F.hem:null]}}const w=p.w,h=w*I.r,[X,Y]=accXY(a,p,D);return [X,Y,w,h,null]};
let accSel=null;
const accOwn=a=>a.id==='petcrown'?(DEV()||(save.items||[]).some(x=>x==='petcrown'||x==='boots')):a.item?owns(a.item):(!a.price||DEV()||(save.items||[]).includes(a.id));
let accFixed=false;const accWorn=()=>{const w=outfit();if(!w.acc||Array.isArray(w.acc))w.acc={};if(!accFixed&&typeof ACC!=='undefined'){accFixed=true;for(const [k,q] of Object.entries(w.acc)){const a=ACC.find(x=>x.id===k);if(a&&q&&!q.v2&&/^(collar|scarab|pearlnecklace|elfpendant|firenecklace|goldmedal|bracelets|acc_necklace|acc_wand|acc_handbag)$/.test(k)){q.x=a.x;q.y=a.y;q.w=a.w;q.v2=1}if(a&&q&&!q.v5&&accSlot(a)==='feet'){q.x=a.x;q.y=a.y;q.w=a.w;q.r=0;q.v5=1}if(a&&q&&!q.v4&&(k==='cape'||k==='acc_cape')){q.x=a.x;q.y=a.y;q.w=a.w;q.r=0;q.f=0;delete q.z;q.v3=1;q.v4=1}}}return w.acc};
// Capes are worn in two pieces: the whole cape behind Livia, and its front (collar, clasp and front edges) drawn over her. Same size and place, so they move together.
const CAPEFRONT={acc_cape:'mm_dda8ff93c3.webp',cape:'mm_7eeb482a6c.webp'};
const accSplit=(a,q)=>!!(CAPEFRONT[a.id]&&q&&!q.z);
const accBack=(a,q)=>q&&q.z?q.z<0:!!a.b;
const accImg=(p,X,Y,u,w,h)=>`<g transform="translate(${X} ${Y}) rotate(${p.r||0}) scale(${p.f?-1:1} 1)"><image href="${u}" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}"/></g>`;
const accSelUI=()=>{const W=accWorn(),D=accDress(),a=accSel&&ACC.find(x=>x.id===accSel),p=a&&W[a.id],g=p&&accGeo(a,p,D);if(!g)return '';const [X,Y,w,h]=g,[hx,hy]=accHandle(a,p,D);return `<g transform="rotate(${p.r||0} ${X} ${Y})"><rect x="${X-w/2-3}" y="${Y-h/2-3}" width="${w+6}" height="${h+6}" rx="6" fill="none" stroke="#e05aa8" stroke-width="2" stroke-dasharray="5 4"/></g><circle cx="${hx}" cy="${hy}" r="12" fill="#e05aa8" stroke="#fff" stroke-width="2.5"/><path d="M${hx-5} ${hy-5} L${hx+5} ${hy+5} M${hx-5} ${hy-5} h4 M${hx-5} ${hy-5} v4 M${hx+5} ${hy+5} h-4 M${hx+5} ${hy+5} v-4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`};
const accSvg=(back)=>{const W=accWorn(),D=accDress();
 const fronts=back?'':ACC.filter(a=>accSplit(a,W[a.id])).map(a=>{const p=W[a.id],g=accGeo(a,p,D);if(!g)return '';const [X,Y,w,h]=g;return accImg(p,X,Y,CAPEFRONT[a.id],w,h)}).join('');
 return fronts+ACC.filter(a=>W[a.id]&&accBack(a,W[a.id])===back).map(a=>{const p=W[a.id],g=accGeo(a,p,D);if(!g)return '';const [X,Y,w,h,hem]=g,im=accImg(p,X,Y,PARTIMG[a.id].u,w,h);return hem==null?im:`<clipPath id="ftc_${a.id}"><rect x="-80" y="${hem}" width="340" height="90"/></clipPath><g clip-path="url(#ftc_${a.id})">${im}</g>`}).join('')+(back?'':accSelUI())};
const accHandle=(a,p,D)=>{const [X,Y,w,h]=accGeo(a,p,D)||[p.x,p.y,p.w,p.w],dx=Math.max(14,w/2+4),dy=Math.max(14,h/2+4),an=(p.r||0)*Math.PI/180,c=Math.cos(an),s=Math.sin(an);return [Math.min(196,Math.max(-36,X+dx*c-dy*s)),Math.min(306,Math.max(8,Y+dx*s+dy*c))]};
function accControls(){const el=$('sws');if(cat!=='acc'||!accSel||!accWorn()[accSel]){el.innerHTML=cat==='acc'?'<span class="acchint">Tap a treasure to wear it. Then drag it to move it!</span>':'';return}
 const sa=ACC.find(x=>x.id===accSel),sq=accWorn()[accSel],bk=accBack(sa,sq),lay=CAPEFRONT[accSel]?(accSplit(sa,sq)?'⬇️ All behind':bk?'⬆️ All in front':'👑 Wear it'):bk?'⬆️ In front':'⬇️ Behind';
 el.innerHTML=`<span class="acchint">Drag to move it. Drag the pink dot, or pinch, to change the size!</span><button type="button" class="accb" data-aa="big">➕</button><button type="button" class="accb" data-aa="small">➖</button><button type="button" class="accb" data-aa="flip">↔️</button><button type="button" class="accb" data-aa="turn">🔄</button><button type="button" class="accb accz" data-aa="layer">${lay}</button><button type="button" class="accb" data-aa="off">❌</button>`}
const accGrp=a=>{const sl=accSlot(a);return sl==='head'||sl==='neck'||sl==='feet'||sl==='back'?sl:null};
function accSwap(a){const W=accWorn(),g=accGrp(a);if(!g)return '';const gone=[];for(const k of Object.keys(W)){if(k===a.id)continue;const o=ACC.find(x=>x.id===k);if(o&&accGrp(o)===g){gone.push(o.n);delete W[k]}}return gone.length?` (It swapped for your ${gone.join(' and ')}.)`:''}
function accPick(a,b){const W=accWorn();
 if(!accOwn(a)&&a.item&&!a.item.price){noFx(b);asking=null;$('rtip').textContent=`This is a special prize. Finish ${a.item.world?a.item.world+'\'s ':''}Level ${a.item.lv} to win it!`;return}
 if(!accOwn(a)){
  if(save.coins<a.price){noFx(b);$('rtip').textContent=`You have ${save.coins} coins. You need ${a.price-save.coins} more! Play a level to earn some.`;asking=null;drawWard();return}
  if(asking!==a.id){asking=a.id;chime([988,1175]);$('rtip').textContent=`The ${a.n} costs ${a.price} coins. Tap it again to buy it!`;drawWard();return}
  const before=save.coins||0;if(!spendCoins(a.price,40)){asking=null;drawWard();return}save.items=[...(save.items||[]),a.id];asking=null;
  chime([784,988,1175,1568,1976]);coinRain(8);$('rtip').textContent=`You bought it! You had ${before} coins. ${before} take away ${a.price} is ${before-a.price}.`;accSwap(a);W[a.id]={x:a.x,y:a.y,w:a.w,f:0,v3:1,v5:1};accSel=a.id;keep();drawDoll();drawWard();return}
 asking=null;if(W[a.id]){delete W[a.id];if(accSel===a.id)accSel=null;$('rtip').textContent='Taken off. Try something else!';chime([988,784])}
 else{accSwap(a);W[a.id]={x:a.x,y:a.y,w:a.w,f:0,v3:1,v5:1};accSel=a.id;$('rtip').textContent=`Lovely! Drag the ${a.n.toLowerCase()} to move it.`;chime([1319,1760]);const r=b.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,8)}
 keep();drawDoll();drawWard()}
(function(){
 const doll=$('doll');let drag=null,turn=null,pinch=null;const pts=new Map();
 const inner=()=>doll.querySelector('svg');
 const pt=e=>{const s=inner();if(!s)return null;const m=s.getScreenCTM();if(!m)return null;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return [p.x,p.y]};
 const two=()=>{const [a,b]=[...pts.values()];return [Math.hypot(b[0]-a[0],b[1]-a[1]),Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI]};
 doll.addEventListener('pointerdown',e=>{const W=accWorn(),p=pt(e);if(!p)return;pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pts.size===2&&accSel&&W[accSel]){e.preventDefault();try{doll.setPointerCapture(e.pointerId)}catch(er){}const q=W[accSel],[d,an]=two();drag=null;turn=null;pinch={id:accSel,d0:Math.max(8,d),a0:an,w0:q.w,r0:q.r||0};return}
  if(pts.size>2)return;let hit=null;
  if(accSel&&W[accSel]){const a=ACC.find(x=>x.id===accSel),q=W[accSel],D0=accDress(),[hx,hy]=accHandle(a,q,D0);if(Math.hypot(hx-p[0],hy-p[1])<24){const [X,Y]=accGeo(a,q,D0)||[q.x,q.y];e.preventDefault();try{doll.setPointerCapture(e.pointerId)}catch(er){}turn={id:accSel,X,Y,d0:Math.max(6,Math.hypot(p[0]-X,p[1]-Y)),w0:q.w};return}}
  const D=accDress();for(const back of [false,true])for(const a of [...ACC].reverse()){if(hit||!W[a.id]||accBack(a,W[a.id])!==back)continue;const q=W[a.id],g=accGeo(a,q,D);if(!g)continue;const [X,Y,w,h]=g;if(Math.abs(p[0]-X)<Math.max(w/2,22)&&Math.abs(p[1]-Y)<Math.max(h/2,22))hit=a.id}
  if(!hit)return;e.preventDefault();try{doll.setPointerCapture(e.pointerId)}catch(er){}accSel=hit;drag={id:hit,dx:W[hit].x-p[0],dy:W[hit].y-p[1],sx:W[hit].x,sy:W[hit].y,moved:false};if(cat!=='acc'){cat='acc';drawWard()}drawDoll();accControls()});
 doll.addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,[e.clientX,e.clientY]);
  if(pinch){if(pts.size<2)return;const q=accWorn()[pinch.id];if(!q)return;const [d,an]=two();q.w=Math.round(Math.max(10,Math.min(320,pinch.w0*d/pinch.d0)));q.r=Math.round(((pinch.r0+an-pinch.a0)%360+360)%360);if(q.r<6||q.r>354)q.r=0;drawDoll();return}
  if(turn){const p=pt(e);if(!p)return;const q=accWorn()[turn.id];if(!q)return;const d=Math.hypot(p[0]-turn.X,p[1]-turn.Y);q.w=Math.round(Math.max(10,Math.min(320,turn.w0*d/turn.d0)));drawDoll();return}
  if(!drag)return;const p=pt(e);if(!p)return;const q=accWorn()[drag.id];if(!q)return;q.x=Math.round(p[0]+drag.dx);q.y=Math.round(p[1]+drag.dy);if(Math.hypot(q.x-drag.sx,q.y-drag.sy)>4)drag.moved=true;drawDoll()});
 const up=e=>{pts.delete(e.pointerId);
  if(pinch){if(pts.size<2){pinch=null;keep();accControls();$('rtip').textContent='Pinch with two fingers to make it bigger, smaller or turn it!'}return}
  if(turn){turn=null;keep();$('rtip').textContent='Drag the pink dot to make it bigger or smaller!';return}if(!drag)return;const id=drag.id,moved=drag.moved;drag=null;const a=ACC.find(x=>x.id===id),q=accWorn()[id];
  if(moved&&a&&q&&Math.hypot(q.x-a.x,q.y-a.y)<12&&(q.x!==a.x||q.y!==a.y)){const sx=q.x,sy=q.y,t0=performance.now();chime([1568,2093],.12);
   const step=t=>{const k=Math.min(1,(t-t0)/180),e=1-Math.pow(1-k,3);q.x=Math.round(sx+(a.x-sx)*e);q.y=Math.round(sy+(a.y-sy)*e);drawDoll();if(k<1)requestAnimationFrame(step);else{q.x=a.x;q.y=a.y;drawDoll();keep();$('rtip').textContent='Click! It snapped into place.'}};requestAnimationFrame(step)}else keep()};doll.addEventListener('pointerup',up);doll.addEventListener('pointercancel',up);
 $('sws').addEventListener('click',e=>{const b=e.target.closest('[data-aa]');if(!b||!accSel)return;const q=accWorn()[accSel];if(!q)return;const k=b.dataset.aa;
  if(k==='big')q.w=Math.min(320,Math.round(q.w*1.2));if(k==='small')q.w=Math.max(14,Math.round(q.w/1.2));if(k==='flip')q.f=q.f?0:1;if(k==='turn')q.r=((q.r||0)+15)%360;if(k==='layer'){const a=ACC.find(x=>x.id===accSel);if(CAPEFRONT[a.id]){q.z=!q.z?-1:q.z<0?1:0;if(!q.z)delete q.z;$('rtip').textContent=!q.z?'She is wearing it, with the collar over her shoulders!':q.z<0?'Now it is all behind her!':'Now it is all in front!'}else{q.z=accBack(a,q)?1:-1;$('rtip').textContent=q.z>0?'Now it is in front!':'Now it is behind her!'}}if(k==='off'){delete accWorn()[accSel];accSel=null}
  chime([1319]);keep();drawDoll();drawWard()});
})();

const COLS=['#3fc1c9','#f48fb1','#b388eb','#ffcf4a','#7ed37a','#ff8a65','#64b5f6','#fff6e0'];
let cat='dress',asking=null;
const owns=it=>it.start||DEV()||(save.items||[]).includes(it.id);
function outfit(){save.wear=save.wear||{crown:'band',dress:'linen',jewel:['collar'],shoes:'sandals',wings:null};if(!Array.isArray(save.wear.jewel))save.wear.jewel=[];return save.wear}
const wa=id=>{
 if(id==='__dd')return dressArt(draft,true);
 if(id==='__dt')return tiaraArt(draft,true);
 const c=(save.custom||[]).find(x=>x.id===id);
 if(c)return c.cat==='dress'?dressArt(c.d):tiaraArt(c.d);
 const DC={linen:save.dcol||COLS[0],midnight:'#1b2a6b',rainbow:'#f8b0c8',snowgown:'#7ab4e8',stargown:'#fbe6ee',witchdress:'#5a2a8a',elfgown:'#5aa06a',greekgown:'#f6eedc'},DT={midnight:'#c9d4f2',snowgown:'#ffffff',greekgown:'#e8b84a',elfgown:'#e8d07a',witchdress:'#ffcf4a'};
 return ART[id](id==='linen'?(save.dcol||COLS[0]):undefined)+(DC[id]?P.detail(DC[id],DT[id]):'');
};
const allItems=()=>[...ITEMS,...(save.custom||[]).map(c=>({id:c.id,cat:c.cat,n:c.n,start:1,vb:c.cat==='dress'?'20 152 200 248':'70 8 100 80'}))];

// design studio drawings
const SHAPES={classic:{n:'Classic',sk:'M80 244 Q120 258 160 244 Q176 300 192 362 H48 Q64 300 80 244Z',hem:'M48 350 H192 L193 364 H47Z'},
 gown:{n:'Ball gown',sk:'M80 244 Q120 258 160 244 Q210 300 214 362 Q120 382 26 362 Q30 300 80 244Z',hem:'M27 348 Q120 368 213 348 L214 362 Q120 382 26 362Z'},
 long:{n:'Long',sk:'M82 244 Q120 258 158 244 Q166 320 174 394 H66 Q74 320 82 244Z',hem:'M67 382 H173 L174 394 H66Z'}};
const BOD='M86 170 Q120 160 154 170 L161 242 Q120 256 79 242Z',BELT='M76 236 Q120 250 164 236 L165 252 Q120 266 75 252Z';
const PATS={dots:c=>`<circle cx="11" cy="11" r="3.2" fill="${c}"/>`,stars:c=>`<path d="M11 4 L12.8 9.2 18 11 12.8 12.8 11 18 9.2 12.8 4 11 9.2 9.2Z" fill="${c}"/>`,hearts:c=>`<path d="M11 16 L5 10 A3.4 3.4 0 0 1 11 6 A3.4 3.4 0 0 1 17 10Z" fill="${c}"/>`,stripes:c=>`<rect width="22" height="7" fill="${c}"/>`,diamonds:c=>`<path d="M11 4 L17 11 L11 18 L5 11Z" fill="${c}"/>`};
const PCOL=['#ffffff','#ffcf4a'];
const patDef=(t,ci)=>`<defs><pattern id="pt_${t}_${ci}" width="22" height="22" patternUnits="userSpaceOnUse">${PATS[t](PCOL[ci])}</pattern></defs>`;
const SPK=[[100,200],[140,214],[96,280],[150,300],[70,336],[124,330],[170,350],[110,236]];
function dressArt(d,live){
 const s=SHAPES[d.shape],a=k=>live?` data-part="${k}"`:'';
 return (d.pat?patDef(d.pat,d.pc):'')+`<path d="${s.sk}" fill="${d.c.skirt}"${a('skirt')}/>`+
  (d.pat?`<path d="${s.sk}" fill="url(#pt_${d.pat}_${d.pc})" opacity=".8" pointer-events="none"/>`:'')+
  `<path d="M100 262 Q96 310 88 350 M140 262 Q144 310 152 350" stroke="#fff" stroke-opacity=".3" stroke-width="4" fill="none" pointer-events="none"/>`+
  `<path d="${s.hem}" fill="${d.c.hem}"${a('hem')}/><path d="${BOD}" fill="${d.c.bodice}"${a('bodice')}/><path d="${BELT}" fill="${d.c.belt}"${a('belt')}/>`+
  (d.sp?`<g pointer-events="none">${SPK.map(([x,y],i)=>star(x,y,i%2?.8:1.2)).join('')}</g>`:'');
}
const METALS={gold:['#ffcf4a','#e89a1c','Gold'],silver:['#e3e9f5','#9fb0d0','Silver'],rose:['#f8c3bb','#d98a80','Rose gold']};
const TSH={pointy:{n:'Pointy',d:'M80 76 L88 40 L102 64 L120 24 L138 64 L152 40 L160 76Z',g:[[88,42],[120,28],[152,42],[104,70],[136,70]]},
 round:{n:'Round',d:'M80 76 Q82 44 100 60 Q106 30 120 28 Q134 30 140 60 Q158 44 160 76Z',g:[[88,58],[120,36],[152,58],[104,70],[136,70]]},
 tall:{n:'Tall',d:'M84 76 Q90 54 104 64 Q110 38 120 14 Q130 38 136 64 Q150 54 156 76Z',g:[[94,66],[120,22],[146,66],[110,72],[130,72]]}};
const CENT={none:'',lotus:'<path d="M0 8 Q-8 0 0 -10 Q8 0 0 8Z" fill="#f48fb1"/><path d="M0 8 Q-11 4 -12 -5 Q-3 -2 0 8Z M0 8 Q11 4 12 -5 Q3 -2 0 8Z" fill="#f06292"/>',heart:'<path d="M0 8 L-8 0 A4.5 4.5 0 0 1 0 -6 A4.5 4.5 0 0 1 8 0Z" fill="#e0405a"/>',star:'<path d="M0 -10 L3 -3 10 -3 4 2 6 9 0 5 -6 9 -4 2 -10 -3 -3 -3Z" fill="#fff3a0" stroke="#e89a1c" stroke-width="1.5"/>',moon:'<path d="M-2 -10 A10 10 0 1 0 8 6 A8 8 0 1 1 -2 -10Z" fill="#f2f5ff" stroke="#9fb0d0" stroke-width="1.5"/>'};
function tiaraArt(t,live){
 const s=TSH[t.shape],m=METALS[t.metal];
 return `<path d="${s.d}" fill="${m[0]}" stroke="${m[1]}" stroke-width="3" stroke-linejoin="round"/><path d="M76 74 Q120 56 164 74 L164 84 Q120 66 76 84Z" fill="${m[1]}"/>`+
  (t.centre!=='none'?`<g transform="translate(120 56)">${CENT[t.centre]}</g>`:'')+
  s.g.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="${t.gems[i]}" stroke="#fff" stroke-width="1.5"${live?` data-gem="${i}"`:''}/><circle cx="${x-2.2}" cy="${y-2.2}" r="2" fill="#fff" opacity=".8" pointer-events="none"/>`).join('');
}
const PAINT=['#e0405a','#f48fb1','#ff8a65','#ffcf4a','#fff176','#7ed37a','#3fc1c9','#64b5f6','#1f3a93','#b388eb','#fff6e0','#2b1640'];
const GEMS=['#e0405a','#f48fb1','#2ec4b6','#1f3a93','#7ed37a','#b388eb','#ffcf4a','#ffffff'];
const ADJ=['Sparkle','Moonlight','Rainbow','Sunset','Lotus','Starry','Rose','Ocean','Golden','Fairy'];
let mode='dress',draft=null,brush=PAINT[1];
function openStudio(m){
 mode=m;brush=m==='dress'?PAINT[1]:GEMS[0];
 draft=m==='dress'?{shape:'classic',c:{bodice:'#f48fb1',skirt:'#b388eb',hem:'#ffcf4a',belt:'#ffcf4a'},pat:null,pc:0,sp:false,adj:ADJ[Math.floor(Math.random()*ADJ.length)]}
  :{shape:'pointy',metal:'gold',gems:['#e0405a','#2ec4b6','#e0405a','#1f3a93','#1f3a93'],centre:'lotus',adj:ADJ[Math.floor(Math.random()*ADJ.length)]};
 $('room').hidden=true;$('studio').hidden=false;
 $('stitle').textContent=m==='dress'?'Dress Design Studio':'Tiara Design Studio';
 $('sdoll').setAttribute('viewBox',m==='dress'?'0 0 240 420':'58 6 124 150');
 $('stip').textContent=m==='dress'?'Make your very own dress! Pick a colour, then tap the dress to paint it.':'Make your very own tiara! Pick a gem colour, then tap the gems to change them.';
 chime([784,988,1175,1568]);drawStudio();
}
function drawStudio(){
 drawDoll($('sdoll'),{...outfit(),[mode==='dress'?'dress':'crown']:mode==='dress'?'__dd':'__dt'});
 const op=(k,v,on,inner)=>`<button class="op${on?' on':''}" type="button" data-k="${k}" data-v="${v}">${inner}</button>`;
 const nm=`The ${draft.adj} ${mode==='dress'?'Dress':'Tiara'}`;
 let h='';
 if(mode==='dress'){
  h+=`<div class="sec"><h3>1. Pick a shape</h3><div class="opts">${Object.entries(SHAPES).map(([k,s])=>op('shape',k,draft.shape===k,`<svg viewBox="20 150 200 250">${dressArt({...draft,shape:k})}</svg>${s.n}`)).join('')}</div></div>`;
  h+=`<div class="sec"><h3>2. Paint it</h3><p>Pick a colour, then tap the top, skirt, belt or hem.</p><div class="opts">${PAINT.map(c=>`<button class="sw${brush===c?' on':''}" type="button" data-brush="${c}" style="background:${c}" aria-label="Colour"></button>`).join('')}</div></div>`;
  h+=`<div class="sec"><h3>3. Add a pattern</h3><div class="opts">${op('pat','',!draft.pat,'None')}${Object.keys(PATS).map(t=>op('pat',t,draft.pat===t,`<svg viewBox="0 0 44 44">${patDef(t,draft.pc)}<rect width="44" height="44" rx="8" fill="${draft.c.skirt}"/><rect width="44" height="44" rx="8" fill="url(#pt_${t}_${draft.pc})"/></svg>${t[0].toUpperCase()+t.slice(1)}`)).join('')}</div>
   <div class="opts" style="margin-top:10px">${op('pc',0,draft.pc==0,'White pattern')}${op('pc',1,draft.pc==1,'Gold pattern')}</div></div>`;
  h+=`<div class="sec"><h3>4. Sparkles</h3><div class="opts">${op('sp',0,!draft.sp,'No sparkles')}${op('sp',1,draft.sp,'Sparkles!')}</div></div>`;
 } else {
  h+=`<div class="sec"><h3>1. Pick a shape</h3><div class="opts">${Object.entries(TSH).map(([k,s])=>op('shape',k,draft.shape===k,`<svg viewBox="70 8 100 80">${tiaraArt({...draft,shape:k})}</svg>${s.n}`)).join('')}</div></div>`;
  h+=`<div class="sec"><h3>2. Pick the metal</h3><div class="opts">${Object.entries(METALS).map(([k,m])=>op('metal',k,draft.metal===k,`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="${m[0]}" stroke="${m[1]}" stroke-width="4"/></svg>${m[2]}`)).join('')}</div></div>`;
  h+=`<div class="sec"><h3>3. Choose your gems</h3><p>Pick a gem colour, then tap the gems on the tiara.</p><div class="opts">${GEMS.map(c=>`<button class="sw${brush===c?' on':''}" type="button" data-brush="${c}" style="background:${c}" aria-label="Gem colour"></button>`).join('')}</div></div>`;
  h+=`<div class="sec"><h3>4. Middle jewel</h3><div class="opts">${Object.keys(CENT).map(k=>op('centre',k,draft.centre===k,k==='none'?'None':`<svg viewBox="-14 -14 28 28">${CENT[k]}</svg>${k[0].toUpperCase()+k.slice(1)}`)).join('')}</div></div>`;
 }
 h+=`<div class="sec"><h3>${mode==='dress'?5:5}. Give it a name</h3><div class="opts">${ADJ.map(a=>op('adj',a,draft.adj===a,a)).join('')}</div><div class="dname">${esc(nm)}</div></div>`;
 $('spanel').innerHTML=h;
}
$('spanel').onclick=e=>{
 const b=e.target.closest('[data-brush],[data-k]');if(!b)return;
 if(b.dataset.brush){brush=b.dataset.brush;chime([1175]);$('stip').textContent=mode==='dress'?'Now tap part of the dress to paint it!':'Now tap a gem on the tiara!'}
 else{const k=b.dataset.k,v=b.dataset.v;draft[k]=k==='pc'?+v:k==='sp'?v==='1':k==='pat'?(v||null):v;chime([1319,1760]);if(k==='adj')$('stip').textContent=`What a lovely name!`}
 drawStudio();
};
$('sdoll').onclick=e=>{
 const p=e.target.closest('[data-part]'),g=e.target.closest('[data-gem]');
 if(mode==='dress'&&p){draft.c[p.dataset.part]=brush}
 else if(mode==='tiara'&&g){draft.gems[+g.dataset.gem]=brush}
 else return;
 sparkle(e.clientX,e.clientY,8);chime([1568,2093],.12);drawStudio();
};
$('sSave').onclick=()=>{
 const id='c'+Date.now(),n=`The ${draft.adj} ${mode==='dress'?'Dress':'Tiara'}`;
 save.custom=[...(save.custom||[]),{id,cat:mode==='dress'?'dress':'crown',n,d:JSON.parse(JSON.stringify(draft))}];
 outfit()[mode==='dress'?'dress':'crown']=id;keep();
 coinRain(12);chime([784,988,1175,1568,1976]);
 $('studio').hidden=true;$('room').hidden=false;cat=mode==='dress'?'dress':'crown';
 drawDoll();drawWard();$('rtip').textContent=`${n} is in your wardrobe now. You designed it yourself!`;
};
$('sback').onclick=()=>{$('studio').hidden=true;$('room').hidden=false;drawDoll();drawWard();$('rtip').textContent='Come back and design something any time!'};
// ===== Livia, detailed (doll coordinates 240x420) =====
const LIVC={hair:'#f2cc66',hL:'#fff0a8',hD:'#c99a34',skin:'#fde4d2',skD:'#f0c4aa',skDD:'#d89a80',eye:'#3d86e0'};
const LIVDEF=`<linearGradient id="lvH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${LIVC.hL}"/><stop offset=".35" stop-color="${LIVC.hair}"/><stop offset="1" stop-color="${LIVC.hD}"/></linearGradient><linearGradient id="lvS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${LIVC.skD}"/><stop offset=".35" stop-color="${LIVC.skin}"/><stop offset=".7" stop-color="${LIVC.skin}"/><stop offset="1" stop-color="${LIVC.skD}"/></linearGradient><radialGradient id="lvI" cx=".45" cy=".4" r=".62"><stop offset="0" stop-color="#9ccaff"/><stop offset=".55" stop-color="${LIVC.eye}"/><stop offset="1" stop-color="#1c4a9a"/></radialGradient><radialGradient id="lvB" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff7a8a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a8a" stop-opacity="0"/></radialGradient>`;
const LIVP={
 hairBack:()=>`<path d="M72 98 Q70 26 120 24 Q170 26 168 98 L176 186 Q178 200 166 204 Q150 196 140 204 Q120 210 100 204 Q90 196 74 204 Q62 200 64 186Z" fill="url(#lvH)"/>
  <path d="M84 120 Q80 160 86 196 M98 130 Q96 166 100 200 M142 130 Q144 166 140 200 M156 120 Q160 160 154 196" stroke="${LIVC.hD}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M78 110 Q74 150 78 186 M162 110 Q166 150 162 186" stroke="${LIVC.hL}" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>
  ${[[72,198],[96,206],[144,206],[168,198]].map(([x,y])=>`<path d="M${x-6} ${y-14} q14 2 10 14 q-4 8 -12 2 q-3 -6 3 -7" stroke="${LIVC.hD}" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}`,
 legs:()=>`<path d="M100 338 Q98 370 102 398 L114 398 Q118 370 115 338Z" fill="url(#lvS)"/><path d="M125 338 Q122 370 126 398 L138 398 Q142 370 140 338Z" fill="url(#lvS)"/><path d="M103 368 q5 3 10 0 M128 368 q5 3 10 0" stroke="${LIVC.skDD}" stroke-width="1.2" fill="none" opacity=".5"/>`,
 arms:()=>`<path d="M88 176 Q60 230 64 280 Q66 290 76 288 Q76 244 100 204Z" fill="url(#lvS)"/><path d="M152 176 Q180 230 176 280 Q174 290 164 288 Q164 244 140 204Z" fill="url(#lvS)"/>
  <path d="M72 236 q6 4 12 2 M156 238 q6 2 12 -2" stroke="${LIVC.skDD}" stroke-width="1.2" fill="none" opacity=".45"/>
  <ellipse cx="70" cy="290" rx="9" ry="11" fill="${LIVC.skin}"/><ellipse cx="170" cy="290" rx="9" ry="11" fill="${LIVC.skin}"/><path d="M64 292 q4 6 10 4 M166 296 q6 2 10 -4" stroke="${LIVC.skDD}" stroke-width="1.2" fill="none" opacity=".6"/>`,
 neck:()=>`<path d="M108 128 L108 170 Q120 180 132 170 L132 128Z" fill="url(#lvS)"/><path d="M108 140 Q120 152 132 140" stroke="${LIVC.skDD}" stroke-width="1.5" fill="none" opacity=".4"/>`,
 head:()=>{const E=(cx,f)=>`<path d="M${cx-13} 107 Q${cx} 92 ${cx+13} 107 Q${cx} 118 ${cx-13} 107Z" fill="#fff"/><circle cx="${cx}" cy="106" r="9.5" fill="url(#lvI)"/><circle cx="${cx}" cy="106" r="9.5" fill="none" stroke="#163a7a" stroke-width="1.2"/><circle cx="${cx}" cy="106.5" r="4.6" fill="#101830"/><circle cx="${cx+(f?-3.5:3.5)}" cy="102.5" r="3" fill="#fff"/><circle cx="${cx+(f?2:-2)}" cy="110" r="1.4" fill="#fff"/><path d="M${cx-14} 106 Q${cx} 89 ${cx+14} 105" stroke="#3a2410" stroke-width="3" fill="none" stroke-linecap="round"/>${f?`<path d="M${cx-14} 106 l-5 -3 M${cx-12} 101 l-4 -5 M${cx-8} 97 l-2 -5" stroke="#3a2410" stroke-width="1.8" stroke-linecap="round"/>`:`<path d="M${cx+14} 105 l5 -3 M${cx+12} 100 l4 -5 M${cx+8} 96 l2 -5" stroke="#3a2410" stroke-width="1.8" stroke-linecap="round"/>`}<path d="M${cx-12} 98 Q${cx} 88 ${cx+12} 97" stroke="${LIVC.skDD}" stroke-width="1.1" fill="none" opacity=".4"/>`;
  return `<ellipse cx="120" cy="96" rx="44" ry="48" fill="url(#lvS)"/><path d="M80 112 Q86 136 120 146 Q154 136 160 112" stroke="${LIVC.skDD}" stroke-width="1.3" fill="none" opacity=".25"/>
  <g class="blink">${E(102,true)}${E(138,false)}</g>
  <path d="M90 93 Q102 87 113 92 M127 92 Q138 87 150 93" stroke="#c9a04a" stroke-width="2.8" fill="none" stroke-linecap="round"/>
  <path d="M120 112 Q117 121 115 124 Q120 127 125 124" stroke="${LIVC.skDD}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="92" cy="124" rx="11" ry="7" fill="url(#lvB)"/><ellipse cx="148" cy="124" rx="11" ry="7" fill="url(#lvB)"/>
  <path d="M106 130 Q120 142 134 130 Q127 138 120 138 Q113 138 106 130Z" fill="#d8405a"/><path d="M110 132 Q120 136 130 132 L128 134 Q120 137 112 134Z" fill="#fff"/><path d="M104 129 Q120 144 136 129" stroke="#b02a44" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <path d="M74 98 Q72 40 120 40 Q168 40 166 98 Q160 70 144 58 Q142 74 126 80 Q134 66 130 56 Q112 72 88 74 Q80 84 74 98Z" fill="url(#lvH)"/>
  <path d="M90 54 Q110 42 138 46 M84 70 Q96 56 112 52" stroke="${LIVC.hL}" stroke-width="3.4" fill="none" opacity=".75" stroke-linecap="round"/>
  <path d="M130 56 Q132 70 126 80 M144 58 Q152 74 162 86 M112 64 Q100 72 88 74" stroke="${LIVC.hD}" stroke-width="1.8" fill="none" opacity=".6"/>`}
};
// a simple gown in doll coords for the story drawings
const LIVGOWN=(c,c2)=>`<path d="M96 172 Q120 164 144 172 L150 226 Q174 300 182 382 Q120 392 58 382 Q66 300 90 226Z" fill="${c}"/><path d="M120 176 Q150 290 158 384 L182 382 Q174 300 150 226 L144 172Z" fill="${c2}" opacity=".55"/><path d="M90 226 Q120 240 150 226 L152 242 Q120 256 88 242Z" fill="#ffcf4a"/><circle cx="120" cy="244" r="6" fill="#e0405a"/>${[[96,300],[146,320],[110,360],[160,380],[80,380],[130,280]].map(([x,y])=>`<path d="M${x} ${y-5} l1.4 3.6 l3.6 1.4 l-3.6 1.4 l-1.4 3.6 l-1.4 -3.6 l-3.6 -1.4 l3.6 -1.4Z" fill="#fff" opacity=".9"/>`).join('')}<path d="M100 176 Q120 188 140 176" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/><ellipse cx="94" cy="184" rx="13" ry="14" fill="${c}"/><ellipse cx="146" cy="184" rx="13" ry="14" fill="${c}"/>`;
const LIVSYM=(id,c,c2)=>`<symbol id="${id}" viewBox="0 0 160 300"><defs>${LIVDEF.replace(/id="lv/g,`id="${id}lv`).replace(/#lv/g,`#${id}lv`)}</defs><g transform="translate(-8.8 5) scale(.74)">${(LIVP.hairBack()+`<path d="M104 382 q8 -8 16 0Z M120 382 q8 -8 16 0Z" fill="${c2}"/>`+LIVGOWN(c,c2)+LIVP.arms()+LIVP.neck()+LIVP.head()).replace(/url\(#lv/g,`url(#${id}lv`)}</g></symbol>`;

function drawDoll(el=$('doll'),w=outfit()){
 if(el&&el.id==='doll'){const d=w.dress&&document.getElementById('livP_'+w.dress)?'livP_'+w.dress:'livP_def';const PI=[];el.innerHTML=`<svg x="0" y="0" width="240" height="420" viewBox="-10 0 180 315" style="overflow:visible">${PI.length?paintBack(PI):''}${accSvg(true)}<use href="#${d}" width="160" height="300"/>${hairLayer(d.replace('livP_',''))}${accSvg(false)}${PI.length?`<g pointer-events="none">${paintLayer(null,null,PI,livPaintBody())}</g>`:''}</svg>`;try{$('toPaintL').classList.toggle('lock',!livPaintOn())}catch(e){}return}
 const j=w.jewel||[],SAT=x=>`<g filter="url(#satin)">${x}</g>`,SHN=x=>`<g filter="url(#shine)">${x}</g>`;
 el.innerHTML=`<defs>${LIVDEF}</defs>`+(w.wings?SAT(wa(w.wings)):'')+LIVP.hairBack()+LIVP.legs()+
  (w.shoes?SHN(wa(w.shoes)):'')+SAT(wa(w.dress||'linen'))+LIVP.arms()+
  (j.includes('bracelets')?SHN(wa('bracelets')):'')+LIVP.neck()+
  SHN(j.filter(x=>x!=='bracelets').map(x=>wa(x)).join(''))+LIVP.head()+
  (w.crown?SHN(wa(w.crown)):'');
}
function wearing(it){const w=outfit();return it.cat==='jewel'?w.jewel.includes(it.id):w[it.cat]===it.id}
function drawWard(){
 $('tabs').innerHTML=CATS.map(([k,n])=>`<button class="tab${k===cat?' on':''}" type="button" data-c="${k}">${n}</button>`).join('');
 const canMake=false,mk=null;
 if(cat==='hair'){const cur=(outfit().hair)||'gold';$('items').innerHTML=HAIRS.map(([k,n,c])=>`<button class="it hairit${cur===k?' wear':''}" type="button" data-hair="${k}"><svg viewBox="0 0 100 100"><path d="M50 12 C22 12 14 36 16 60 C18 80 10 88 6 94 C30 92 34 80 34 70 L66 70 C66 80 70 92 94 94 C90 88 82 80 84 60 C86 36 78 12 50 12Z" fill="${c}" stroke="rgba(0,0,0,.25)" stroke-width="3"/><circle cx="50" cy="46" r="20" fill="#f6d2b8"/></svg><span>${n}</span></button>`).join('');$('sws').innerHTML='';return}
 if(cat==='acc'){$('items').innerHTML=ACC.map(a=>{const own=accOwn(a),on=!!accWorn()[a.id],I=PARTIMG[a.id];return `<button class="it acc${on?' wear':''}${own?'':' lock'}${asking===a.id?' ask':''}" type="button" data-acc="${a.id}"><img src="${I?I.u:''}" alt=""><span>${esc(a.n)}</span>${own?'':a.item&&!a.item.price?`<span class="tag">Finish ${a.item.world?a.item.world+'\'s ':''}Level ${a.item.lv} to unlock</span>`:asking===a.id?'<span class="price">Tap again to buy</span>':`<span class="price"><span class="coin">★</span>${a.price}</span>`}</button>`}).join('');accControls();return}
 $('items').innerHTML=allItems().filter(it=>it.cat===cat&&document.getElementById('livP_'+it.id)).map(it=>{
  const own=owns(it);
  return `<button class="it${own&&wearing(it)?' wear':''}${own?'':' lock'}${asking===it.id?' ask':''}" type="button" data-id="${it.id}"><svg viewBox="0 0 160 300" style="overflow:visible"><use href="#livP_${it.id}" width="160" height="300"/></svg><span>${esc(it.n)}</span>${own?'':it.price?(asking===it.id?'<span class="price">Tap again to buy</span>':`<span class="price"><span class="coin">★</span>${it.price}</span>`):`<span class="tag">Finish ${it.world?it.world+'\'s ':''}Level ${it.lv} to unlock</span>`}</button>`}).join('')+
  (mk?`<button class="it make${canMake?'':' lock'}" type="button" data-make="${mk}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#2ec4b6"/><path d="M50 30 V70 M30 50 H70" stroke="#fff" stroke-width="10" stroke-linecap="round"/></svg><span>Design your own ${mk}</span>${canMake?'':'<span class="tag">Finish Level 1 to unlock</span>'}</button>`:'');
 accSel=null;$('sws').innerHTML=false?'<span style="font-size:30px" aria-label="Pick a colour">🎨</span> '+COLS.map(c=>`<button class="sw${(save.dcol||COLS[0])===c?' on':''}" type="button" data-col="${c}" style="background:${c}" aria-label="Colour"></button>`).join(''):'';
}
$('tabs').onclick=e=>{const b=e.target.closest('.tab');if(!b)return;cat=b.dataset.c;asking=null;chime([988]);drawWard()};
$('sws').onclick=e=>{const b=e.target.closest('.sw');if(!b)return;save.dcol=b.dataset.col;keep();chime([1175,1568]);drawDoll();drawWard();$('rtip').textContent='What a pretty colour!'};
$('items').onclick=e=>{
 const hb=e.target.closest('[data-hair]');if(hb){const w=outfit();w.hair=hb.dataset.hair;keep();chime([1319,1760]);const r=hb.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,10);const n=HAIRS.find(x=>x[0]===w.hair)[1];$('rtip').textContent=w.hair==='gold'?'Back to golden hair!':`Wow! ${n} hair!`;say(w.hair==='gold'?'Back to golden hair!':`Wow! ${n} hair!`,.9);drawDoll();drawWard();return}
 const ab=e.target.closest('[data-acc]');if(ab){accPick(ACC.find(a=>a.id===ab.dataset.acc),ab);return}
 const b=e.target.closest('.it');if(!b)return;
 if(b.dataset.make){if((save.lv||0)>=1)openStudio(b.dataset.make);else{b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);$('rtip').textContent='Finish Level 1 on the map to open the design studio!'}return}
 const it=allItems().find(x=>x.id===b.dataset.id),w=outfit();
 if(owns(it)){
  if(it.cat==='jewel'){w.jewel=wearing(it)?w.jewel.filter(x=>x!==it.id):[...w.jewel,it.id]}
  else if(wearing(it)&&it.cat!=='dress')w[it.cat]=null;
  else w[it.cat]=it.id;
  keep();asking=null;chime([1319,1760]);const r=b.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,8);
  $('rtip').textContent=wearing(it)?`You look beautiful in the ${it.n}!`:'Taken off. Try something else!';
  drawDoll();drawWard();return;
 }
 if(it.lv){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);$('rtip').textContent=`This is a special prize. Finish ${it.world?it.world+'\'s ':''}Level ${it.lv} to win it!`;return}
 if(save.coins<it.price){b.classList.remove('no');void b.offsetWidth;b.classList.add('no');chime([330,262],.1);$('rtip').textContent=`You have ${save.coins} coins. You need ${it.price-save.coins} more! Play a level to earn some.`;asking=null;drawWard();return}
 if(asking!==it.id){asking=it.id;chime([988,1175]);$('rtip').textContent=`The ${it.n} costs ${it.price} coins. Tap it again to buy it!`;drawWard();return}
 const before=save.coins||0;if(!spendCoins(it.price,40)){asking=null;drawWard();return}save.items=[...(save.items||[]),it.id];w[it.cat==='jewel'?'jewel':it.cat]=it.cat==='jewel'?[...w.jewel,it.id]:it.id;asking=null;
 chime([784,988,1175,1568,1976]);coinRain(8);const r=b.getBoundingClientRect();sparkle(r.left+r.width/2,r.top+r.height/2,16);
 $('rtip').textContent=`You bought it! You had ${before} coins. ${before} take away ${it.price} is ${before-it.price}.`;
 drawDoll();drawWard();
};
let EGROOM=null;
const SIROOM=`<rect width="400" height="500" fill="#fbe3ec"/><g fill="#f7cfe0">${[0,1,2,3,4,5].map(i=>`<rect x="${i*70}" y="0" width="30" height="380"/>`).join('')}</g><rect width="400" height="34" fill="#3b1f4a"/><rect y="34" width="400" height="8" fill="#ffcf4a"/>
 <g transform="translate(200 60)"><path d="M0 -20 V10" stroke="#ffcf4a" stroke-width="3"/><path d="M-60 20 Q0 56 60 20" stroke="#ffcf4a" stroke-width="5" fill="none"/><g fill="#fff6c8">${[-60,-30,0,30,60].map(d=>`<circle cx="${d}" cy="${Math.abs(d)==60?20:Math.abs(d)==30?32:36}" r="7"/>`).join('')}</g></g>
 <g transform="translate(40 120)"><ellipse cx="50" cy="90" rx="52" ry="80" fill="#ffcf4a"/><ellipse cx="50" cy="90" rx="42" ry="70" fill="#e6f0f7"/></g>
 <g transform="translate(270 140)"><rect width="110" height="240" rx="10" fill="#fff6f0" stroke="#ffcf4a" stroke-width="6"/><path d="M55 0 V240" stroke="#ffcf4a" stroke-width="4"/><circle cx="46" cy="120" r="5" fill="#ffcf4a"/><circle cx="64" cy="120" r="5" fill="#ffcf4a"/></g>
 <rect y="380" width="400" height="120" fill="#c98a4a"/><ellipse cx="200" cy="470" rx="150" ry="26" fill="#f48fb1"/><ellipse cx="200" cy="466" rx="132" ry="19" fill="#f7b6c8"/><ellipse cx="200" cy="466" rx="112" ry="13" fill="none" stroke="#ffcf4a" stroke-width="4" stroke-dasharray="10 7"/>`;
function openRoom(){PID++;['map','welcome','story','corner'].forEach(i=>$(i).hidden=true);$('room').hidden=false;asking=null;
 if(!EGROOM)EGROOM=$('roomBg').innerHTML;$('roomBg').innerHTML=world==='mermaid'?MROOM:world==='elven'?EROOM:world==='crystal'?CROOM:world==='greece'?GROOM:world==='spooky'?HROOM:world==='sissi'?SIROOM:EGROOM;
 const fresh=[...(save.items||[])].reverse().map(id=>allItems().find(x=>x.id===id)).find(it=>it&&!wearing(it));
 cat='dress';
 $('rtip').textContent=fresh?`${/'s |^The /.test(fresh.n)?fresh.n:'Your '+fresh.n} ${/s$/.test(fresh.n)?'are':'is'} here! Tap to put ${/s$/.test(fresh.n)?'them':'it'} on.`:'Tap a treasure to try it on!';
 drawDoll();drawWard();chime([784,988,1175]);
}
$('toRoom').onclick=()=>RON()?openDen():openRoom();
$('rback').onclick=openMap;
$('toPicsL').onclick=()=>openPics();
$('toSky').onclick=()=>{chime([988,1319]);openDen()};
$('toPalace').onclick=()=>{chime([988,1319]);openPalace()};
$('toSceneL').onclick=()=>{const b=$('toSceneL');if(!livPaintOn()){noFx(b);$('rtip').textContent='Finish Level 5 in Sissi\'s Palace Gardens to unlock the magic paints!';say('Finish level 5 in Sissi\'s palace gardens to unlock the magic paints!',.9);return}chime([988,1319]);accSel=null;openPaint({liv:1,scene:1})};
$('toPaintL').onclick=()=>{const b=$('toPaintL');if(!livPaintOn()){noFx(b);$('rtip').textContent='Finish Level 5 in Sissi\'s Palace Gardens to unlock the magic paints!';say('Finish level 5 in Sissi\'s palace gardens to unlock the magic paints!',.9);return}chime([988,1319]);accSel=null;openPaint({liv:1})};
$('mback').onclick=()=>{if(RON()){openWorlds();return}if(world!=='egypt'){openWorlds();return}$('map').hidden=true;$('welcome').hidden=false;ready=true;$('say').textContent=save.lv?"Thank you for finding Max, my clever girl! Shall we look at the map again?":"Ready for an adventure, my darling?";$('go').textContent='Open the map'};
