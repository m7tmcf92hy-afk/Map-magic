// ---------- Ronan's dinosaurs: drawn from parts so they can evolve and be customised ----------
let dgU=0;const DRAG=(x,y,k=1,sleep=false,col='#c8402f',o={})=>{const u='d'+(++dgU),L=shade(col,.22),Dk=shade(col,-.3),D=o.spikeCol||shade(col,-.48),H='#fff1d6',E=shade(col,-.6),LG=shade(col,-.14),W1=shade(col,.38),W2=shade(col,-.12),F1=shade(col,-.2),F2=shade(col,-.45);
 const sp=(pts,sz=12)=>pts.map(([px,py,a])=>`<path d="M${px-7} ${py+3} Q${px+Math.cos(a)*sz*.4-3} ${py+Math.sin(a)*sz*.6} ${px+Math.cos(a)*sz} ${py+Math.sin(a)*sz} Q${px+Math.cos(a)*sz*.4+5} ${py+Math.sin(a)*sz*.5} ${px+7} ${py+3}Z" fill="${D}"/>`).join('');
 const claws=(xs,yy)=>xs.map(cx=>`<path d="M${cx} ${yy} q2 7 -5 9 q3 -4 0 -9Z" fill="${H}" stroke="#c8a878" stroke-width="1"/>`).join('');
 return `<g transform="translate(${x} ${y}) scale(${k})">
 <defs><linearGradient id="dgBody${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L}"/><stop offset=".6" stop-color="${col}"/><stop offset="1" stop-color="${Dk}"/></linearGradient>
 <linearGradient id="dgWing${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${W1}"/><stop offset="1" stop-color="${W2}"/></linearGradient>
 <linearGradient id="dgFar${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${F1}"/><stop offset="1" stop-color="${F2}"/></linearGradient>
 <linearGradient id="dgBelly${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe6a0"/><stop offset="1" stop-color="#f2b25a"/></linearGradient>
 <linearGradient id="dgHorn${u}" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6e2"/><stop offset="1" stop-color="#c8a878"/></linearGradient></defs>
 <path d="M6 -28 L-34 -146 Q-92 -186 -156 -158 Q-144 -134 -150 -112 Q-122 -112 -110 -84 Q-84 -88 -72 -56 Q-46 -60 -30 -26Z" fill="url(#dgFar${u})"/>
 <path d="M6 -28 L-34 -146 M-34 -146 L-156 -158 M-34 -146 L-150 -112 M-34 -146 L-110 -84 M-34 -146 L-72 -56" stroke="${E}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
 <path d="M-98 -4 C-150 -8 -200 14 -238 48 C-250 58 -262 60 -266 54 C-246 48 -230 34 -214 24 C-180 8 -140 20 -96 40Z" fill="url(#dgBody${u})"/>
 <path d="M-236 46 L-284 32 L-268 54 L-282 76 L-244 60Z" fill="${D}"/>
 ${sp([[-128,-6,-1.8],[-160,-2,-1.9],[-190,8,-2.1],[-216,24,-2.3]],12)}
 <path d="M-98 20 C-106 -18 -40 -22 -32 14 C-28 34 -44 46 -50 54 L-44 64 L-84 66 L-80 54 C-96 46 -96 34 -98 20Z" fill="${LG}"/>
 ${claws([-82,-70,-58],64)}
 <path d="M-110 18 C-112 -14 -70 -34 -20 -38 C30 -42 72 -30 86 0 C94 30 60 58 -16 60 C-80 61 -108 46 -110 18Z" fill="url(#dgBody${u})"/>
 <path d="M-98 38 C-60 60 30 62 74 30 C70 48 40 61 -20 61 C-64 61 -92 52 -98 38Z" fill="url(#dgBelly${u})"/>
 <path d="M-70 50 q2 6 0 11 M-44 54 q2 4 0 7 M-18 55 q2 4 0 6 M8 54 q2 4 0 6 M34 50 q2 4 0 7 M56 42 q2 4 0 7" stroke="#d8944a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 ${o.pattern==="stripes"?`<g fill="${E}" opacity=".35">${[-90,-62,-34,-6,22,50].map(x=>`<path d="M${x} -36 l12 0 l-6 70 l-12 0Z"/>`).join("")}</g>`:o.pattern==="spots"?`<g fill="${E}" opacity=".35">${[[-80,-6,9],[-50,14,7],[-24,-14,10],[6,8,8],[34,-12,7]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}"/>`).join("")}</g>`:""}<g fill="${Dk}" opacity=".45"><circle cx="-60" cy="-10" r="4"/><circle cx="-40" cy="0" r="3"/><circle cx="-20" cy="-16" r="4"/><circle cx="0" cy="-2" r="3"/><circle cx="20" cy="-14" r="3.5"/><circle cx="-80" cy="6" r="3"/></g>
 ${sp([[-92,-20,-2],[-68,-32,-1.8],[-42,-37,-1.65],[-16,-38,-1.55],[10,-36,-1.45]],13)}
 <path d="M-80 22 C-86 -10 -26 -12 -22 22 C-20 40 -38 50 -42 56 L-36 64 L-70 66 L-66 56 C-80 46 -80 36 -80 22Z" fill="${col}"/>
 ${claws([-66,-56,-46],64)}
 <path d="M26 -26 L52 -150 L74 -200 Q10 -206 -54 -152 Q-34 -132 -40 -104 Q-8 -112 4 -80 Q26 -92 32 -58 Q42 -60 54 -16Z" fill="url(#dgWing${u})"/>
 <path d="M26 -26 L52 -150 L74 -200 M52 -150 L-54 -152 M52 -150 L-40 -104 M52 -150 L4 -80 M52 -150 L32 -58" stroke="${E}" stroke-width="4" stroke-linecap="round" fill="none"/>
 <path d="M52 -150 l-4 -14 l10 8Z M74 -200 l4 -10 l-10 4Z" fill="${H}"/>
 <path d="M28 -32 C60 -56 80 -86 104 -102 L138 -86 C120 -64 110 -20 88 24Z" fill="url(#dgBody${u})"/>
 <path d="M70 26 C90 -8 104 -52 126 -80 L138 -86 C120 -62 110 -20 88 24Z" fill="url(#dgBelly${u})"/>
 ${sp([[56,-38,-1.6],[72,-58,-1.4],[88,-80,-1.25],[104,-98,-1.1]],12)}
 ${o.wyvern?"":`<path d="M24 16 C42 2 70 14 64 40 L54 58 L62 66 L30 66 L34 56 L30 36Z" fill="${col}"/>
 ${claws([34,44,54],66)}`}
 <path d="M118 -96 L94 -110 L102 -96 L88 -90 L112 -84Z" fill="${D}"/>
 <path d="M128 -110 C114 -132 94 -142 74 -140 C94 -132 108 -120 116 -102Z" fill="url(#dgHorn${u})"/>
 <path d="M140 -114 C134 -140 118 -156 100 -160 C116 -144 126 -128 130 -110Z" fill="url(#dgHorn${u})"/>
 <path d="M110 -102 C118 -124 150 -126 172 -114 L214 -98 C224 -94 224 -80 212 -76 L176 -68 C156 -64 132 -66 120 -76 C108 -84 106 -94 110 -102Z" fill="url(#dgBody${u})"/>
 <path d="M146 -72 L210 -78 C206 -66 192 -60 172 -60 C158 -60 148 -64 146 -72Z" fill="${LG}"/>
 <path d="M150 -66 q-8 8 -14 8 q6 -6 6 -12Z" fill="${D}"/>
 <path d="M160 -72 Q186 -74 212 -80" stroke="${E}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 ${o.bigTeeth?`<g fill="#fff"><path d="M168 -74 l3 12 l4 -12Z"/><path d="M180 -75 l3 12 l4 -12Z"/><path d="M192 -77 l3 11 l4 -11Z"/><path d="M203 -79 l2 9 l3 -9Z"/></g>`:`<g fill="#fff"><path d="M190 -76 l2 6 l3 -6Z"/><path d="M200 -78 l2 5 l2 -5Z"/><path d="M180 -75 l2 6 l3 -6Z"/></g>`}
 <ellipse cx="208" cy="-90" rx="3.4" ry="2.4" fill="${E}"/>
 <path d="M138 -110 Q156 -120 176 -110" stroke="${D}" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${sleep?`<path d="M148 -98 q10 7 20 0" stroke="#3a0a08" stroke-width="3.5" fill="none" stroke-linecap="round"/><text x="200" y="-124" font-family="Nunito,sans-serif" font-weight="900" font-size="30" fill="#fff">Z z z</text>`:`${o.scary?`<ellipse cx="158" cy="-99" rx="10" ry="7" fill="#ffd34a" stroke="${E}" stroke-width="2"/><ellipse cx="159" cy="-99" rx="2.4" ry="6.5" fill="#c0392b"/><path d="M140 -114 L176 -104" stroke="${E}" stroke-width="7" stroke-linecap="round"/>`:`<g transform="translate(158 -99) scale(${o.baby?1.45:1}) translate(-158 99)"><ellipse cx="158" cy="-99" rx="10" ry="8.5" fill="#ffd34a" stroke="${E}" stroke-width="2"/><ellipse cx="159" cy="-99" rx="2.8" ry="7" fill="#1a0a08"/><circle cx="155" cy="-102" r="2.4" fill="#fff"/></g>`}${o.fire?`<path d="M212 -80 Q250 -100 290 -86 Q270 -84 296 -70 Q262 -66 280 -52 Q244 -60 212 -72Z" fill="#ff8a2a"/><path d="M212 -79 Q244 -92 270 -82 Q256 -78 272 -70 Q246 -68 212 -74Z" fill="#ffd34a"/><path d="M212 -78 Q230 -84 244 -78 Q232 -76 212 -76Z" fill="#fff6c0"/>`:o.nosmoke?"":`<path d="M216 -86 q16 -12 30 -6 q-6 -14 10 -20" stroke="#d8d0d0" stroke-width="7" fill="none" stroke-linecap="round" opacity=".55"/>`}`}
 </g>`};
function shade(h,f){const n=parseInt(h.slice(1),16),c=[n>>16,n>>8&255,n&255].map(x=>Math.max(0,Math.min(255,Math.round(f<0?x*(1+f):x+(255-x)*f))));return '#'+c.map(x=>x.toString(16).padStart(2,'0')).join('')}
const denWord=sp=>{const S=SPECIES[sp]||{},k=S.kind;return S.sea?'sea creature':S.rep?'reptile':k==='ptero'?'robot flyer':k==='quad'?'animal':k==='dragon'?'dragon':k==='figure'?'creature':'dino'};
const aWord=w=>(/^[aeiou]/i.test(w)?'an ':'a ')+w;
const SPECIES={
 emberblob1:{n:'Baby Ember Blob',kind:'quad',col:'#e8601a',size:0.65,imgOnly:1},
 emberblob2:{n:'Young Ember Blob',kind:'quad',col:'#e8601a',size:0.95,imgOnly:1},
 emberblob3:{n:'Giant Ember Blob',kind:'quad',col:'#e8601a',size:1.35,imgOnly:1},
 salamander1:{n:'Baby Fire Salamander',kind:'quad',col:'#e8601a',size:0.65,imgOnly:1},
 salamander2:{n:'Young Fire Salamander',kind:'quad',col:'#e8601a',size:0.95,imgOnly:1},
 salamander3:{n:'Giant Fire Salamander',kind:'quad',col:'#e8601a',size:1.35,imgOnly:1},
 magmacrab1:{n:'Baby Magma Crab',kind:'quad',col:'#e8601a',size:0.65,imgOnly:1},
 magmacrab2:{n:'Young Magma Crab',kind:'quad',col:'#e8601a',size:0.95,imgOnly:1},
 magmacrab3:{n:'Giant Magma Crab',kind:'quad',col:'#e8601a',size:1.35,imgOnly:1},
 rockbeast1:{n:'Baby Rock Beast',kind:'quad',col:'#e8601a',size:0.65,imgOnly:1},
 rockbeast2:{n:'Young Rock Beast',kind:'quad',col:'#e8601a',size:0.95,imgOnly:1},
 rockbeast3:{n:'Giant Rock Beast',kind:'quad',col:'#e8601a',size:1.35,imgOnly:1},
 firebat1:{n:'Baby Fire Bat',kind:'quad',col:'#e8601a',size:0.65,imgOnly:1},
 firebat2:{n:'Young Fire Bat',kind:'quad',col:'#e8601a',size:0.95,imgOnly:1},
 firebat3:{n:'Giant Fire Bat',kind:'quad',col:'#e8601a',size:1.35,imgOnly:1},
 spark:{n:'Spark',kind:'quad',col:'#e8601a',size:0.5,imgOnly:1},
 magmadragon:{n:'Magma Dragon',kind:'quad',col:'#e8601a',size:1.5,imgOnly:1},
 moth1:{n:'Baby Caterpillar',kind:'quad',col:'#5a8a2a',size:0.65,imgOnly:1},
 moth2:{n:'Big Caterpillar',kind:'quad',col:'#5a8a2a',size:0.95,imgOnly:1},
 moth3:{n:'Giant Moth',kind:'quad',col:'#5a8a2a',size:1.35,imgOnly:1},
 beetle1:{n:'Baby Beetle',kind:'quad',col:'#5a8a2a',size:0.65,imgOnly:1},
 beetle2:{n:'Young Beetle',kind:'quad',col:'#5a8a2a',size:0.95,imgOnly:1},
 beetle3:{n:'Giant Beetle',kind:'quad',col:'#5a8a2a',size:1.35,imgOnly:1},
 spider1:{n:'Baby Spider',kind:'quad',col:'#5a8a2a',size:0.65,imgOnly:1},
 spider2:{n:'Young Spider',kind:'quad',col:'#5a8a2a',size:0.95,imgOnly:1},
 spider3:{n:'Giant Spider',kind:'quad',col:'#5a8a2a',size:1.35,imgOnly:1},
 mantis1:{n:'Baby Mantis',kind:'quad',col:'#5a8a2a',size:0.65,imgOnly:1},
 mantis2:{n:'Young Mantis',kind:'quad',col:'#5a8a2a',size:0.95,imgOnly:1},
 mantis3:{n:'Giant Mantis',kind:'quad',col:'#5a8a2a',size:1.35,imgOnly:1},
 cockroach1:{n:'Baby Cockroach',kind:'quad',col:'#5a8a2a',size:0.65,imgOnly:1},
 cockroach2:{n:'Young Cockroach',kind:'quad',col:'#5a8a2a',size:0.95,imgOnly:1},
 cockroach3:{n:'Giant Cockroach',kind:'quad',col:'#5a8a2a',size:1.35,imgOnly:1},
 dot:{n:'Dot',kind:'quad',col:'#5a8a2a',size:0.5,imgOnly:1},
 bugqueen:{n:'Bug Queen',kind:'quad',col:'#5a8a2a',size:1.5,imgOnly:1},
 ghostraptor1:{n:'Baby Ghost Raptor',kind:'rex',col:'#4a7ad8',size:0.65,imgOnly:1},
 ghostraptor2:{n:'Young Ghost Raptor',kind:'rex',col:'#4a7ad8',size:0.95,imgOnly:1},
 ghostraptor3:{n:'Giant Ghost Raptor',kind:'rex',col:'#4a7ad8',size:1.35,imgOnly:1},
 bonetrike1:{n:'Baby Bone Trike',kind:'quad',col:'#3ab84a',size:0.65,imgOnly:1},
 bonetrike2:{n:'Young Bone Trike',kind:'quad',col:'#3ab84a',size:0.95,imgOnly:1},
 bonetrike3:{n:'Giant Bone Trike',kind:'quad',col:'#3ab84a',size:1.35,imgOnly:1},
 longneck1:{n:'Baby Long-neck',kind:'quad',col:'#9a7ad8',size:0.65,imgOnly:1},
 longneck2:{n:'Young Long-neck',kind:'quad',col:'#9a7ad8',size:0.95,imgOnly:1},
 longneck3:{n:'Giant Long-neck',kind:'quad',col:'#9a7ad8',size:1.35,imgOnly:1},
 spookstego1:{n:'Baby Spooky Stego',kind:'quad',col:'#2ab8a0',size:0.65,imgOnly:1},
 spookstego2:{n:'Young Spooky Stego',kind:'quad',col:'#2ab8a0',size:0.95,imgOnly:1},
 spookstego3:{n:'Giant Spooky Stego',kind:'quad',col:'#2ab8a0',size:1.35,imgOnly:1},
 ghostptero1:{n:'Baby Ghost Ptero',kind:'quad',col:'#5a8ae8',size:0.65,imgOnly:1},
 ghostptero2:{n:'Young Ghost Ptero',kind:'quad',col:'#5a8ae8',size:0.95,imgOnly:1},
 ghostptero3:{n:'Giant Ghost Ptero',kind:'quad',col:'#5a8ae8',size:1.35,imgOnly:1},
 boo:{n:'Boo',kind:'quad',col:'#5a8ae8',size:0.5,imgOnly:1},
 boneking:{n:'Bone King',kind:'rex',col:'#c8d8a8',size:1.5,imgOnly:1},
 bottlebug1:{n:'Baby Bottle Bug',kind:'quad',col:'#3ab8e8',size:0.65,imgOnly:1},
 bottlebug2:{n:'Young Bottle Bug',kind:'quad',col:'#3ab8e8',size:0.95,imgOnly:1},
 bottlebug3:{n:'Giant Bottle Bug',kind:'quad',col:'#3ab8e8',size:1.35,imgOnly:1},
 cancrab1:{n:'Baby Can Crab',kind:'quad',col:'#c8c8d0',size:0.65,imgOnly:1},
 cancrab2:{n:'Young Can Crab',kind:'quad',col:'#c8c8d0',size:0.95,imgOnly:1},
 cancrab3:{n:'Giant Can Crab',kind:'quad',col:'#c8c8d0',size:1.35,imgOnly:1},
 tyreworm1:{n:'Baby Tyre Worm',kind:'quad',col:'#3a3a3a',size:0.65,imgOnly:1},
 tyreworm2:{n:'Young Tyre Worm',kind:'quad',col:'#3a3a3a',size:0.95,imgOnly:1},
 tyreworm3:{n:'Giant Tyre Worm',kind:'quad',col:'#3a3a3a',size:1.35,imgOnly:1},
 binbeast1:{n:'Baby Bin Beast',kind:'quad',col:'#6a8a2a',size:0.65,imgOnly:1},
 binbeast2:{n:'Young Bin Beast',kind:'quad',col:'#6a8a2a',size:0.95,imgOnly:1},
 binbeast3:{n:'Giant Bin Beast',kind:'quad',col:'#6a8a2a',size:1.35,imgOnly:1},
 scraprobot1:{n:'Baby Scrap Robot',kind:'quad',col:'#c86a2a',size:0.65,imgOnly:1},
 scraprobot2:{n:'Young Scrap Robot',kind:'quad',col:'#c86a2a',size:0.95,imgOnly:1},
 scraprobot3:{n:'Giant Scrap Robot',kind:'quad',col:'#c86a2a',size:1.35,imgOnly:1},
 tinny:{n:'Tinny',kind:'quad',col:'#c8c8d0',size:0.5,imgOnly:1},
 junkgolem:{n:'Junk Golem',kind:'rex',col:'#a86a3a',size:1.5,imgOnly:1},
 glowcap1:{n:'Baby Glowcap',kind:'quad',col:'#3ac8d0',size:0.65,imgOnly:1},
 glowcap2:{n:'Young Glowcap',kind:'quad',col:'#3ac8d0',size:0.95,imgOnly:1},
 glowcap3:{n:'Giant Glowcap',kind:'quad',col:'#3ac8d0',size:1.35,imgOnly:1},
 puffball1:{n:'Baby Puffball',kind:'quad',col:'#c89a6a',size:0.65,imgOnly:1},
 puffball2:{n:'Young Puffball',kind:'quad',col:'#c89a6a',size:0.95,imgOnly:1},
 puffball3:{n:'Giant Puffball',kind:'quad',col:'#c89a6a',size:1.35,imgOnly:1},
 slimemould1:{n:'Baby Slime Mould',kind:'quad',col:'#f0c020',size:0.65,imgOnly:1},
 slimemould2:{n:'Young Slime Mould',kind:'quad',col:'#f0c020',size:0.95,imgOnly:1},
 slimemould3:{n:'Giant Slime Mould',kind:'quad',col:'#f0c020',size:1.35,imgOnly:1},
 stinkhorn1:{n:'Baby Stinkhorn',kind:'quad',col:'#d8c090',size:0.65,imgOnly:1},
 stinkhorn2:{n:'Young Stinkhorn',kind:'quad',col:'#d8c090',size:0.95,imgOnly:1},
 stinkhorn3:{n:'Giant Stinkhorn',kind:'quad',col:'#d8c090',size:1.35,imgOnly:1},
 shelfmonster1:{n:'Baby Shelf Monster',kind:'quad',col:'#c8702a',size:0.65,imgOnly:1},
 shelfmonster2:{n:'Young Shelf Monster',kind:'quad',col:'#c8702a',size:0.95,imgOnly:1},
 shelfmonster3:{n:'Giant Shelf Monster',kind:'quad',col:'#c8702a',size:1.35,imgOnly:1},
 fgpip:{n:'Pip',kind:'quad',col:'#3ac8d0',size:0.5,imgOnly:1},
 toadstoolgiant:{n:'Toadstool Giant',kind:'rex',col:'#c8302a',size:1.5,imgOnly:1},
 spottedhyena1:{n:'Spotted Hyena Pup',kind:'quad',col:'#d8a040',size:0.65,imgOnly:1},
 spottedhyena2:{n:'Young Spotted Hyena',kind:'quad',col:'#d8a040',size:0.95,imgOnly:1},
 spottedhyena3:{n:'Grown-up Spotted Hyena',kind:'quad',col:'#d8a040',size:1.35,imgOnly:1},
 aardwolf1:{n:'Aardwolf Pup',kind:'quad',col:'#e0b040',size:0.65,imgOnly:1},
 aardwolf2:{n:'Young Aardwolf',kind:'quad',col:'#e0b040',size:0.95,imgOnly:1},
 aardwolf3:{n:'Grown-up Aardwolf',kind:'quad',col:'#e0b040',size:1.35,imgOnly:1},
 stripedhyena1:{n:'Striped Hyena Pup',kind:'quad',col:'#a8a090',size:0.65,imgOnly:1},
 stripedhyena2:{n:'Young Striped Hyena',kind:'quad',col:'#a8a090',size:0.95,imgOnly:1},
 stripedhyena3:{n:'Grown-up Striped Hyena',kind:'quad',col:'#a8a090',size:1.35,imgOnly:1},
 brownhyena1:{n:'Brown Hyena Pup',kind:'quad',col:'#7a4a2a',size:0.65,imgOnly:1},
 brownhyena2:{n:'Young Brown Hyena',kind:'quad',col:'#7a4a2a',size:0.95,imgOnly:1},
 brownhyena3:{n:'Grown-up Brown Hyena',kind:'quad',col:'#7a4a2a',size:1.35,imgOnly:1},
 cavehyena1:{n:'Cave Hyena Pup',kind:'quad',col:'#c89040',size:0.65,imgOnly:1},
 cavehyena2:{n:'Young Cave Hyena',kind:'quad',col:'#c89040',size:0.95,imgOnly:1},
 cavehyena3:{n:'Grown-up Cave Hyena',kind:'quad',col:'#c89040',size:1.35,imgOnly:1},
 hydusty:{n:'Dusty',kind:'quad',col:'#d8b070',size:0.5,imgOnly:1},
 hyenaqueen:{n:'Hyena Queen',kind:'quad',col:'#d8a040',size:1.5,imgOnly:1},
 megantereon1:{n:'Megantereon Kitten',kind:'quad',col:'#e0b060',size:0.65,imgOnly:1},
 megantereon2:{n:'Young Megantereon',kind:'quad',col:'#e0b060',size:0.95,imgOnly:1},
 megantereon3:{n:'Grown-up Megantereon',kind:'quad',col:'#e0b060',size:1.35,imgOnly:1},
 scimitarcat1:{n:'Scimitar Cat Kitten',kind:'quad',col:'#d8a050',size:0.65,imgOnly:1},
 scimitarcat2:{n:'Young Scimitar Cat',kind:'quad',col:'#d8a050',size:0.95,imgOnly:1},
 scimitarcat3:{n:'Grown-up Scimitar Cat',kind:'quad',col:'#d8a050',size:1.35,imgOnly:1},
 xenosmilus1:{n:'Xenosmilus Kitten',kind:'quad',col:'#d09040',size:0.65,imgOnly:1},
 xenosmilus2:{n:'Young Xenosmilus',kind:'quad',col:'#d09040',size:0.95,imgOnly:1},
 xenosmilus3:{n:'Grown-up Xenosmilus',kind:'quad',col:'#d09040',size:1.35,imgOnly:1},
 pouchsabre1:{n:'Pouch Sabre Kitten',kind:'quad',col:'#b8743a',size:0.65,imgOnly:1},
 pouchsabre2:{n:'Young Pouch Sabre',kind:'quad',col:'#b8743a',size:0.95,imgOnly:1},
 pouchsabre3:{n:'Grown-up Pouch Sabre',kind:'quad',col:'#b8743a',size:1.35,imgOnly:1},
 barbourofelis1:{n:'Barbourofelis Kitten',kind:'quad',col:'#7a4a2a',size:0.65,imgOnly:1},
 barbourofelis2:{n:'Young Barbourofelis',kind:'quad',col:'#7a4a2a',size:0.95,imgOnly:1},
 barbourofelis3:{n:'Grown-up Barbourofelis',kind:'quad',col:'#7a4a2a',size:1.35,imgOnly:1},
 sbpebble:{n:'Pebble',kind:'quad',col:'#b8743a',size:0.5,imgOnly:1},
 sabreking:{n:'Sabre King',kind:'quad',col:'#e8eef4',size:1.5,imgOnly:1},
 orangutan1:{n:'Baby Orangutan',kind:'quad',col:'#d8701a',size:0.65,imgOnly:1},
 orangutan2:{n:'Young Orangutan',kind:'quad',col:'#d8701a',size:0.95,imgOnly:1},
 orangutan3:{n:'Grown-up Orangutan',kind:'quad',col:'#d8701a',size:1.35,imgOnly:1},
 gibbon1:{n:'Baby Gibbon',kind:'quad',col:'#d8a050',size:0.65,imgOnly:1},
 gibbon2:{n:'Young Gibbon',kind:'quad',col:'#d8a050',size:0.95,imgOnly:1},
 gibbon3:{n:'Grown-up Gibbon',kind:'quad',col:'#d8a050',size:1.35,imgOnly:1},
 proboscis1:{n:'Baby Proboscis Monkey',kind:'quad',col:'#d88a4a',size:0.65,imgOnly:1},
 proboscis2:{n:'Young Proboscis Monkey',kind:'quad',col:'#d88a4a',size:0.95,imgOnly:1},
 proboscis3:{n:'Grown-up Proboscis Monkey',kind:'quad',col:'#d88a4a',size:1.35,imgOnly:1},
 slowloris1:{n:'Baby Slow Loris',kind:'quad',col:'#a08a6a',size:0.65,imgOnly:1},
 slowloris2:{n:'Young Slow Loris',kind:'quad',col:'#a08a6a',size:0.95,imgOnly:1},
 slowloris3:{n:'Grown-up Slow Loris',kind:'quad',col:'#a08a6a',size:1.35,imgOnly:1},
 sumatran1:{n:'Baby Sumatran Orangutan',kind:'quad',col:'#c8601a',size:0.65,imgOnly:1},
 sumatran2:{n:'Young Sumatran Orangutan',kind:'quad',col:'#c8601a',size:0.95,imgOnly:1},
 sumatran3:{n:'Grown-up Sumatran Orangutan',kind:'quad',col:'#c8601a',size:1.35,imgOnly:1},
 ogpeep:{n:'Peep',kind:'quad',col:'#a08060',size:0.5,imgOnly:1},
 raja:{n:'Raja',kind:'quad',col:'#c8601a',size:1.5,imgOnly:1},
 viperfish1:{n:'Baby Viperfish',kind:'quad',col:'#2a5aa8',size:0.65,imgOnly:1,sea:1},
 viperfish2:{n:'Young Viperfish',kind:'quad',col:'#2a5aa8',size:0.95,imgOnly:1,sea:1},
 viperfish3:{n:'Giant Viperfish',kind:'quad',col:'#2a5aa8',size:1.35,imgOnly:1,sea:1},
 gulpereel1:{n:'Baby Gulper Eel',kind:'quad',col:'#4a2a7a',size:0.65,imgOnly:1,sea:1},
 gulpereel2:{n:'Young Gulper Eel',kind:'quad',col:'#4a2a7a',size:0.95,imgOnly:1,sea:1},
 gulpereel3:{n:'Giant Gulper Eel',kind:'quad',col:'#4a2a7a',size:1.35,imgOnly:1,sea:1},
 seaspider1:{n:'Baby Sea Spider',kind:'quad',col:'#e8b880',size:0.65,imgOnly:1,sea:1},
 seaspider2:{n:'Young Sea Spider',kind:'quad',col:'#e8b880',size:0.95,imgOnly:1,sea:1},
 seaspider3:{n:'Giant Sea Spider',kind:'quad',col:'#e8b880',size:1.35,imgOnly:1,sea:1},
 goblinshark1:{n:'Baby Goblin Shark',kind:'quad',col:'#e0a8b8',size:0.65,imgOnly:1,sea:1},
 goblinshark2:{n:'Young Goblin Shark',kind:'quad',col:'#e0a8b8',size:0.95,imgOnly:1,sea:1},
 goblinshark3:{n:'Giant Goblin Shark',kind:'quad',col:'#e0a8b8',size:1.35,imgOnly:1,sea:1},
 colossalsquid1:{n:'Baby Colossal Squid',kind:'quad',col:'#c8303a',size:0.65,imgOnly:1,sea:1},
 colossalsquid2:{n:'Young Colossal Squid',kind:'quad',col:'#c8303a',size:0.95,imgOnly:1,sea:1},
 colossalsquid3:{n:'Giant Colossal Squid',kind:'quad',col:'#c8303a',size:1.35,imgOnly:1,sea:1},
 dsglim:{n:'Glim',kind:'quad',col:'#f080c0',size:0.5,imgOnly:1,sea:1},
 trenchbeast:{n:'Trench Beast',kind:'rex',col:'#2a4aa8',size:1.5,imgOnly:1,sea:1},
 dungbeetle1:{n:'Baby Dung Beetle',kind:'quad',col:'#8a7a2a',size:0.65,imgOnly:1},
 dungbeetle2:{n:'Young Dung Beetle',kind:'quad',col:'#8a7a2a',size:0.95,imgOnly:1},
 dungbeetle3:{n:'Giant Dung Beetle',kind:'quad',col:'#8a7a2a',size:1.35,imgOnly:1},
 burptoad1:{n:'Baby Burp Toad',kind:'quad',col:'#8a7a2a',size:0.65,imgOnly:1},
 burptoad2:{n:'Young Burp Toad',kind:'quad',col:'#8a7a2a',size:0.95,imgOnly:1},
 burptoad3:{n:'Giant Burp Toad',kind:'quad',col:'#8a7a2a',size:1.35,imgOnly:1},
 buzzfly1:{n:'Baby Buzz Fly',kind:'quad',col:'#8a7a2a',size:0.65,imgOnly:1},
 buzzfly2:{n:'Young Buzz Fly',kind:'quad',col:'#8a7a2a',size:0.95,imgOnly:1},
 buzzfly3:{n:'Giant Buzz Fly',kind:'quad',col:'#8a7a2a',size:1.35,imgOnly:1},
 pongcloud1:{n:'Baby Pong Cloud',kind:'quad',col:'#8a7a2a',size:0.65,imgOnly:1},
 pongcloud2:{n:'Young Pong Cloud',kind:'quad',col:'#8a7a2a',size:0.95,imgOnly:1},
 pongcloud3:{n:'Giant Pong Cloud',kind:'quad',col:'#8a7a2a',size:1.35,imgOnly:1},
 bogtroll1:{n:'Baby Bog Troll',kind:'quad',col:'#8a7a2a',size:0.65,imgOnly:1},
 bogtroll2:{n:'Young Bog Troll',kind:'quad',col:'#8a7a2a',size:0.95,imgOnly:1},
 bogtroll3:{n:'Giant Bog Troll',kind:'quad',col:'#8a7a2a',size:1.35,imgOnly:1},
 rolly:{n:'Rolly',kind:'quad',col:'#8a7a2a',size:0.5,imgOnly:1},
 kingstink:{n:'King Stinkbottom',kind:'quad',col:'#8a7a2a',size:1.5,imgOnly:1},
 blobbo4:{n:'Ultra Blobbo',kind:'quad',col:'#6ad830',size:1.5,imgOnly:1},
 bubbler4:{n:'Ultra Bubbler',kind:'quad',col:'#6ad830',size:1.5,imgOnly:1},
 oozeworm4:{n:'Ultra Ooze Worm',kind:'quad',col:'#6ad830',size:1.5,imgOnly:1},
 sludge4:{n:'Ultra Sludge',kind:'quad',col:'#6ad830',size:1.5,imgOnly:1},
 mudmonster4:{n:'Ultra Mud Monster',kind:'quad',col:'#6ad830',size:1.5,imgOnly:1},
 blobbo1:{n:'Baby Blobbo',kind:'quad',col:'#6ad830',size:0.65,imgOnly:1},
 blobbo2:{n:'Young Blobbo',kind:'quad',col:'#6ad830',size:0.95,imgOnly:1},
 blobbo3:{n:'Giant Blobbo',kind:'quad',col:'#6ad830',size:1.35,imgOnly:1},
 bubbler1:{n:'Baby Bubbler',kind:'quad',col:'#6ad830',size:0.65,imgOnly:1},
 bubbler2:{n:'Young Bubbler',kind:'quad',col:'#6ad830',size:0.95,imgOnly:1},
 bubbler3:{n:'Giant Bubbler',kind:'quad',col:'#6ad830',size:1.35,imgOnly:1},
 oozeworm1:{n:'Baby Ooze Worm',kind:'quad',col:'#6ad830',size:0.65,imgOnly:1},
 oozeworm2:{n:'Young Ooze Worm',kind:'quad',col:'#6ad830',size:0.95,imgOnly:1},
 oozeworm3:{n:'Giant Ooze Worm',kind:'quad',col:'#6ad830',size:1.35,imgOnly:1},
 sludge1:{n:'Baby Sludge',kind:'quad',col:'#6ad830',size:0.65,imgOnly:1},
 sludge2:{n:'Young Sludge',kind:'quad',col:'#6ad830',size:0.95,imgOnly:1},
 sludge3:{n:'Giant Sludge',kind:'quad',col:'#6ad830',size:1.35,imgOnly:1},
 mudmonster1:{n:'Baby Mud Monster',kind:'quad',col:'#6ad830',size:0.65,imgOnly:1},
 mudmonster2:{n:'Young Mud Monster',kind:'quad',col:'#6ad830',size:0.95,imgOnly:1},
 mudmonster3:{n:'Giant Mud Monster',kind:'quad',col:'#6ad830',size:1.35,imgOnly:1},
 splodge:{n:'Splodge',kind:'quad',col:'#6ad830',size:0.5,imgOnly:1},
 slimeking:{n:'Slime King',kind:'quad',col:'#6ad830',size:1.5,imgOnly:1},
 glitchrex4:{n:'Ultra Glitch Rex',kind:'rex',col:'#5a9a6a',size:1.5,imgOnly:1},
 fogrex4:{n:'Ultra Fog Rex',kind:'rex',col:'#5a9a6a',size:1.5,imgOnly:1},
 twinrex4:{n:'Ultra Twin-Jaw Rex',kind:'rex',col:'#5a9a6a',size:1.5,imgOnly:1},
 lavarex4:{n:'Ultra Lava Rex',kind:'rex',col:'#5a9a6a',size:1.5,imgOnly:1},
 eseal1:{n:'Elephant seal pup',kind:'quad',col:'#9a9aa0',size:.7,imgOnly:1,sea:1},
 eseal2:{n:'Young elephant seal',kind:'quad',col:'#8a8078',size:1.0,imgOnly:1,sea:1},
 eseal3:{n:'Beach-master seal',kind:'quad',col:'#7a6a60',size:1.35,imgOnly:1,sea:1},
 glitchrex1:{n:'Baby Glitch Rex',kind:'rex',col:'#5a9a6a',size:0.7,imgOnly:1},
 glitchrex2:{n:'Young Glitch Rex',kind:'rex',col:'#5a9a6a',size:1.0,imgOnly:1},
 glitchrex3:{n:'Mighty Glitch Rex',kind:'rex',col:'#5a9a6a',size:1.35,imgOnly:1},
 fogrex1:{n:'Baby Fog Rex',kind:'rex',col:'#5a9a6a',size:0.7,imgOnly:1},
 fogrex2:{n:'Young Fog Rex',kind:'rex',col:'#5a9a6a',size:1.0,imgOnly:1},
 fogrex3:{n:'Mighty Fog Rex',kind:'rex',col:'#5a9a6a',size:1.35,imgOnly:1},
 twinrex1:{n:'Baby Twin-Jaw Rex',kind:'rex',col:'#5a9a6a',size:0.7,imgOnly:1},
 twinrex2:{n:'Young Twin-Jaw Rex',kind:'rex',col:'#5a9a6a',size:1.0,imgOnly:1},
 twinrex3:{n:'Mighty Twin-Jaw Rex',kind:'rex',col:'#5a9a6a',size:1.35,imgOnly:1},
 lavarex1:{n:'Baby Lava Rex',kind:'rex',col:'#5a9a6a',size:0.7,imgOnly:1},
 lavarex2:{n:'Young Lava Rex',kind:'rex',col:'#5a9a6a',size:1.0,imgOnly:1},
 lavarex3:{n:'Mighty Lava Rex',kind:'rex',col:'#5a9a6a',size:1.35,imgOnly:1},
 zap:{n:'Zap',kind:'rex',col:'#5a9a6a',size:0.6,imgOnly:1},
 chimera1:{n:'Chimera cub',kind:'quad',col:'#c88a2a',size:.7,imgOnly:1},
 chimera2:{n:'Young Chimera',kind:'quad',col:'#c88a2a',size:1.0,imgOnly:1},
 chimera3:{n:'Mighty Chimera',kind:'quad',col:'#c88a2a',size:1.35,imgOnly:1},
 minotaur1:{n:'Baby Minotaur',kind:'rex',col:'#a8743a',size:0.75,imgOnly:1},
 minotaur2:{n:'Young Minotaur',kind:'rex',col:'#a8743a',size:1.0,imgOnly:1},
 minotaur3:{n:'Mighty Minotaur',kind:'rex',col:'#a8743a',size:1.3,imgOnly:1},
 griffin1:{n:'Griffin chick',kind:'quad',col:'#a8743a',size:0.6,imgOnly:1},
 griffin2:{n:'Young Griffin',kind:'quad',col:'#a8743a',size:0.95,imgOnly:1},
 griffin3:{n:'Griffin',kind:'quad',col:'#a8743a',size:1.3,imgOnly:1},
 phoenix1:{n:'Ember chick',kind:'quad',col:'#a8743a',size:0.55,imgOnly:1},
 phoenix2:{n:'Young Phoenix',kind:'quad',col:'#a8743a',size:0.9,imgOnly:1},
 phoenix3:{n:'Phoenix',kind:'quad',col:'#a8743a',size:1.3,imgOnly:1},
 cerberus1:{n:'Cerberus puppy',kind:'quad',col:'#a8743a',size:0.65,imgOnly:1},
 cerberus2:{n:'Young Cerberus',kind:'quad',col:'#a8743a',size:0.95,imgOnly:1},
 cerberus3:{n:'Cerberus',kind:'quad',col:'#a8743a',size:1.25,imgOnly:1},
 kraken1:{n:'Little Kraken',kind:'quad',col:'#a8743a',size:0.6,imgOnly:1,sea:1},
 kraken2:{n:'Young Kraken',kind:'quad',col:'#a8743a',size:0.95,imgOnly:1,sea:1},
 kraken3:{n:'Kraken',kind:'quad',col:'#a8743a',size:1.35,imgOnly:1,sea:1},
 cyclops:{n:'Cyclops',kind:'rex',col:'#a8743a',size:1.3,imgOnly:1},
 rumble1:{n:'Baby Rumble',kind:'rex',col:'#3a8a7a',size:0.7,imgOnly:1},
 rumble2:{n:'Young Rumble',kind:'rex',col:'#3a8a7a',size:0.95,imgOnly:1},
 rumble3:{n:'Rumble',kind:'rex',col:'#3a8a7a',size:1.2,imgOnly:1},
 rumble4:{n:'Mega Rumble',kind:'rex',col:'#3a8a7a',size:1.4,imgOnly:1},
 glowmoth1:{n:'Glow caterpillar',kind:'quad',col:'#3a8a7a',size:0.6,imgOnly:1},
 glowmoth2:{n:'Young Glowmoth',kind:'quad',col:'#3a8a7a',size:0.85,imgOnly:1},
 glowmoth3:{n:'Glowmoth',kind:'quad',col:'#3a8a7a',size:1.2,imgOnly:1},
 krabbor1:{n:'Little crab',kind:'quad',col:'#3a8a7a',size:0.55,imgOnly:1},
 krabbor2:{n:'Big crab',kind:'quad',col:'#3a8a7a',size:0.9,imgOnly:1},
 krabbor3:{n:'Krabbor',kind:'quad',col:'#3a8a7a',size:1.2,imgOnly:1},
 kongo1:{n:'Baby Kongo',kind:'rex',col:'#3a8a7a',size:0.7,imgOnly:1},
 kongo2:{n:'Young Kongo',kind:'rex',col:'#3a8a7a',size:1.0,imgOnly:1},
 kongo3:{n:'Kongo',kind:'rex',col:'#3a8a7a',size:1.3,imgOnly:1},
 hydra1:{n:'Little Hydra',kind:'quad',col:'#3a8a7a',size:0.8,imgOnly:1},
 hydra2:{n:'Two-headed Hydra',kind:'quad',col:'#3a8a7a',size:1.05,imgOnly:1},
 hydra3:{n:'Three-headed Hydra',kind:'quad',col:'#3a8a7a',size:1.35,imgOnly:1},
 mammoth1:{n:'Baby mammoth',kind:'quad',col:'#a8603a',size:0.7,imgOnly:1},
 mammoth2:{n:'Young mammoth',kind:'quad',col:'#a8603a',size:0.9,imgOnly:1},
 mammoth3:{n:'Woolly mammoth',kind:'quad',col:'#8a4a2a',size:1.2,imgOnly:1},
 mammoth4:{n:'Columbian mammoth',kind:'quad',col:'#8a7a6a',size:1.25,imgOnly:1},
 sloth1:{n:'Ground sloth',kind:'quad',col:'#c8a06a',size:0.7,imgOnly:1},
 sloth2:{n:'Paramylodon',kind:'quad',col:'#7a5034',size:0.9,imgOnly:1},
 sloth3:{n:'Megalonyx',kind:'quad',col:'#a8603a',size:1.1,imgOnly:1},
 sloth4:{n:'Megatherium',kind:'quad',col:'#6a4430',size:1.35,imgOnly:1},
 wombat1:{n:'Wombat',kind:'quad',col:'#a87a50',size:0.55,imgOnly:1},
 wombat2:{n:'Zygomaturus',kind:'quad',col:'#8a6a50',size:0.85,imgOnly:1},
 wombat3:{n:'Palorchestes',kind:'quad',col:'#b06a3a',size:1.05,imgOnly:1},
 wombat4:{n:'Diprotodon',kind:'quad',col:'#6a5040',size:1.25,imgOnly:1},
 sabre1:{n:'Sabre-tooth kitten',kind:'quad',col:'#e0a850',size:0.55,imgOnly:1},
 sabre2:{n:'Cave lion',kind:'quad',col:'#d8a050',size:0.9,imgOnly:1},
 sabre3:{n:'Smilodon',kind:'quad',col:'#d8a050',size:1.05,imgOnly:1},
 sabre4:{n:'Smilodon populator',kind:'quad',col:'#c89040',size:1.2,imgOnly:1},
 woollyrhino:{n:'Woolly rhino',kind:'quad',col:'#a8603a',size:1.1,imgOnly:1},
 megaloceros:{n:'Giant deer',kind:'quad',col:'#a8603a',size:1.15,imgOnly:1},
 glyptodon:{n:'Glyptodon',kind:'quad',col:'#c08040',size:1.0,imgOnly:1},
 doedicurus:{n:'Doedicurus',kind:'quad',col:'#8a6a50',size:1.05,imgOnly:1},
 thylacoleo:{n:'Marsupial lion',kind:'quad',col:'#c89050',size:0.9,imgOnly:1},
 procoptodon:{n:'Giant kangaroo',kind:'quad',col:'#b8703a',size:1.05,imgOnly:1},
 genyornis:{n:'Genyornis',kind:'quad',col:'#a8603a',size:1.0,imgOnly:1},
 megalania:{n:'Megalania',kind:'lizard',col:'#7a7a4a',size:.9,imgOnly:1,rep:1},
 cavebear:{n:'Cave bear',kind:'quad',col:'#6a4430',size:1.1,imgOnly:1},
 direwolf:{n:'Dire wolf',kind:'quad',col:'#9a9aa0',size:0.85,imgOnly:1},
 macrauchenia:{n:'Macrauchenia',kind:'quad',col:'#c8a06a',size:1.05,imgOnly:1},
 haastseagle:{n:'Haast\'s eagle',kind:'quad',col:'#7a5034',size:1.0,imgOnly:1},
 archaeo:{n:'Archaeoceratops',kind:'cera',frill:'small',brow:0,nose:'none',col:'#8fd06a',size:.72},
 tri:{n:'Triceratops',kind:'cera',frill:'round',brow:2,nose:'small',col:'#5fa85a',size:.9},
 styraco:{n:'Styracosaurus',kind:'cera',frill:'spiky',brow:0,nose:'big',col:'#c0803a',size:.84},
 trex:{n:'Tyrannosaurus rex',kind:'rex',col:'#6f8a4a',size:.94},
 stego:{n:'Stegosaurus',kind:'stego',col:'#7ab06a',size:.95},
 brachio:{n:'Brachiosaurus',kind:'sauro',col:'#8aa0b8',size:.8},
 eoraptor:{n:'Eoraptor',kind:'rex',col:'#d4904a',size:.56,smallHead:1},
 allo:{n:'Allosaurus',kind:'rex',col:'#b8865a',size:.86,crest:1},
 velo:{n:'Velociraptor',kind:'rex',col:'#a8703a',size:.6,smallHead:1,feathers:1},
 plateo:{n:'Plateosaurus',kind:'sauro',col:'#c8a05a',size:.6,neck:'short'},
 diplo:{n:'Diplodocus',kind:'sauro',col:'#8a9a7a',size:.86,neck:'level'},
 argentino:{n:'Argentinosaurus',kind:'sauro',col:'#a88a6a',size:.98,neck:'mid'},
 chung:{n:'Chungkingosaurus',kind:'stego',col:'#9ab86a',size:.62,plates:'chung'},
 kentro:{n:'Kentrosaurus',kind:'stego',col:'#c8a05a',size:.8,plates:'kentro'},
 deino:{n:'Deinonychus',kind:'rex',col:'#5f7aa8',size:.6,smallHead:1,feathers:1},
 irri:{n:'Irritator',kind:'rex',col:'#c86a4a',size:.74,croc:1,crest:1},
 spino:{n:'Spinosaurus',kind:'rex',col:'#6a8a6a',size:.9,croc:1,sail:1},
 baryonyx:{n:'Baryonyx',kind:'rex',col:'#8a9a5a',size:.8,croc:1},
 carno:{n:'Carnotaurus',kind:'rex',col:'#b84a3a',size:.84,bull:1},
 giga:{n:'Giganotosaurus',kind:'rex',col:'#8a7a6a',size:.98,crest:1},
 dilo:{n:'Dilophosaurus',kind:'rex',col:'#d8b04a',size:.72,smallHead:1,twin:1},
 utah:{n:'Utahraptor',kind:'rex',col:'#7a6a9a',size:.74,smallHead:1,feathers:1},
 centro:{n:'Centrosaurus',kind:'cera',frill:'round',brow:0,nose:'big',col:'#a8884a',size:.82},
 minmi:{n:'Minmi',kind:'anky',col:'#b8a070',size:.62,club:'none'},
 euoplo:{n:'Euoplocephalus',kind:'anky',col:'#8a7a5a',size:.84,club:'mid',lids:1},
 ankylo:{n:'Ankylosaurus',kind:'anky',col:'#6f8058',size:.96,club:'big',hhorn:1},
 edmonto:{n:'Edmontonia',kind:'anky',col:'#9a7a58',size:.86,club:'none',shoulder:1},
 pachy:{n:'Pachycephalosaurus',kind:'rex',col:'#a87a5a',size:.72,dome:1},
 parasaur:{n:'Parasaurolophus',kind:'hadro',col:'#6f94c0',size:.86,crest:'tube'},
 corytho:{n:'Corythosaurus',kind:'hadro',col:'#c08a5a',size:.84,crest:'helmet'},
 iguano:{n:'Iguanodon',kind:'hadro',col:'#7aa060',size:.84,crest:'none',thumb:1},
 plesio:{n:'Plesiosaurus',kind:'plesio',col:'#5f9aa8',size:.8,neck:'mid',sea:1},
 elasmo:{n:'Elasmosaurus',kind:'plesio',col:'#6a8ac0',size:.92,neck:'long',sea:1},
 lio:{n:'Liopleurodon',kind:'plesio',col:'#5a6a7a',size:.95,neck:'none',sea:1},
 mosa:{n:'Mosasaurus',kind:'mosa',col:'#4f7a6a',size:.98,sea:1},
 ichthyo:{n:'Ichthyosaurus',kind:'ichthy',col:'#6a8aa8',size:.78,sea:1},
 orca:{n:'Orca',kind:'ichthy',col:'#26262e',size:.92,orca:1,sea:1},
 megalodon:{n:'Megalodon',kind:'shark',col:'#5f6f80',size:.98,fangs:1,sea:1},
 gwhite:{n:'Great white shark',kind:'shark',col:'#7f8fa0',size:.86,white:1,sea:1},
 thresher:{n:'Thresher shark',kind:'shark',col:'#7a6f98',size:.72,longtail:1,sea:1},
 cookie:{n:'Cookiecutter shark',kind:'shark',col:'#8a7a68',size:.52,collar:1,sea:1},
 squid:{n:'Colossal squid',kind:'squid',col:'#c0503a',size:.9,sea:1},
 archelon:{n:'Archelon',kind:'turtle',col:'#5a8a6a',size:.86,sea:1},
 whaleshark:{n:'Whale shark',kind:'shark',col:'#4a6a8a',size:1,spots:1,sea:1},
 tigershark:{n:'Tiger shark',kind:'shark',col:'#8a8a70',size:.84,stripes:1,fangs:1,sea:1},
 platecarpus:{n:'Platecarpus',kind:'mosa',col:'#8aa06a',size:.62,sea:1},
 tylo:{n:'Tylosaurus',kind:'mosa',col:'#6a7a9a',size:.86,rostrum:1,sea:1},
 krono:{n:'Kronosaurus',kind:'plesio',col:'#7a6a5a',size:.95,neck:'none',sea:1},
 dunk:{n:'Dunkleosteus',kind:'shark',col:'#8a7a5a',size:.86,armor:1,sea:1},
 angler:{n:'Anglerfish',kind:'angler',col:'#4a3a4a',size:.66,sea:1},
 spermwhale:{n:'Sperm whale',kind:'whale',col:'#6a6a78',size:1,sea:1},
 bluewhale:{n:'Blue whale',kind:'whale',col:'#5a7a9a',size:1,blue:1,sea:1},
 gulper:{n:'Gulper eel',kind:'gulper',col:'#2a2a3a',size:.8,sea:1},
 dumbo:{n:'Dumbo octopus',kind:'dumbo',col:'#f4a0a0',size:.6,sea:1},
 goblinshark:{n:'Goblin shark',kind:'shark',col:'#d8a0a0',size:.84,goblin:1,sea:1},
 giantsquid:{n:'Giant squid',kind:'squid',col:'#d8806a',size:1,sea:1},
 isopod:{n:'Giant isopod',kind:'isopod',col:'#c8b8c0',size:.62,sea:1},
 tripod:{n:'Tripod fish',kind:'tripod',col:'#6a6a7a',size:.8,sea:1},
 frilledshark:{n:'Frilled shark',kind:'eelshark',col:'#6a5a5a',size:.9,sea:1},
 vampire:{n:'Vampire squid',kind:'vamp',col:'#a8304a',size:.66,sea:1},
 barreleye:{n:'Barreleye fish',kind:'barrel',col:'#5a6a7a',size:.62,sea:1},
 blobfish:{n:'Blobfish',kind:'blob',col:'#f0b0b8',size:.6,sea:1},
 grasssnake:{n:'Grass snake',kind:'snake',col:'#6a9a3a',size:.6,collar:1,rep:1},
 python:{n:'Green tree python',kind:'snake',col:'#3faa4a',size:.8,rep:1},
 cobra:{n:'King cobra',kind:'snake',col:'#8a7a4a',size:.84,hood:1,rep:1},
 rattle:{n:'Rattlesnake',kind:'snake',col:'#b8986a',size:.8,rattle:1,rep:1},
 anaconda:{n:'Anaconda',kind:'snake',col:'#5a6a3a',size:.95,spots:1,rep:1},
 titanoboa:{n:'Titanoboa',kind:'snake',col:'#6a5a3a',size:1,huge:1,rep:1},
 deino2:{n:'Deinosuchus',kind:'croc',col:'#4a5a3a',size:1,wide:1,rep:1},
 saltie:{n:'Saltwater crocodile',kind:'croc',col:'#6a7a4a',size:.9,rep:1},
 gator:{n:'Alligator',kind:'croc',col:'#3a4a34',size:.86,round:1,rep:1},
 gharial:{n:'Gharial',kind:'croc',col:'#7a8a6a',size:.86,thin:1,rep:1},
 komodo:{n:'Komodo dragon',kind:'lizard',col:'#7a6a5a',size:.9,rep:1},
 frilled:{n:'Frilled lizard',kind:'lizard',col:'#b8884a',size:.7,frill:1,rep:1},
 chameleon:{n:'Chameleon',kind:'lizard',col:'#5fc07a',size:.6,cham:1,rep:1},
 thorny:{n:'Thorny devil',kind:'lizard',col:'#c8904a',size:.56,thorns:1,rep:1},
 tortoise:{n:'Giant tortoise',kind:'turtle',col:'#6a6a5a',size:.86,rep:1},
 lago:{n:'Lagosuchus',kind:'rex',col:'#b8a05a',size:.5,smallHead:1,rep:1},
 dimetro:{n:'Dimetrodon',kind:'lizard',col:'#a8704a',size:.86,sail:1,rep:1},
 boxturtle:{n:'Box turtle',kind:'turtle',col:'#8a6a3a',size:.55,dots:1,rep:1},
 snapper:{n:'Snapping turtle',kind:'turtle',col:'#5a5a4a',size:.75,ridge:1,rep:1},
 greenturtle:{n:'Green sea turtle',kind:'turtle',col:'#6a9a6a',size:.75,sea:1,rep:1},
 elephant:{n:'Elephant',kind:'quad',col:'#9a9aa8',size:1,ele:1},
 babyele:{n:'Baby elephant',kind:'quad',col:'#a8a8b8',size:.6,ele:1,baby:1},
 lion:{n:'Lion',kind:'quad',col:'#e0b060',size:.8,mane:1},
 tiger:{n:'Tiger',kind:'quad',col:'#f0903a',size:.82,stripes:1},
 cheetah:{n:'Cheetah',kind:'quad',col:'#e8c070',size:.72,spots:1,slim:1},
 giraffe:{n:'Giraffe',kind:'quad',col:'#e8b860',size:.82,giraffe:1},
 zebra:{n:'Zebra',kind:'quad',col:'#f4f4f4',size:.78,zebra:1},
 rhino:{n:'Rhino',kind:'quad',col:'#8a8a92',size:.92,horn:1},
 hippo:{n:'Hippo',kind:'quad',col:'#9a7a8a',size:.9,hippo:1},
 polar:{n:'Polar bear',kind:'quad',col:'#f2f2ea',size:.86,bear:1},
 panda:{n:'Giant panda',kind:'quad',col:'#f4f4f4',size:.7,bear:1,panda:1},
 arcticfox:{n:'Arctic fox',kind:'quad',col:'#f4f6fa',size:.5,slim:1},
 reindeer:{n:'Reindeer',kind:'quad',col:'#a8845a',size:.8,slim:1,antler:1},
 monkey1:{n:'Squirrel monkey',kind:'quad',col:'#e0a050',size:.55,imgOnly:1},
 monkey2:{n:'Leaf monkey',kind:'quad',col:'#6a6a72',size:.72,imgOnly:1},
 monkey3:{n:'Chimpanzee',kind:'quad',col:'#3a2a22',size:.95,imgOnly:1},
 monkey4:{n:'Gorilla',kind:'quad',col:'#2a2a30',size:1.25,imgOnly:1},
 leopard:{n:'Leopard',kind:'quad',col:'#e8b860',size:.78,spots:1},
 rhampho:{n:'Robo Rhamphorhynchus',kind:'ptero',col:'#8a9ab0',size:.62,vane:1,toothy:1,robo:1},
 pteranodon:{n:'Robo Pteranodon',kind:'ptero',col:'#5a7aa8',size:.86,crest:'back',robo:1},
 quetzal:{n:'Robo Quetzalcoatlus',kind:'ptero',col:'#a8885a',size:1,crest:'tall',longneck:1,robo:1},
 dimorpho:{n:'Robo Dimorphodon',kind:'ptero',col:'#c0503a',size:.6,bighead:1,toothy:1,vane:1,robo:1},
 pterodactyl:{n:'Robo Pterodactylus',kind:'ptero',col:'#6a8a6a',size:.55,robo:1},
 tapejara:{n:'Robo Tapejara',kind:'ptero',col:'#8a5ab8',size:.66,crest:'sail',robo:1},
 dsung:{n:'Robo Dsungaripterus',kind:'ptero',col:'#5a9a8a',size:.75,crest:'back',robo:1},
 hatzeg:{n:'Robo Hatzegopteryx',kind:'ptero',col:'#6a6a7a',size:1,bighead:1,longneck:1,crest:'tall',robo:1},
 goldquetz:{n:'Golden robo Quetzalcoatlus',kind:'ptero',col:'#e8b84a',size:.9,crest:'tall',longneck:1,robo:1},
 babydragon:{n:'Baby dragon',kind:'dragon',baby:1,col:'#6ac06a',size:.55,smallHead:1,dwing:1,dhorn:1},
 wyvern:{n:'Wyvern',kind:'dragon',wyvern:1,col:'#5a8a9a',size:.8,dwing:1,dhorn:1},
 firedragon:{n:'Fire dragon',kind:'dragon',col:'#c0402a',size:1,dwing:1,dhorn:1,fire:1},
 troll:{n:'Troll',kind:'figure',col:'#8a9a7a',size:1,troll:1},
 orc:{n:'Orc chief',kind:'figure',col:'#6a8a4a',size:.9,orc:1},
 goblin:{n:'Goblin',kind:'figure',col:'#8ab85a',size:.8,goblin:1},
 skulk0:{n:'Baby Skulk',kind:'figure',col:'#b8bf9c',size:.7,skulk:1,skulkDraw:1},
 skulk:{n:'Cave creature',kind:'figure',col:'#b8bf9c',size:.8,skulk:1,skulkDraw:1},
 skulk2:{n:'Big Skulk',kind:'figure',col:'#7f9a5a',size:1,skulk:1,skulkDraw:1},
 skulk3:{n:'Mean Skulk',kind:'figure',col:'#7a6a7e',size:1.2,skulk:1,skulkDraw:1},
 skulk4:{n:'Shadow Skulk',kind:'figure',col:'#6a5a86',size:1.4,skulk:1,skulkDraw:1},
 rider:{n:'Shadow rider',kind:'figure',col:'#2a2a38',size:.95,rider:1},
 gilddragon:{n:'Golden dragon',kind:'dragon',col:'#e8b84a',size:.7,smallHead:1,dwing:1,dhorn:1},
 warg:{n:'Giant wolf',kind:'quad',col:'#7a7a84',size:.82,wolf:1},direwolf:{n:'Dire wolf',kind:'quad',col:'#4e4e5a',size:.9,wolf:1,fangs:1},shadowwolf:{n:'Shadow wolf',kind:'quad',col:'#262636',size:.95,wolf:1,fangs:1,glow:1},jaguar:{n:'Jaguar',kind:'quad',col:'#d89a3a',size:.88,spots:1},panther:{n:'Black panther',kind:'quad',col:'#24242c',size:1,glow:1},titanhatzeg:{n:'Titan robo Hatzegopteryx',kind:'ptero',col:'#3a4a6a',size:1.06,bighead:1,longneck:1,crest:'tall',robo:1},cosmicquetz:{n:'Cosmic robo Quetzalcoatlus',kind:'ptero',col:'#7a4ad8',size:.98,crest:'tall',longneck:1,robo:1},jeweldragon:{n:'Jewel dragon',kind:'dragon',col:'#8a4ad8',size:.9},dragonking:{n:'Dragon king',kind:'dragon',col:'#2c2c3c',size:1.15,fire:1}
};
let dUid=0;
// ===== Nature-book dinosaurs (Ronan) =====
const HD={};
let hdU=0;
const hdMix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const x=p(a),y=p(b);return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const hdNat=c=>{const p=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),m=(p[0]+p[1]+p[2])/3;const d=p.map(v=>Math.round(v+(m-v)*.38));return hdMix('#'+d.map(v=>v.toString(16).padStart(2,'0')).join(''),'#6e5e40',.22)};
function hdEye(x,y,cu,r=1){
 if(cu.eyes==='scary')return `<path d="M${x-15*r} ${y-12*r} L${x+16*r} ${y-4*r}" stroke="#20140a" stroke-width="${6*r}" stroke-linecap="round"/><ellipse cx="${x}" cy="${y}" rx="${9*r}" ry="${7*r}" fill="#ffcf2a" stroke="#20140a" stroke-width="1.5"/><ellipse cx="${x+1}" cy="${y}" rx="${2*r}" ry="${6.5*r}" fill="#a01a10"/><circle cx="${x+3*r}" cy="${y-2.5*r}" r="${1.6*r}" fill="#fff"/>`;
 return `<path d="M${x-14*r} ${y-9*r} Q${x} ${y-20*r} ${x+16*r} ${y-10*r}" stroke="#2a1e12" stroke-width="${5*r}" fill="none" stroke-linecap="round" opacity=".75"/><ellipse cx="${x}" cy="${y}" rx="${8*r}" ry="${7*r}" fill="#20140a"/><ellipse cx="${x}" cy="${y}" rx="${6.8*r}" ry="${6*r}" fill="#d8a020"/><ellipse cx="${x+.6}" cy="${y}" rx="${1.9*r}" ry="${5.4*r}" fill="#120a04"/><circle cx="${x+3*r}" cy="${y-2.6*r}" r="${1.7*r}" fill="#fff" opacity=".95"/><path d="M${x-9*r} ${y+6*r} Q${x} ${y+10*r} ${x+9*r} ${y+6*r}" stroke="#2a1e12" stroke-width="1.5" fill="none" opacity=".5"/>`;
}
function hdDefs(u,c,mode){
 const d=shade(c,-.3),dd=shade(c,-.55),l=shade(c,.35);
 const fur=`<pattern id="${u}f" width="10" height="8" patternUnits="userSpaceOnUse"><path d="M1 7 q2 -5 4 -6 M6 8 q2 -5 3 -6" fill="none" stroke="${dd}" stroke-width="1" opacity=".38" stroke-linecap="round"/><path d="M3.5 5 q1.4 -3.6 2.6 -4.2" fill="none" stroke="${l}" stroke-width=".9" opacity=".5" stroke-linecap="round"/></pattern>`;
 if(mode==='sea')return hdDefsBase(u,c)+fur+`<pattern id="${u}s" width="14" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="${dd}" opacity=".3"/><circle cx="10" cy="8" r=".9" fill="${l}" opacity=".45"/></pattern>`;
 if(mode==='metal')return hdDefsBase(u,c)+fur+`<pattern id="${u}s" width="40" height="24" patternUnits="userSpaceOnUse"><path d="M0 0 H40 M20 0 V24" stroke="${dd}" stroke-width="1" opacity=".35"/></pattern>`;
 return hdDefsBase(u,c)+fur+hdScales(u,c);
}
function hdScales(u,c){const dd=shade(c,-.55),l=shade(c,.35);return `<pattern id="${u}s" width="12" height="9" patternUnits="userSpaceOnUse"><path d="M0 9 Q6 2 12 9" fill="none" stroke="${dd}" stroke-width="1.1" opacity=".42"/><path d="M-6 4.5 Q0 -2.5 6 4.5 M6 4.5 Q12 -2.5 18 4.5" fill="none" stroke="${dd}" stroke-width="1.1" opacity=".42"/><circle cx="6" cy="6" r=".9" fill="${l}" opacity=".35"/></pattern>`}
function hdDefsBase(u,c){
 const d=shade(c,-.3),dd=shade(c,-.55),l=shade(c,.35);
 return `<linearGradient id="${u}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c,-.18)}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,.12)}"/></linearGradient>
 <linearGradient id="${u}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${shade(c,-.38)}"/><stop offset="1" stop-color="${shade(c,-.2)}"/></linearGradient>
 `;
}
const hdClaw='#2e2618',hdBone='#ece2c6';
// ground shadow + feet helper
const hdFoot3=(x,y,col,s=1)=>`<path d="M${x-26*s} ${y} C${x-24*s} ${y-12*s} ${x+18*s} ${y-14*s} ${x+30*s} ${y-4*s} L${x+50*s} ${y+6*s} C${x+54*s} ${y+10*s} ${x+48*s} ${y+14*s} ${x+42*s} ${y+12*s} L${x+26*s} ${y+10*s} L${x+30*s} ${y+16*s} C${x+30*s} ${y+20*s} ${x+22*s} ${y+20*s} ${x+20*s} ${y+16*s} L${x+10*s} ${y+10*s} L${x-24*s} ${y+10*s}Z" fill="${col}"/><path d="M${x+42*s} ${y+12*s} l${12*s} ${6*s} l${-8*s} ${-10*s}Z M${x+20*s} ${y+16*s} l${8*s} ${8*s} l${-2*s} ${-10*s}Z M${x-4*s} ${y+10*s} l${6*s} ${7*s} l${2*s} ${-8*s}Z" fill="${hdClaw}"/><path d="M${x} ${y+2*s} q${10*s} -4 ${22*s} 0 M${x+8*s} ${y+6*s} q${10*s} -3 ${20*s} 0" stroke="${shade(col,-.4)}" stroke-width="1.4" fill="none" opacity=".5"/>`;
const hdPillar=(x,y,h,col,bend=0,w=1)=>{const a=30*w,b=20*w;return `<path d="M${x-a} ${y} C${x-a-8} ${y+h*.3} ${x-b-4} ${y+h*.5} ${x-b+bend} ${y+h*.62} C${x-b-2+bend} ${y+h*.8} ${x-b-6+bend} ${y+h*.92} ${x-b-4+bend} ${y+h} L${x+b+2+bend} ${y+h} C${x+b+2+bend} ${y+h*.9} ${x+b-4+bend} ${y+h*.78} ${x+b-4+bend} ${y+h*.62} C${x+b+4} ${y+h*.48} ${x+a+6} ${y+h*.3} ${x+a-2} ${y}Z" fill="${col}"/><path d="M${x-b+bend} ${y+h*.62} Q${x+bend} ${y+h*.56} ${x+b-6+bend} ${y+h*.62} M${x-b+2+bend} ${y+h*.7} Q${x+bend} ${y+h*.66} ${x+b-8+bend} ${y+h*.7}" stroke="${shade(col,-.4)}" stroke-width="1.6" fill="none" opacity=".45"/>${[-b+2,-b/3,b/3].map(t=>`<path d="M${x+t+bend} ${y+h-1} q${5*w} -3 ${10*w} 0 l${1*w} ${4} l${-12*w} 0Z" fill="${hdBone}" stroke="${shade(hdBone,-.3)}" stroke-width=".8"/>`).join('')}`};
const hdTeeth=(x0,x1,y,n,dir,s=1)=>{let p='';for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n,w=(x1-x0)/n*.45;p+=`<path d="M${x-w} ${y} L${x} ${y+dir*(7+(i%2)*2)*s} L${x+w} ${y}Z"/>`}return `<g fill="#fffaf0" stroke="#c8b898" stroke-width=".6">${p}</g>`};
const hdMarks=(u,pts,col,op=.32)=>`<g clip-path="url(#${u}c)" fill="${col}" opacity="${op}">${pts.map(([x,y,w,h,r])=>`<path d="M${x} ${y} q${-w*.3} ${h*.5} ${w*.1} ${h} l${w} ${-h*.08} q${-w*.4} ${-h*.45} ${-w*.1} ${-h*.92}Z" transform="rotate(${r||0} ${x} ${y})"/>`).join('')}</g>`;

// ---------- THEROPODS ----------
HD.rex=(S,c,cu,u)=>{
 const d=shade(c,-.3),dd=shade(c,-.55),l=shade(c,.35);
 const small=!!S.smallHead,croc=!!S.croc,dome=!!S.dome,bull=!!S.bull;
 const A={};let out='';
 // tail + body
 const tail=small?`M226 166 C168 156 96 150 16 160 C10 162 10 168 18 170 C96 172 168 186 228 206Z`:`M236 150 C176 138 94 128 14 140 C8 142 8 148 16 150 C96 156 172 178 238 204Z`;
 const body=small?`M220 166 C250 136 330 132 372 152 C396 164 404 190 394 212 C382 234 340 240 300 236 C262 232 232 220 222 200Z`:`M232 148 C268 118 344 114 392 136 C424 150 440 178 432 212 C422 242 372 254 322 248 C272 244 238 228 224 202Z`;
 const neck=small?`M360 158 C376 130 400 108 424 98 L446 136 C428 156 410 182 396 204Z`:dome?`M370 146 C384 112 404 90 424 82 L448 120 C432 146 418 180 404 204Z`:`M378 140 C398 116 428 100 452 96 L476 146 C454 168 430 188 414 204Z`;
 // skull + jaw by head type
 let skull,jaw,headX=0,mouth,eye,top,snoutTip,teeth='';
 if(small){skull=`M418 96 C428 76 470 70 500 78 C520 84 534 94 532 104 L528 112 C506 116 478 118 452 120 C436 120 422 112 418 102Z`;jaw=`M446 118 C476 118 506 116 528 110 C526 120 512 128 490 130 C468 132 452 128 446 122Z`;mouth=[[450,118],[528,110]];eye=[466,92];top=[470,74];snoutTip=[532,100];teeth=hdTeeth(456,526,113,7,1,.7);}
 else if(croc){skull=`M436 98 C446 80 480 76 508 82 L588 96 C598 98 600 108 592 112 L520 118 C490 122 460 124 444 116Z`;jaw=`M470 120 L590 112 C590 120 580 124 566 126 L496 130 C482 130 470 128 470 120Z`;mouth=[[470,118],[592,112]];eye=[470,92];top=[470,78];snoutTip=[596,104];teeth=hdTeeth(474,590,116,11,1,.8)+hdTeeth(480,584,121,9,-1,.7);}
 else if(dome){skull=`M410 92 C404 50 454 30 486 44 C506 54 512 74 506 92 L520 104 C522 112 516 118 506 118 L470 122 C446 124 424 114 414 104Z`;jaw=`M466 118 L512 114 C512 124 502 130 486 130 C474 130 466 126 466 118Z`;mouth=[[466,118],[514,112]];eye=[460,84];top=[456,36];snoutTip=[520,108];}
 else{const L=bull?.85:1;skull=`M436 92 C452 64 ${436+86*L} 58 ${436+126*L} 72 C${436+146*L} 80 ${436+158*L} 94 ${436+156*L} 110 L${436+154*L} 124 C${436+126*L} 130 ${436+84*L} 134 482 138 C462 140 446 132 440 120Z`;jaw=`M468 138 C508 136 ${436+120*L} 132 ${436+152*L} 124 C${436+152*L} 140 ${436+138*L} 152 ${436+108*L} 156 C512 160 484 156 468 148Z`;mouth=[[468,132],[436+152*L,124]];eye=[500,94];top=[500,62];snoutTip=[436+156*L,100];teeth=hdTeeth(482,436+150*L,128,9,1)+hdTeeth(490,436+140*L,138,7,-1);}
 const thigh=small?`M262 176 C300 160 330 190 322 228 C318 248 306 256 296 262 L304 318 C308 326 304 332 298 332 L282 332 L284 270 C262 256 252 220 262 176Z`:`M252 166 C300 144 344 186 334 238 C330 260 314 270 302 276 L310 328 L272 332 L278 280 C246 264 234 222 252 166Z`;
 const thighB=small?`M248 178 C280 164 306 192 300 226 C296 246 286 254 278 260 L284 318 L264 322 L266 268 C246 254 238 220 248 178Z`:`M230 170 C274 150 310 190 300 236 C296 258 282 268 270 274 L276 326 L240 330 L246 278 C218 262 210 222 230 170Z`;
 out+=`<ellipse cx="300" cy="352" rx="${small?170:220}" ry="13" fill="#000" opacity=".16"/>`;
 // sail behind
 if(S.sail)out+=`<path d="M236 150 C248 60 300 20 340 18 C380 22 400 70 404 140 Z" fill="${shade(c,-.12)}"/><g stroke="${dd}" stroke-width="3" opacity=".55">${[256,280,304,328,352,376].map((x,i)=>`<path d="M${x} 146 L${x+6} ${[76,42,28,28,44,82][i]}"/>`).join('')}</g><path d="M246 120 C262 60 300 30 338 28 C372 32 392 70 398 130" stroke="${shade(c,.2)}" stroke-width="4" fill="none" opacity=".5"/>`;
 // far leg
 out+=`<path d="${thighB}" fill="url(#${u}d)"/>`+hdFoot3(small?274:258,small?322:330,shade(c,-.35),small?.7:1);
 // far arm
 if(small)out+=`<path d="M376 196 C392 214 404 226 420 230" stroke="${shade(c,-.3)}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
 out+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/><path d="${neck}" fill="url(#${u}g)"/>`;
 // belly countershade
 out+=small?`<path d="M228 204 C276 230 344 238 392 218 C388 228 370 238 300 236 C262 232 236 222 228 204Z" fill="${l}" opacity=".75"/>`:`<path d="M240 200 C290 236 360 248 420 228 C424 222 428 212 430 206 C390 232 320 236 252 194Z" fill="${l}" opacity=".8"/><path d="M414 204 C430 186 452 166 474 146 L470 140 C452 158 432 178 410 196Z" fill="${l}" opacity=".8"/>`;
 out+=`<path d="${skull}" fill="url(#${u}g)"/><path d="${jaw}" fill="${shade(c,-.1)}"/>`;
 out+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}s)"/></g>`;
 out+=hdMarks(u,small?[[240,150,10,36,-6],[272,142,12,40,-4],[304,140,12,40],[336,142,12,40,4],[160,152,8,22],[110,150,7,18],[60,152,6,14]]:[[250,124,14,46,-4],[290,116,15,50,-2],[330,118,15,50,2],[368,128,14,46,6],[180,138,10,30],[124,134,9,24],[70,136,7,18]],dd,.3);
 out+=`<path d="${small?'M30 160 C120 152 190 154 226 164':'M60 140 C120 134 180 136 232 146'}" stroke="${l}" stroke-width="4" fill="none" opacity=".4" stroke-linecap="round"/>`;
 // feathers
 if(S.feathers)out+=`<g fill="${shade(c,-.2)}">${Array.from({length:10},(_,i)=>`<path d="M${240+i*14} ${150-Math.sin(i/9*Math.PI)*18} q6 -16 14 -4 q-4 6 -14 4Z"/>`).join('')}${Array.from({length:7},(_,i)=>`<path d="M${30+i*26} ${158+i*.6} q8 -14 18 -2 q-8 6 -18 2Z"/>`).join('')}</g><path d="M14 162 q-12 -8 -6 6 q4 8 12 2Z" fill="${shade(c,-.25)}"/>`;
 if(S.twin)out+=`<path d="M434 78 C446 44 470 34 486 40 C476 56 466 70 458 84Z M450 80 C466 50 492 42 506 50 C494 64 480 76 470 86Z" fill="${shade(c,.15)}" stroke="${dd}" stroke-width="1.5"/>`;
 if(S.crest&&!croc&&!small)out+=`<path d="M482 72 l6 -14 l8 12 Z M508 66 l6 -12 l6 12Z" fill="${shade(c,-.15)}"/>`;
 if(S.crest&&croc)out+=`<path d="M450 84 C470 62 500 62 520 78 C500 76 476 80 458 90Z" fill="${shade(c,-.15)}"/>`;
 if(bull)out+=`<path d="M482 74 C474 50 486 34 500 30 C496 46 498 60 500 74Z M506 70 C504 48 518 34 532 34 C524 48 522 60 522 72Z" fill="${hdBone}" stroke="${shade(hdBone,-.35)}" stroke-width="1.5"/>`;
 if(dome)out+=`<path d="M410 92 C404 50 454 30 486 44 C506 54 512 74 506 92 C480 70 440 70 410 92Z" fill="${shade(c,.18)}"/>${[[416,78],[426,62],[442,50],[462,44],[484,48],[500,60],[506,78]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="${shade(c,-.2)}"/>`).join('')}<path d="M512 104 L526 108 L514 118Z" fill="#5a4636"/>`;
 // jaw details
 out+=teeth;
 if(!dome&&!small)out+=`<path d="M448 124 Q${(448+mouth[1][0])/2} 134 ${mouth[1][0]+2} ${mouth[1][1]-2}" stroke="${dd}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 out+=`<ellipse cx="${snoutTip[0]-12}" cy="${snoutTip[1]-4}" rx="5" ry="3.4" fill="${dd}" transform="rotate(-18 ${snoutTip[0]-12} ${snoutTip[1]-4})"/>`;
 out+=`<path d="M${eye[0]+20} ${eye[1]-22} q8 -7 16 -2 q8 -8 16 0" stroke="${dd}" stroke-width="2.2" fill="none" opacity=".5"/>`;
 out+=`<path d="M430 120 q8 8 4 20 M420 150 q10 6 8 18 M406 164 q8 6 6 14" stroke="${dd}" stroke-width="2" fill="none" opacity=".4"/>`;
 out+=hdEye(eye[0],eye[1],cu,small?.8:1);
 // near arm
 if(small)out+=`<path d="M380 196 C396 212 410 224 428 226" stroke="${c}" stroke-width="11" fill="none" stroke-linecap="round"/>${S.feathers?`<path d="M384 206 q14 22 34 24 q-18 -2 -30 -14Z" fill="${shade(c,-.2)}"/>`:''}<path d="M428 226 l12 -4 M428 228 l11 4 M426 230 l6 9" stroke="${hdClaw}" stroke-width="3" stroke-linecap="round"/>`;
 else if(croc)out+=`<path d="M398 192 C414 208 426 222 430 236" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M430 236 l12 -2 M430 240 l8 8 M426 238 l-2 10" stroke="${hdClaw}" stroke-width="3.4" stroke-linecap="round"/>`;
 else out+=`<path d="M398 196 C410 206 418 218 420 228 L432 232" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M430 230 l10 -2 M430 234 l8 6" stroke="${hdClaw}" stroke-width="3" stroke-linecap="round"/>`;
 // near leg
 out+=`<path d="${thigh}" fill="url(#${u}g)"/><path d="${small?'M270 184 C298 176 318 198 314 226':'M262 176 C300 166 326 196 320 232'}" stroke="${l}" stroke-width="4" fill="none" opacity=".45" stroke-linecap="round"/>`;
 out+=hdFoot3(small?296:292,small?322:330,c,small?.7:1);
 if(S.feathers)out+=`<path d="M318 330 q4 -16 12 -14 l-4 14Z" fill="${hdClaw}"/>`;
 Object.assign(A,{top,eye,mouth,back:small?[[262,142],[296,134],[330,136],[360,146]]:[[270,124],[310,114],[350,118],[386,130],[420,104]],feet:small?[296]:[292,258],arm:small?[420,228]:[426,230],clip:[tail,body,neck,skull,thigh]});
 return [out,A];
};
// ---------- HORNED (cera) ----------
HD.cera=(S,c,cu,u)=>{
 const d=shade(c,-.3),dd=shade(c,-.55),l=shade(c,.35),fr=shade(c,S.frill==='spiky'?-.05:.08),small=S.frill==='small';
 const body=`M150 206 C148 134 262 112 362 120 C422 126 452 160 448 204 C444 244 404 264 302 264 C222 264 152 254 150 206Z`;
 const head=`M424 158 C440 128 500 124 532 146 L584 182 C596 192 592 210 576 212 L522 218 C488 222 456 214 436 200Z`;
 const frill=small?`M424 150 C424 118 450 100 476 104 C492 108 498 124 492 140 L440 178Z`:`M408 120 C404 70 448 30 504 34 C552 38 578 76 570 122 C566 150 548 170 524 182 L440 200Z`;
 let out=`<ellipse cx="300" cy="352" rx="220" ry="13" fill="#000" opacity=".16"/>`;
 out+=hdPillar(204,222,112,`url(#${u}d)`,-4)+hdPillar(398,214,118,`url(#${u}d)`,6,.95);
 out+=`<path d="M160 190 C112 194 58 214 26 240 C24 246 30 248 36 246 C80 236 126 230 170 230Z" fill="url(#${u}g)"/>`;
 out+=`<path d="${body}" fill="url(#${u}g)"/><path d="M170 232 C220 258 330 266 430 236 C424 252 400 262 302 264 C224 264 176 256 170 232Z" fill="${l}" opacity=".75"/>`;
 out+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}s)"/></g>`;
 out+=hdMarks(u,[[200,126,14,40,-10],[240,118,15,44,-6],[282,116,15,46,-2],[324,118,15,46,2],[366,124,14,44,8]],dd,.26);
 out+=`<path d="M190 140 C250 118 330 114 380 124" stroke="${l}" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/><path d="M220 250 Q232 226 250 222 M330 256 Q340 232 358 228" stroke="${dd}" stroke-width="2" fill="none" opacity=".4"/>`;
 out+=hdPillar(244,226,112,`url(#${u}g)`,0)+hdPillar(430,206,126,`url(#${u}g)`,8,.95);
 // frill
 out+=`<path d="${frill}" fill="${fr}"/><path d="${frill}" fill="url(#${u}s)"/>`;
 if(!small){out+=Array.from({length:12},(_,i)=>{const a=(-160+i*20)*Math.PI/180,cx=494+Math.cos(a)*78,cy=112+Math.sin(a)*78;if(cy>180)return '';const L=S.frill==='spiky'&&i>=3&&i<=9?40:12,w=S.frill==='spiky'&&i>=3&&i<=9?8:7;return `<path d="M${cx-w*Math.sin(a)} ${cy+w*Math.cos(a)} L${cx+L*Math.cos(a)} ${cy+L*Math.sin(a)} L${cx+w*Math.sin(a)} ${cy-w*Math.cos(a)}Z" fill="${S.frill==='spiky'?hdBone:shade(fr,-.3)}" stroke="${shade(fr,-.5)}" stroke-width="1"/>`}).join('');
  out+=`<path d="M424 120 C428 84 462 56 500 56 C536 58 556 86 552 120" stroke="${shade(fr,-.35)}" stroke-width="3" fill="none" opacity=".6"/>${[[470,80,8],[510,70,9],[538,96,7],[448,110,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${shade(fr,-.4)}" opacity=".45"/>`).join('')}`;}
 else out+=`<path d="M428 146 C432 124 452 110 474 112" stroke="${shade(fr,-.35)}" stroke-width="3" fill="none" opacity=".6"/>`;
 out+=`<path d="${head}" fill="url(#${u}g)"/><path d="M440 200 C470 214 520 218 574 210 C560 214 530 220 500 220 C470 220 452 212 440 200Z" fill="${l}" opacity=".7"/>`;
 out+=`<path d="M576 186 C596 190 602 212 588 222 L562 214Z" fill="#4a3a2a"/>`;
 if(S.nose==='small')out+=`<path d="M558 178 C562 160 572 150 584 146 C580 160 576 172 572 184Z" fill="${hdBone}" stroke="${shade(hdBone,-.35)}" stroke-width="1"/>`;
 if(S.nose==='big')out+=`<path d="M548 178 C550 140 566 104 590 86 C588 116 582 150 574 184Z" fill="${hdBone}" stroke="${shade(hdBone,-.35)}" stroke-width="1"/><path d="M556 170 C560 140 572 112 586 96" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`;
 if(S.brow)out+=`<path d="M488 146 C500 110 528 80 566 66 C546 90 528 118 508 152Z" fill="${hdBone}" stroke="${shade(hdBone,-.35)}" stroke-width="1"/><path d="M462 150 C468 116 488 88 518 70 C502 96 490 122 480 154Z" fill="${shade(hdBone,-.12)}"/><path d="M494 140 C506 110 530 86 556 74" stroke="#fff" stroke-width="2.5" fill="none" opacity=".5"/>`;
 out+=`<path d="M520 196 Q548 202 578 198" stroke="${dd}" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="562" cy="178" rx="4" ry="3" fill="${dd}"/><path d="M450 170 q10 12 8 26" stroke="${dd}" stroke-width="2" fill="none" opacity=".4"/>`;
 out+=hdEye(512,168,cu);
 return [out,{top:[506,134],eye:[512,168],mouth:[[530,200],[576,198]],back:[[220,126],[270,116],[320,116],[370,124]],feet:[244,430],arm:[440,210],clip:[body,head]}];
};
// ---------- PLATED (stego) ----------
HD.stego=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.35),pc=hdNat(S.plates==='kentro'?'#c8804a':S.plates==='chung'?'#b8884a':'#c8703a');
 const body=`M120 236 C110 160 200 96 300 92 C390 90 440 150 444 214 C446 250 410 268 300 268 C200 268 126 262 120 236Z`;
 const tail=`M130 210 C90 208 50 226 14 252 C10 258 16 262 24 258 C64 246 100 244 140 248Z`;
 const neck=`M420 200 C450 196 480 204 500 216 L506 236 C480 240 452 238 430 238Z`;
 const head=`M490 208 C506 196 534 198 552 208 C566 216 570 228 560 234 C540 240 512 240 496 234Z`;
 let out=`<ellipse cx="300" cy="352" rx="220" ry="13" fill="#000" opacity=".16"/>`;
 const plates=[[170,140,34,48],[202,108,44,64],[238,80,52,80],[280,64,56,88],[322,66,52,82],[360,86,46,68],[394,116,36,52],[422,152,24,34]];
 const plate=(x,y,w,h,f)=>`<path d="M${x-w/2} ${y+h*.55} C${x-w*.6} ${y} ${x-w*.2} ${y-h*.45} ${x} ${y-h*.5} C${x+w*.2} ${y-h*.45} ${x+w*.6} ${y} ${x+w/2} ${y+h*.55}Z" fill="${f}" stroke="${shade(pc,-.45)}" stroke-width="1.4"/><path d="M${x} ${y-h*.42} L${x} ${y+h*.5} M${x} ${y} L${x-w*.3} ${y-h*.2} M${x} ${y} L${x+w*.3} ${y-h*.2} M${x} ${y+h*.25} L${x-w*.35} ${y+h*.05} M${x} ${y+h*.25} L${x+w*.35} ${y+h*.05}" stroke="${shade(pc,-.35)}" stroke-width="1.1" opacity=".6"/>`;
 const spike=(x,y,a,L)=>`<path d="M${x-6} ${y} L${x+Math.cos(a)*L} ${y+Math.sin(a)*L} L${x+6} ${y}Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}" stroke-width="1"/>`;
 // back row plates (offset)
 if(S.plates==='kentro'){out+=plates.slice(1,5).map(([x,y,w,h])=>plate(x+14,y+4,w*.7,h*.7,shade(pc,-.25))).join('');}
 else out+=plates.map(([x,y,w,h])=>plate(x+16,y+6,w*.85,h*.85,shade(pc,-.25))).join('');
 out+=hdPillar(176,236,104,`url(#${u}d)`,-4,1.05)+hdPillar(396,232,96,`url(#${u}d)`,4,.85);
 out+=`<path d="${tail}" fill="url(#${u}g)"/>`+[[40,240,-2.4,36],[58,234,-2.1,40],[34,250,-2.9,34],[52,246,-3.1,36]].map(([x,y,a,L])=>spike(x,y,a,L)).join('');
 out+=`<path d="${body}" fill="url(#${u}g)"/><path d="${neck}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 out+=`<path d="M140 240 C210 268 340 272 436 230 C430 256 400 268 300 268 C200 268 140 262 140 240Z" fill="${l}" opacity=".75"/>`;
 out+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}s)"/></g>`;
 out+=hdMarks(u,[[190,140,14,50,-16],[240,112,16,58,-8],[290,100,16,60],[340,106,16,58,8],[390,130,14,50,14]],dd,.24);
 // front plates
 if(S.plates==='kentro')out+=plates.slice(0,5).map(([x,y,w,h])=>plate(x+4,y,w*.8,h*.8,pc)).join('')+[[350,120,-1.2,46],[380,136,-.9,44],[404,158,-.6,40],[436,186,-.2,34]].map(([x,y,a,L])=>spike(x,y,a,L)).join('')+spike(420,206,.15,40);
 else if(S.plates==='chung')out+=plates.map(([x,y,w,h])=>plate(x,y+8,w*.6,h*.75,pc)).join('');
 else out+=plates.map(([x,y,w,h])=>plate(x,y,w,h,pc)).join('');
 out+=`<path d="M200 128 C260 100 340 96 400 130" stroke="${l}" stroke-width="4" fill="none" opacity=".4"/>`;
 out+=hdPillar(212,240,104,`url(#${u}g)`,0,1.1)+hdPillar(420,236,96,`url(#${u}g)`,6,.85);
 out+=`<path d="M552 216 L566 222 L556 230Z" fill="#4a3a2a"/><path d="M508 228 Q534 232 560 228" stroke="${dd}" stroke-width="2" fill="none"/><ellipse cx="552" cy="212" rx="3" ry="2" fill="${dd}"/>`;
 out+=hdEye(522,214,cu,.7);
 return [out,{top:[524,200],eye:[522,214],mouth:[[512,230],[558,228]],back:[[200,124],[260,96],[320,94],[380,116]],feet:[212,420],arm:[430,230],clip:[body,tail,neck,head]}];
};
// ---------- LONG-NECKED (sauro) ----------
HD.sauro=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.35),nk=S.neck||'up';
 const body=`M150 226 C150 160 230 120 320 124 C400 128 446 170 444 220 C442 256 404 270 300 270 C210 270 152 260 150 226Z`;
 const tail=nk==='level'?`M160 200 C100 196 40 206 4 222 C0 226 4 230 10 228 C50 220 100 222 166 240Z`:`M160 204 C110 210 60 236 20 270 C16 276 22 280 30 274 C70 254 110 244 168 244Z`;
 let neck,head,eye,top,mouth;
 if(nk==='level'){neck=`M410 150 C450 130 500 116 548 108 L556 130 C510 140 470 160 440 200Z`;head=`M540 100 C556 92 580 94 592 104 C598 112 594 122 584 124 L552 128 C540 126 534 112 540 100Z`;eye=[562,106];top=[560,94];mouth=[[556,120],[592,118]];}
 else if(nk==='short'){neck=`M400 164 C430 140 452 120 470 108 L490 126 C470 146 452 176 436 206Z`;head=`M466 96 C480 84 506 86 518 96 C526 104 522 116 510 118 L482 120 C468 118 460 106 466 96Z`;eye=[488,98];top=[488,86];mouth=[[484,116],[518,112]];}
 else if(nk==='mid'){neck=`M404 150 C440 110 480 76 520 56 L540 74 C504 100 466 140 444 196Z`;head=`M512 48 C528 38 556 40 568 52 C574 62 568 72 556 72 L526 76 C512 72 506 58 512 48Z`;eye=[536,52];top=[534,38];mouth=[[530,70],[566,66]];}
 else{neck=`M396 154 C420 100 440 50 462 20 C466 12 478 10 486 14 L500 26 C482 60 462 110 444 190Z`;head=`M470 4 C480 -10 510 -10 524 0 C534 8 532 20 520 22 L488 26 C474 24 464 14 470 4Z`;eye=[494,6];top=[494,-14];mouth=[[490,22],[526,18]];}
 let out=`<ellipse cx="300" cy="352" rx="230" ry="13" fill="#000" opacity=".16"/>`;
 const fh=nk==='short'?100:118;
 out+=hdPillar(206,232,fh,`url(#${u}d)`,-4,1.05)+hdPillar(392,222,nk==='up'?128:fh,`url(#${u}d)`,4,1);
 out+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/><path d="${neck}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 if(nk==='up')out+=`<path d="M478 -2 C484 -16 500 -18 508 -8 C502 -4 494 -2 488 4Z" fill="${shade(c,-.15)}"/>`;
 out+=`<path d="M170 244 C220 266 340 272 432 236 C424 258 400 270 300 270 C210 270 170 262 170 244Z" fill="${l}" opacity=".75"/>`;
 out+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}s)"/></g>`;
 out+=hdMarks(u,[[220,140,20,40,-8],[280,126,22,44],[340,128,22,44,6],[400,146,18,38,12]],dd,.22);
 out+=`<path d="M200 150 C260 124 340 122 400 140" stroke="${l}" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>`;
 out+=`<path d="${nk==='level'?'M420 170 C460 150 500 136 540 128':nk==='up'?'M430 170 C446 110 466 60 486 24':'M424 180 C452 140 480 110 510 90'}" stroke="${dd}" stroke-width="2" fill="none" opacity=".35" stroke-dasharray="2 10"/>`;
 out+=hdPillar(240,236,fh,`url(#${u}g)`,0,1.1)+hdPillar(420,226,nk==='up'?126:fh,`url(#${u}g)`,6,1);
 out+=`<path d="M${mouth[0][0]} ${mouth[0][1]} Q${(mouth[0][0]+mouth[1][0])/2} ${mouth[0][1]+3} ${mouth[1][0]} ${mouth[1][1]}" stroke="${dd}" stroke-width="2" fill="none"/>`;
 out+=hdEye(eye[0],eye[1],cu,.7);
 return [out,{top,eye,mouth,back:[[220,138],[280,124],[340,126],[392,140]],feet:[240,420],arm:[430,230],clip:[body,tail,neck,head]}];
};
// ---------- ARMOURED (anky) ----------
HD.anky=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.35),sc=shade(c,-.15);
 const body=`M130 240 C120 176 220 140 310 140 C400 140 460 180 462 232 C462 262 420 276 300 276 C200 276 136 268 130 240Z`;
 const tail=`M140 230 C100 228 60 236 30 246 C26 250 28 254 34 254 C70 250 104 252 144 258Z`;
 const head=`M440 200 C460 186 510 186 534 202 C548 212 550 228 538 236 C520 246 476 248 452 240Z`;
 let out=`<ellipse cx="300" cy="352" rx="220" ry="13" fill="#000" opacity=".16"/>`;
 out+=hdPillar(196,250,94,`url(#${u}d)`,-4,1.05)+hdPillar(406,246,96,`url(#${u}d)`,4,1);
 out+=`<path d="${tail}" fill="url(#${u}g)"/>`;
 if(S.club==='big')out+=`<ellipse cx="26" cy="250" rx="26" ry="20" fill="${sc}" stroke="${dd}" stroke-width="2"/><ellipse cx="18" cy="246" rx="10" ry="8" fill="${shade(c,.1)}"/><ellipse cx="34" cy="256" rx="10" ry="7" fill="${shade(c,.05)}"/>`;
 if(S.club==='mid')out+=`<ellipse cx="30" cy="250" rx="18" ry="14" fill="${sc}" stroke="${dd}" stroke-width="2"/><ellipse cx="26" cy="248" rx="7" ry="6" fill="${shade(c,.1)}"/>`;
 out+=`<path d="${body}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 out+=`<path d="M150 250 C220 272 340 278 450 246 C440 266 410 276 300 276 C200 276 150 268 150 250Z" fill="${l}" opacity=".7"/>`;
 out+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}s)"/>`;
 // osteoderms rows
 const rows=[[160,4,170,10],[172,5,190,14],[188,6,214,18],[208,6,240,20],[230,5,270,18]];
 for(let r=0;r<5;r++){const y=[164,184,204,224,244][r];for(let i=0;i<11;i++){const x=150+i*28+(r%2)*14;const yy=y+Math.abs(x-300)*.05*(r<2?1:0);out+=`<ellipse cx="${x}" cy="${yy}" rx="11" ry="7" fill="${sc}" stroke="${dd}" stroke-width="1.3"/><path d="M${x-7} ${yy} Q${x} ${yy-6} ${x+7} ${yy}" stroke="${shade(c,.25)}" stroke-width="1.5" fill="none" opacity=".7"/>`}}
 out+=`</g>`;
 // side spikes
 out+=Array.from({length:7},(_,i)=>{const x=170+i*42,y=258-Math.sin(i/6*Math.PI)*6;return `<path d="M${x-8} ${y-4} L${x-2} ${y+18} L${x+8} ${y-4}Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}" stroke-width="1"/>`}).join('');
 if(S.shoulder)out+=`<path d="M396 196 L430 160 L414 204Z M410 206 L452 182 L424 214Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}" stroke-width="1"/>`;
 out+=hdPillar(232,254,92,`url(#${u}g)`,0,1.1)+hdPillar(436,248,94,`url(#${u}g)`,6,1);
 out+=`<path d="M446 196 L436 178 L458 192Z M520 194 L534 178 L534 200Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}" stroke-width="1"/>`;
 if(S.hhorn)out+=`<path d="M470 196 L462 172 L484 192Z" fill="${hdBone}"/>`;
 out+=`<path d="M536 220 L552 226 L540 236Z" fill="#4a3a2a"/><path d="M480 232 Q510 238 540 232" stroke="${dd}" stroke-width="2" fill="none"/>`;
 out+=`<ellipse cx="490" cy="206" rx="9" ry="5" fill="${sc}" stroke="${dd}" stroke-width="1"/><ellipse cx="514" cy="204" rx="7" ry="4" fill="${sc}" stroke="${dd}" stroke-width="1"/>`;
 out+=hdEye(500,218,cu,.7);
 if(S.lids)out+=`<path d="M490 212 Q500 204 512 212" stroke="${sc}" stroke-width="4" fill="none"/>`;
 return [out,{top:[496,192],eye:[500,218],mouth:[[490,234],[540,232]],back:[[200,170],[260,150],[320,148],[380,156]],feet:[232,436],arm:[440,240],clip:[body,head,tail]}];
};
// ---------- DUCK-BILLED (hadro) ----------
HD.hadro=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.35);
 const body=`M190 200 C196 140 270 112 340 118 C400 124 432 160 428 206 C424 244 386 262 320 262 C250 262 186 248 190 200Z`;
 const tail=`M200 176 C150 170 80 170 16 182 C10 186 12 192 20 192 C80 192 150 202 206 224Z`;
 const neck=`M400 140 C420 112 444 92 466 84 L488 112 C468 130 446 160 430 190Z`;
 const head=`M452 78 C466 62 500 60 520 70 L572 92 C584 98 584 112 572 116 L524 118 C496 120 470 114 458 102Z`;
 let out=`<ellipse cx="300" cy="352" rx="200" ry="13" fill="#000" opacity=".16"/>`;
 if(S.crest==='tube')out+=`<path d="M468 72 C450 40 408 24 360 22 C352 22 350 32 358 36 C400 40 434 56 456 84Z" fill="${shade(c,-.12)}"/><path d="M460 70 C440 46 404 32 366 30" stroke="${l}" stroke-width="3" fill="none" opacity=".6"/>`;
 const thighB=`M282 184 C320 170 348 200 340 236 C336 256 324 264 314 270 L320 326 L290 330 L294 276 C268 262 262 222 282 184Z`;
 out+=`<path d="${thighB}" fill="url(#${u}d)"/>`+hdFoot3(300,328,shade(c,-.35),.8);
 out+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/><path d="${neck}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 out+=`<path d="M200 220 C250 252 340 262 420 226 C412 248 386 262 320 262 C250 262 204 248 200 220Z" fill="${l}" opacity=".75"/>`;
 out+=`<path d="M520 110 L574 104 C580 110 576 118 568 120 L526 122Z" fill="#c8a878"/>`;
 out+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}s)"/></g>`;
 out+=hdMarks(u,[[220,140,12,40,-10],[258,124,12,44,-4],[296,118,12,44],[334,120,12,44,4],[372,130,12,40,8],[150,174,8,22],[90,174,7,18]],dd,.28);
 if(S.crest==='helmet')out+=`<path d="M456 74 C446 30 486 14 510 30 C522 42 518 62 500 72Z" fill="${shade(c,-.12)}"/><path d="M466 62 C462 38 486 26 502 36" stroke="${l}" stroke-width="3" fill="none" opacity=".6"/>`;
 out+=`<path d="M560 98 l8 -2" stroke="${dd}" stroke-width="2.5"/><path d="M470 108 Q520 116 570 112" stroke="${dd}" stroke-width="2" fill="none"/>`;
 out+=hdEye(488,86,cu,.8);
 out+=`<path d="M410 170 C424 196 432 214 446 226" stroke="${c}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M446 226 l10 4 M444 230 l6 9" stroke="${hdClaw}" stroke-width="3" stroke-linecap="round"/>${S.thumb?`<path d="M440 222 l-2 -16 l8 12Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}"/>`:''}`;
 const thigh=`M300 176 C344 160 372 196 362 236 C358 256 344 264 334 270 L340 326 L306 330 L312 276 C284 262 280 220 300 176Z`;
 out+=`<path d="${thigh}" fill="url(#${u}g)"/>`+hdFoot3(324,328,c,.8);
 return [out,{top:[490,62],eye:[488,86],mouth:[[524,114],[570,112]],back:[[240,126],[290,116],[340,118],[386,132]],feet:[324,300],arm:[446,226],clip:[body,tail,neck,head,thigh]}];
};
// ===== Nature-book creatures, part 2 (sea, reptiles, mammals, robot pterosaurs) =====
const hdFin=(d,c,dd)=>`<path d="${d}" fill="${c}"/><path d="${d}" fill="none" stroke="${dd}" stroke-width="1.2" opacity=".35"/>`;
const hdSh=(u,w=200,y=352)=>`<ellipse cx="300" cy="${y}" rx="${w}" ry="12" fill="#000" opacity=".15"/>`;
const hdSkin=u=>`<g clip-path="url(#${u}c)"><rect x="-60" y="-60" width="720" height="500" fill="url(#${u}s)"/></g>`;
// ---------- SHARKS ----------
HD.shark=(S,c,cu,u)=>{
 const d=shade(c,-.3),dd=shade(c,-.55),l=S.white?'#f6f4ee':shade(c,.5),gob=S.goblin,arm=S.armor;
 const body=gob?`M40 196 C90 160 230 136 370 138 C450 140 510 152 548 170 L598 160 C600 172 590 182 560 190 C520 210 470 222 400 228 C280 238 160 234 90 216 C66 210 50 204 40 196Z`
  :`M34 192 C84 150 224 120 364 124 C452 126 532 150 580 182 C562 196 522 212 472 220 C362 236 202 238 102 218 C72 212 50 204 34 192Z`;
 const tail=S.longtail?`M84 196 C60 150 30 90 4 30 C20 110 36 160 52 194 C40 214 28 236 12 262 Z`:`M76 196 L10 116 C26 148 32 170 42 192 C32 214 24 236 8 270 L76 208Z`;
 let o='';
 o+=hdFin(`M300 128 C312 88 334 56 356 40 C358 72 366 104 388 128Z`,`url(#${u}d)`,dd);
 o+=hdFin(`M140 152 C146 136 154 124 164 118 C166 132 170 144 178 152Z`,`url(#${u}d)`,dd);
 o+=hdFin(`M380 212 C380 236 372 262 354 296 C376 284 396 252 404 214Z`,shade(c,-.38),dd);
 o+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/>`;
 o+=`<path d="M70 206 C210 232 390 232 562 192 C530 210 470 224 400 228 C280 238 160 234 70 206Z" fill="${l}" opacity="${S.white?.95:.7}"/>`;
 o+=hdSkin(u);
 if(S.spots)o+=`<g clip-path="url(#${u}c)" fill="#f4f6f8" opacity=".85">${Array.from({length:60},(_,i)=>{const x=60+(i*37)%500,y=130+((i*53)%80);return `<circle cx="${x}" cy="${y}" r="${2.4+(i%3)}"/>`}).join('')}</g><g clip-path="url(#${u}c)" stroke="#f4f6f8" stroke-width="2" opacity=".6">${[120,170,220,270,320,370,420].map(x=>`<path d="M${x} 130 V214"/>`).join('')}</g>`;
 if(S.stripes)o+=`<g clip-path="url(#${u}c)" fill="${dd}" opacity=".45">${[90,130,170,210,250,290,330,370,410].map((x,i)=>`<path d="M${x} 128 q-6 20 2 40 l10 -2 q-6 -18 0 -38Z"/>`).join('')}</g>`;
 if(S.collar)o+=`<path d="M430 140 C424 170 426 200 436 222 L452 218 C444 196 442 168 448 140Z" fill="${dd}" opacity=".6"/>`;
 o+=`<g stroke="${dd}" stroke-width="2" fill="none" opacity=".55">${[0,1,2,3,4].map(i=>`<path d="M${426+i*9} 160 q-5 20 0 40"/>`).join('')}</g>`;
 o+=hdFin(`M234 220 C236 236 228 248 216 258 C232 254 246 242 252 224Z`,shade(c,-.25),dd);
 if(arm)o+=`<path d="M420 128 C470 124 540 140 584 180 C560 200 520 214 470 220 C440 200 424 166 420 128Z" fill="${shade(c,-.15)}" stroke="${dd}" stroke-width="2"/><path d="M450 140 L480 210 M500 146 L520 206" stroke="${dd}" stroke-width="2" opacity=".5"/><path d="M540 186 L586 182 L566 204 Z" fill="${hdBone}"/>`;
 // mouth
 if(gob)o+=`<path d="M500 186 C530 200 560 206 590 196 L586 214 C556 220 520 214 498 198Z" fill="${shade(c,-.2)}"/>`+hdTeeth(510,584,198,10,1,.7)+hdTeeth(510,580,212,9,-1,.6);
 else if(!arm)o+=`<path d="M470 198 Q520 214 566 192" stroke="${dd}" stroke-width="3" fill="none" stroke-linecap="round"/>`+(S.fangs||S.white?hdTeeth(480,560,202,9,1,1.1)+hdTeeth(486,552,208,7,-1,.8):hdTeeth(484,556,202,8,1,.6));
 o+=`<ellipse cx="548" cy="172" rx="4" ry="2.4" fill="${dd}"/>`;
 o+=cu.eyes==='scary'?hdEye(510,166,cu,.8):`<ellipse cx="510" cy="166" rx="7" ry="6" fill="#0e0a0a"/><circle cx="512.5" cy="163.5" r="1.8" fill="#fff" opacity=".9"/>`;
 o+=`<path d="M120 150 C220 132 330 128 430 134" stroke="${shade(c,.3)}" stroke-width="5" fill="none" opacity=".4" stroke-linecap="round"/>`;
 return [o,{top:[490,138],eye:[510,166],mouth:[[480,200],[560,196]],back:[[200,132],[250,126],[400,128],[450,134]],feet:[],arm:[380,214],clip:[body,tail]}];
};
// ---------- PLESIOSAURS ----------
HD.plesio=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.45),nk=S.neck||'mid';
 const body=`M170 212 C178 172 258 152 338 156 C408 160 448 188 446 216 C442 244 378 256 298 254 C218 252 166 242 170 212Z`;
 const tail=`M176 206 C140 204 104 210 70 222 C104 228 140 232 180 236Z`;
 let neck='',head,eye,mouth,top;
 if(nk==='long'){neck=`M430 196 C470 180 486 140 476 100 C468 70 480 40 510 30 L520 52 C502 60 496 80 504 106 C514 150 494 196 446 220Z`;head=`M500 24 C514 12 548 12 568 22 C578 28 576 38 566 40 L520 46 C506 44 496 34 500 24Z`;eye=[528,26];mouth=[[522,40],[566,36]];top=[528,14];}
 else if(nk==='mid'){neck=`M430 194 C470 180 500 150 516 120 L536 136 C520 172 486 204 446 222Z`;head=`M512 104 C526 90 562 92 582 104 C590 112 586 122 576 124 L534 130 C518 128 506 116 512 104Z`;eye=[538,108];mouth=[[536,122],[580,120]];top=[540,94];}
 else{head=`M416 176 C440 150 520 146 582 170 C596 176 596 194 584 198 L470 214 C440 216 420 202 416 176Z`;eye=[478,170];mouth=[[456,204],[588,190]];top=[480,150];}
 let o=``;
 const fl=(x,y,a,L,col)=>`<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y-10} C${x+L*.4} ${y-14} ${x+L*.8} ${y-6} ${x+L} ${y+4} C${x+L*.8} ${y+10} ${x+L*.4} ${y+10} ${x} ${y+10}Z" fill="${col}"/>`;
 o+=fl(220,226,150,86,`url(#${u}d)`)+fl(380,232,120,90,`url(#${u}d)`);
 o+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/>${neck?`<path d="${neck}" fill="url(#${u}g)"/>`:''}<path d="${head}" fill="url(#${u}g)"/>`;
 o+=`<path d="M180 232 C240 252 360 258 436 226 C430 248 380 256 298 254 C222 252 182 246 180 232Z" fill="${l}" opacity=".7"/>`;
 o+=hdSkin(u);
 o+=hdMarks(u,[[230,160,16,40],[280,156,16,42],[330,158,16,42],[380,166,14,38]],dd,.22);
 o+=fl(250,232,140,96,`url(#${u}g)`)+fl(410,236,110,100,`url(#${u}g)`);
 if(nk==='none')o+=hdTeeth(470,586,200,12,1,1.1)+hdTeeth(474,580,206,10,-1,.9)+`<path d="M440 196 Q520 210 590 190" stroke="${dd}" stroke-width="3" fill="none"/>`;
 else o+=`<path d="M${mouth[0][0]} ${mouth[0][1]} L${mouth[1][0]} ${mouth[1][1]}" stroke="${dd}" stroke-width="2"/>`+hdTeeth(mouth[0][0]+4,mouth[1][0]-4,mouth[0][1]-1,7,1,.6);
 o+=hdEye(eye[0],eye[1],cu,nk==='none'?.9:.6);
 return [o,{top,eye,mouth,back:[[230,160],[290,154],[350,158],[400,170]],feet:[],arm:[400,236],clip:[body,tail,neck||head,head]}];
};
// ---------- MOSASAURS ----------
HD.mosa=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.45),R=S.rostrum?22:0;
 const body=`M110 200 C160 166 300 150 420 158 C470 162 500 172 520 180 L520 218 C470 230 300 238 180 228 C140 222 118 212 110 200Z`;
 const tail=`M120 196 C80 196 50 200 20 206 L8 150 C26 176 36 192 40 200 C36 210 24 232 6 262 L22 214 C60 216 90 220 124 222Z`;
 const head=`M480 170 C500 152 560 150 ${590+R} 168 C${600+R} 176 ${598+R} 190 ${586+R} 194 L520 214 C496 220 478 204 480 170Z`;
 let o='';
 const fl=(x,y,a,L,col)=>`<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y-9} C${x+L*.4} ${y-12} ${x+L*.8} ${y-5} ${x+L} ${y+4} C${x+L*.8} ${y+10} ${x+L*.4} ${y+9} ${x} ${y+9}Z" fill="${col}"/>`;
 o+=fl(190,220,140,70,`url(#${u}d)`)+fl(420,222,130,72,`url(#${u}d)`);
 o+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 o+=`<path d="M140 214 C240 236 400 236 516 212 L520 218 C470 230 300 238 180 228 C150 224 140 220 140 214Z" fill="${l}" opacity=".7"/>`;
 o+=hdSkin(u)+hdMarks(u,[[180,170,14,36],[230,162,14,40],[280,158,14,40],[330,158,14,40],[380,160,14,38],[430,164,12,34]],dd,.25);
 o+=`<path d="M150 170 l8 -10 l8 10 M200 160 l8 -10 l8 10 M250 156 l8 -10 l8 10 M300 154 l8 -10 l8 10" fill="${shade(c,-.2)}"/>`;
 o+=fl(220,224,130,80,`url(#${u}g)`)+fl(450,224,120,80,`url(#${u}g)`);
 o+=`<path d="M490 196 Q540 200 ${590+R} 184" stroke="${dd}" stroke-width="3" fill="none"/>`+hdTeeth(500,586+R,192,12,1,1)+hdTeeth(506,580+R,200,10,-1,.8);
 o+=`<ellipse cx="${576+R}" cy="170" rx="4" ry="2.4" fill="${dd}"/>`+hdEye(528,170,cu,.8);
 return [o,{top:[530,152],eye:[528,170],mouth:[[500,196],[586+R,186]],back:[[200,160],[260,154],[320,154],[380,158]],feet:[],arm:[440,224],clip:[body,tail,head]}];
};
// ---------- ICHTHYOSAUR / ORCA ----------
HD.ichthy=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=S.orca?'#f6f6f4':shade(c,.45),orc=S.orca;
 const body=orc?`M70 200 C110 150 260 128 400 136 C480 140 540 160 570 190 C560 214 520 228 460 232 C340 242 180 238 110 220 C86 214 74 208 70 200Z`:`M90 196 C140 160 280 140 400 148 C460 152 500 166 520 182 L596 176 L596 184 L520 196 C490 214 420 226 340 228 C220 230 130 218 90 196Z`;
 const tail=`M100 198 L30 120 C50 150 56 176 62 196 C56 214 50 240 30 276 Z`;
 let o='';
 o+=hdFin(orc?`M300 134 C306 90 318 52 330 20 C344 56 352 100 360 136Z`:`M300 146 C312 120 330 100 352 92 C354 114 360 132 372 148Z`,`url(#${u}d)`,dd);
 o+=hdFin(`M380 214 C384 238 372 262 352 290 C378 276 400 248 404 214Z`,shade(c,-.35),dd);
 o+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/>`;
 if(orc)o+=`<path d="M300 222 C380 232 480 228 556 198 C548 214 510 226 460 230 C400 236 340 236 300 222Z" fill="${l}"/><path d="M470 164 C490 156 516 158 530 168 C514 174 490 174 470 164Z" fill="${l}"/><path d="M240 214 C270 240 330 244 360 226 C320 226 270 222 240 214Z" fill="${l}"/><path d="M250 150 C280 144 310 146 330 156 C300 160 270 158 250 150Z" fill="#9a9aa8" opacity=".7"/>`;
 else o+=`<path d="M110 206 C220 226 380 228 516 192 C490 212 420 226 340 228 C230 230 150 222 110 206Z" fill="${l}" opacity=".75"/>`;
 o+=hdSkin(u);
 if(!orc)o+=`<path d="M520 184 L594 180" stroke="${dd}" stroke-width="2"/>`+hdTeeth(524,592,184,10,1,.5);
 else o+=`<path d="M520 200 Q546 204 566 194" stroke="${dd}" stroke-width="3" fill="none"/>`;
 o+=orc?`<ellipse cx="500" cy="176" rx="4" ry="3.4" fill="#0a0a0a"/><circle cx="501" cy="175" r="1" fill="#fff"/>`:hdEye(486,172,cu,.9);
 return [o,{top:[486,150],eye:orc?[500,176]:[486,172],mouth:orc?[[520,200],[564,196]]:[[524,184],[592,180]],back:[[200,150],[250,142],[400,146],[440,152]],feet:[],arm:[384,216],clip:[body,tail]}];
};
// ---------- WHALES ----------
HD.whale=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.45),blue=S.blue;
 const body=blue?`M60 200 C120 160 300 140 460 150 C540 156 586 176 596 196 C590 214 560 226 500 230 C360 240 180 236 100 216Z`:`M70 210 C120 176 260 160 360 160 L560 150 C590 152 598 170 598 200 C598 236 580 256 540 258 L380 252 C260 248 130 240 90 224Z`;
 const tail=`M90 210 C60 206 40 200 20 190 C30 170 34 150 30 128 C50 150 60 170 68 184 C80 196 84 204 90 210Z M90 214 C60 220 40 226 20 238 C30 258 34 278 30 300 C50 278 60 258 68 244 C80 232 84 222 90 214Z`;
 let o=`<path d="${tail}" fill="url(#${u}d)"/><path d="${body}" fill="url(#${u}g)"/>`;
 o+=blue?`<path d="M300 222 C400 232 520 228 590 204 C580 216 550 228 500 230 C420 236 340 236 300 222Z" fill="${l}" opacity=".7"/><g stroke="${dd}" stroke-width="1.5" opacity=".45">${[0,1,2,3,4,5,6].map(i=>`<path d="M${420+i*18} ${222-i*.8} L${560} ${210}"/>`).join('')}</g>`:`<path d="M380 250 C460 256 540 258 580 248 C560 256 520 258 480 258 C440 258 400 254 380 250Z" fill="${l}" opacity=".6"/>`;
 o+=hdSkin(u)+`<g clip-path="url(#${u}c)" fill="${l}" opacity=".25">${Array.from({length:40},(_,i)=>`<ellipse cx="${80+(i*41)%480}" cy="${160+(i*29)%70}" rx="${6+(i%4)*2}" ry="${3+(i%3)}"/>`).join('')}</g>`;
 if(!blue)o+=`<g stroke="${dd}" stroke-width="1.6" fill="none" opacity=".4">${[0,1,2,3,4,5].map(i=>`<path d="M${200+i*40} ${168+(i%2)*4} q10 6 20 0"/>`).join('')}</g><path d="M480 240 L590 236" stroke="${dd}" stroke-width="3"/>`+hdTeeth(490,580,240,8,-1,.8);
 o+=hdFin(blue?`M180 168 C186 158 192 150 200 146 C202 156 206 164 212 170Z`:`M220 162 q10 -14 22 -12 q-4 8 -2 14Z`,`url(#${u}d)`,dd);
 o+=hdFin(`M${blue?440:420} ${blue?220:246} C${blue?430:410} 250 ${blue?410:390} 272 380 290 C410 282 440 262 ${blue?460:440} ${blue?222:250}Z`,shade(c,-.3),dd);
 const ex=blue?520:470,ey=blue?196:214;
 o+=`<ellipse cx="${ex}" cy="${ey}" rx="5" ry="4" fill="#0a0a0a"/><circle cx="${ex+1.5}" cy="${ey-1.5}" r="1.2" fill="#fff"/>`;
 return [o,{top:[blue?520:540,blue?160:154],eye:[ex,ey],mouth:blue?[[480,214],[590,206]]:[[490,240],[580,236]],back:[[200,162],[280,156],[360,158],[440,154]],feet:[],arm:[430,240],clip:[body]}];
};
// ---------- SQUID ----------
HD.squid=(S,c,cu,u)=>{
 const dd=shade(c,-.5),l=shade(c,.35);
 const mantle=`M40 196 C60 160 140 140 250 150 C320 156 360 172 372 196 C360 220 320 236 250 242 C140 252 60 232 40 196Z`;
 const fins=`M60 196 L10 150 C30 170 36 186 40 196 C36 206 30 222 10 242Z`;
 let o=`<path d="${fins}" fill="url(#${u}d)"/>`;
 const arm=(y1,y2,len,w)=>`<path d="M370 ${y1} C430 ${y1-10} ${470} ${y2-20} ${370+len} ${y2} C${470} ${y2+6} 430 ${y1+12} 370 ${y1+w}Z" fill="url(#${u}g)"/>`;
 o+=[[180,150,150,10],[190,175,170,10],[200,205,175,10],[210,240,160,10],[220,268,140,9],[186,120,140,9]].map(a=>arm(...a)).join('');
 o+=`<path d="M372 196 C450 180 520 160 560 150" stroke="${shade(c,-.1)}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M372 206 C450 220 520 240 560 252" stroke="${shade(c,-.1)}" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="572" cy="146" rx="18" ry="9" fill="${c}" transform="rotate(-20 572 146)"/><ellipse cx="572" cy="256" rx="18" ry="9" fill="${c}" transform="rotate(20 572 256)"/>`;
 o+=`<g fill="${l}" opacity=".7">${Array.from({length:12},(_,i)=>`<circle cx="${400+i*12}" cy="${172+i*.4}" r="2"/><circle cx="${400+i*12}" cy="${236-i*.6}" r="2"/>`).join('')}${[[566,142],[576,150],[566,252],[576,260]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`;
 o+=`<path d="${mantle}" fill="url(#${u}g)"/><path d="M60 210 C140 238 260 244 360 210 C350 226 320 236 250 242 C150 252 80 236 60 210Z" fill="${l}" opacity=".5"/>`;
 o+=`<g clip-path="url(#${u}c)" fill="${dd}" opacity=".35">${Array.from({length:30},(_,i)=>`<circle cx="${70+(i*47)%290}" cy="${160+(i*31)%74}" r="${2+(i%3)*1.5}"/>`).join('')}</g>`;
 o+=`<ellipse cx="350" cy="190" rx="20" ry="18" fill="#f6f0e6"/><circle cx="352" cy="190" r="13" fill="#20140a"/><circle cx="352" cy="190" r="10" fill="#c8901a"/><circle cx="353" cy="190" r="6" fill="#0a0604"/><circle cx="357" cy="185" r="3" fill="#fff"/>`;
 return [o,{top:[300,150],eye:[352,190],mouth:[[372,190],[380,210]],back:[[120,152],[180,148],[240,150],[300,156]],feet:[],arm:[400,200],clip:[mantle]}];
};
// ---------- TURTLES ----------
HD.turtle=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.45),sea=!!S.sea,sc=shade(c,-.1);
 const shell=sea?`M150 210 C150 150 230 120 320 120 C410 120 470 156 470 210 C430 222 360 228 310 228 C250 228 190 224 150 210Z`:`M150 250 C146 150 220 100 310 100 C400 100 470 150 468 250 C420 262 360 266 310 266 C250 266 190 262 150 250Z`;
 const head=sea?`M466 196 C486 180 530 178 554 192 C566 200 564 214 552 218 C528 226 492 224 472 216Z`:`M460 232 C478 206 520 200 546 214 C560 222 558 238 544 242 C520 250 486 248 466 242Z`;
 let o=sea?'':hdSh(u,180);
 if(sea){const fl=(x,y,a,L,col)=>`<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y-12} C${x+L*.4} ${y-16} ${x+L*.8} ${y-6} ${x+L} ${y+4} C${x+L*.8} ${y+12} ${x+L*.4} ${y+12} ${x} ${y+12}Z" fill="${col}"/>`;o+=fl(400,214,40,120,`url(#${u}d)`)+fl(200,214,150,70,`url(#${u}d)`);}
 else o+=hdPillar(200,240,96,`url(#${u}d)`,-4,.9)+hdPillar(410,240,96,`url(#${u}d)`,4,.9);
 o+=`<path d="${head}" fill="url(#${u}g)"/>`;
 o+=`<path d="${shell}" fill="${sc}"/><path d="${sea?'M150 210 C190 224 250 228 310 228 C360 228 430 222 470 210 L466 220 C420 232 360 236 310 236 C250 236 190 232 154 220Z':'M150 250 C190 262 250 266 310 266 C360 266 420 262 468 250 L466 262 C420 274 360 278 310 278 C250 278 190 274 152 262Z'}" fill="${sea?'#e8d8a8':shade(c,.25)}"/>`;
 // scutes
 const y0=sea?120:100,y1=sea?228:266,mid=(y0+y1)/2;
 o+=`<g fill="none" stroke="${dd}" stroke-width="2.4" opacity=".7">${[0,1,2].map(i=>`<path d="M${240+i*70} ${mid-20} l30 -18 l30 18 l0 30 l-30 18 l-30 -18Z"/>`).join('')}<path d="M170 ${mid+10} L240 ${mid+10} M450 ${mid+10} L380 ${mid+10} M220 ${y0+30} L240 ${mid-20} M400 ${y0+30} L380 ${mid-20} M300 ${y0} L300 ${mid-38}"/></g>`;
 o+=`<g clip-path="url(#${u}c)">${[0,1,2].map(i=>`<path d="M${246+i*70} ${mid-16} l24 -14 l24 14 l0 24 l-24 14 l-24 -14Z" fill="${l}" opacity=".18"/>`).join('')}<rect x="0" y="0" width="600" height="380" fill="url(#${u}s)"/></g>`;
 if(S.dots)o+=`<g fill="#ffcf4a" opacity=".8">${Array.from({length:18},(_,i)=>`<circle cx="${190+(i*43)%250}" cy="${130+(i*29)%110}" r="3"/>`).join('')}</g>`;
 if(S.ridge)o+=[230,300,370].map(x=>`<path d="M${x-14} ${y0+20} l14 -22 l14 22Z" fill="${sc}" stroke="${dd}" stroke-width="1.5"/>`).join('');
 if(sea){const fl=(x,y,a,L,col)=>`<path transform="rotate(${a} ${x} ${y})" d="M${x} ${y-12} C${x+L*.4} ${y-16} ${x+L*.8} ${y-6} ${x+L} ${y+4} C${x+L*.8} ${y+12} ${x+L*.4} ${y+12} ${x} ${y+12}Z" fill="${col}"/>`;o+=fl(420,222,60,130,`url(#${u}g)`)+fl(220,222,130,80,`url(#${u}g)`);}
 else o+=hdPillar(240,246,100,`url(#${u}g)`,0,.95)+hdPillar(440,244,100,`url(#${u}g)`,6,.95);
 const ex=sea?526:518,ey=sea?194:220;
 o+=`<path d="M${sea?520:512} ${sea?212:238} Q540 ${sea?214:240} ${sea?556:550} ${sea?206:232}" stroke="${dd}" stroke-width="2" fill="none"/>`+(S.ridge?`<path d="M548 228 l10 8 l-12 4Z" fill="#3a3020"/>`:'');
 o+=hdEye(ex,ey,cu,.7);
 return [o,{top:[ex,ey-16],eye:[ex,ey],mouth:[[ex-6,ey+16],[ex+28,ey+12]],back:[[220,y0+30],[280,y0+6],[340,y0+6],[400,y0+30]],feet:sea?[]:[240,440],arm:[460,230],clip:[shell,head]}];
};
// ---------- CROCODILIANS ----------
HD.croc=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.45),thin=S.thin,wide=S.wide,round=S.round;
 const body=`M150 270 C170 230 260 214 360 216 C420 218 450 234 460 254 C452 276 420 290 360 292 C270 296 170 292 150 270Z`;
 const tail=`M160 262 C110 258 60 262 4 276 C60 290 110 296 168 292Z`;
 const head=thin?`M440 244 C460 232 490 232 500 240 L594 250 C600 254 598 262 590 264 L500 270 C470 274 448 268 440 256Z`:round?`M440 240 C470 226 540 226 580 240 C596 246 596 262 582 268 L500 276 C466 278 444 268 440 254Z`:wide?`M430 236 C466 220 540 222 590 238 C600 244 600 260 588 266 L500 278 C460 280 434 268 430 252Z`:`M440 240 C470 228 540 228 588 242 C598 246 598 260 588 264 L500 274 C466 276 444 268 440 254Z`;
 let o=hdSh(u,240,326);
 const leg=(x,y,col)=>`<path d="M${x-14} ${y} C${x-24} ${y+20} ${x-30} ${y+34} ${x-36} ${y+40} L${x-6} ${y+42} C${x-2} ${y+30} ${x+8} ${y+16} ${x+14} ${y}Z" fill="${col}"/><path d="M${x-40} ${y+42} l-10 4 M${x-34} ${y+44} l-6 8 M${x-26} ${y+44} l0 9" stroke="${hdClaw}" stroke-width="3" stroke-linecap="round"/>`;
 o+=leg(206,280,`url(#${u}d)`)+leg(410,278,`url(#${u}d)`);
 o+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 o+=`<path d="M170 282 C240 296 360 298 450 266 C440 282 410 292 360 292 C270 296 190 292 170 282Z" fill="${l}" opacity=".6"/>`;
 o+=hdSkin(u)+hdMarks(u,[[200,222,14,40],[250,216,14,42],[300,214,14,42],[350,216,14,42],[400,222,12,36],[100,260,10,26],[60,264,8,22]],dd,.3);
 o+=`<g fill="${shade(c,-.25)}" stroke="${dd}" stroke-width="1">${Array.from({length:12},(_,i)=>`<path d="M${180+i*22} ${220-Math.sin(i/11*Math.PI)*6} l7 -10 l7 10Z"/>`).join('')}${Array.from({length:12},(_,i)=>`<path d="M${150-i*12} ${262+i*1.1} l5 -${12-i*.6} l5 ${12-i*.6}Z"/>`).join('')}</g>`;
 o+=`<g fill="${shade(c,-.15)}">${Array.from({length:14},(_,i)=>`<ellipse cx="${190+(i%7)*36}" cy="${232+Math.floor(i/7)*14}" rx="9" ry="5"/>`).join('')}</g>`;
 o+=leg(236,284,`url(#${u}g)`)+leg(440,280,`url(#${u}g)`);
 const m0=thin?500:470,m1=thin?592:588;
 o+=`<path d="M450 256 L${m1} ${thin?258:254}" stroke="${dd}" stroke-width="2.4"/>`+hdTeeth(m0,m1-6,256,thin?16:12,1,thin?.6:.9)+hdTeeth(m0+6,m1-10,258,thin?14:10,-1,thin?.6:.8);
 if(thin)o+=`<ellipse cx="588" cy="252" rx="10" ry="8" fill="${shade(c,-.2)}"/>`;
 o+=`<ellipse cx="${thin?592:580}" cy="${thin?248:240}" rx="3.4" ry="2.2" fill="${dd}"/><path d="M470 234 q8 -10 20 -6" fill="${shade(c,-.1)}" stroke="${dd}" stroke-width="1"/>`;
 o+=hdEye(478,238,cu,.75);
 return [o,{top:[478,222],eye:[478,238],mouth:[[m0,256],[m1,254]],back:[[220,220],[280,212],[340,212],[400,220]],feet:[206,410],arm:[420,280],clip:[body,tail,head]}];
};
// ---------- SNAKES ----------
HD.snake=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.5),w=S.huge?30:S.hood?20:22,hood=S.hood;
 const spine=hood?[[40,330],[120,320],[200,334],[280,320],[330,300],[360,250],[370,190],[380,150]]:[[30,300],[110,330],[200,300],[290,330],[380,300],[450,290],[500,276]];
 // build ribbon path from spine with width taper
 const pts=[];for(let i=0;i<spine.length-1;i++){const [x0,y0]=spine[i],[x1,y1]=spine[i+1];for(let t=0;t<1;t+=.1){const x=x0+(x1-x0)*t,y=y0+(y1-y0)*t+Math.sin(t*Math.PI)*(i%2?-22:22)*(hood&&i>=4?0:1);pts.push([x,y])}}
 pts.push(spine[spine.length-1]);
 const N=pts.length,wid=i=>{const t=i/(N-1);return w*(t<.12?(.25+t/.12*.75):1)};
 const nrm=i=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(N-1,i+1)];const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;return [-dy/L,dx/L]};
 const up=pts.map((p,i)=>{const n=nrm(i),h=wid(i);return [p[0]+n[0]*h,p[1]+n[1]*h]}),dn=pts.map((p,i)=>{const n=nrm(i),h=wid(i);return [p[0]-n[0]*h,p[1]-n[1]*h]});
 const body='M'+up.map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L')+' L'+dn.reverse().map(p=>p.map(v=>v.toFixed(1)).join(' ')).join(' L')+'Z';
 const belly='M'+pts.map((p,i)=>{const n=nrm(i),h=wid(i)*.75;return (p[0]-n[0]*h).toFixed(1)+' '+(p[1]-n[1]*h).toFixed(1)}).join(' L');
 const [hx,hy]=spine[spine.length-1];
 let o=hdSh(u,240,346);
 if(S.rattle){const [tx,ty]=pts[0];o+=[0,1,2,3].map(i=>`<ellipse cx="${tx-8-i*9}" cy="${ty-2}" rx="7" ry="${9-i}" fill="#c8a878" stroke="#8a6a4a" stroke-width="1.4"/>`).join('');}
 o+=`<path d="${body}" fill="url(#${u}g)"/><path d="${belly}" stroke="${l}" stroke-width="${w*.6}" fill="none" opacity=".55" stroke-linecap="round"/>`;
 o+=hdSkin(u);
 if(S.spots)o+=`<g clip-path="url(#${u}c)" fill="${dd}" opacity=".55">${pts.filter((_,i)=>i%3===0).map(([x,y])=>`<ellipse cx="${x}" cy="${y-4}" rx="9" ry="6"/>`).join('')}</g>`;
 else o+=`<g clip-path="url(#${u}c)" fill="none" stroke="${dd}" stroke-width="5" opacity=".35">${pts.filter((_,i)=>i%4===0).map(([x,y],i)=>`<path d="M${x-3} ${y-w} L${x+3} ${y+w}"/>`).join('')}</g>`;
 if(S.collar){const [x,y]=pts[N-6];o+=`<ellipse cx="${x}" cy="${y}" rx="10" ry="${w}" fill="#ffd84a" opacity=".85"/>`;}
 if(hood)o+=`<path d="M${hx-14} ${hy+60} C${hx-56} ${hy+30} ${hx-52} ${hy-20} ${hx-10} ${hy-24} L${hx+14} ${hy-24} C${hx+56} ${hy-20} ${hx+60} ${hy+30} ${hx+18} ${hy+60}Z" fill="${shade(c,-.1)}"/><path d="M${hx-16} ${hy+20} q16 -14 32 0 M${hx-10} ${hy+34} q10 -8 20 0" stroke="${l}" stroke-width="3" fill="none" opacity=".7"/>`;
 const hd=`M${hx-24} ${hy} C${hx-20} ${hy-20} ${hx+20} ${hy-26} ${hx+44} ${hy-12} C${hx+56} ${hy-4} ${hx+54} ${hy+10} ${hx+40} ${hy+14} C${hx+16} ${hy+20} ${hx-16} ${hy+18} ${hx-24} ${hy}Z`;
 o+=`<path d="${hd}" fill="url(#${u}g)"/><path d="M${hx+10} ${hy+10} Q${hx+30} ${hy+14} ${hx+48} ${hy+6}" stroke="${dd}" stroke-width="2" fill="none"/>`;
 o+=`<path d="M${hx+50} ${hy+6} l22 2 l6 -6 M${hx+72} ${hy+8} l6 6" stroke="#c0303a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 o+=hdEye(hx+14,hy-6,cu,.65);
 return [o,{top:[hx+12,hy-20],eye:[hx+14,hy-6],mouth:[[hx+10,hy+10],[hx+48,hy+6]],back:pts.filter((_,i)=>i%10===5).slice(0,4).map(([x,y])=>[x,y-w]),feet:[],arm:null,clip:[body,hd]}];
};
// ---------- LIZARDS ----------
HD.lizard=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.45),cham=S.cham;
 const body=`M170 262 C180 220 260 204 350 206 C410 208 440 226 446 250 C440 274 410 288 350 290 C270 294 176 288 170 262Z`;
 const tail=cham?`M176 256 C130 256 96 264 80 284 C70 300 80 316 96 314 C110 312 112 298 102 294 C96 300 88 300 90 292 C98 280 130 278 178 286Z`:`M180 256 C120 254 60 262 4 280 C60 290 120 294 182 290Z`;
 const head=cham?`M430 232 C440 200 480 190 512 204 C534 214 540 232 530 244 C514 258 470 262 440 254Z`:`M432 236 C456 220 520 220 560 236 C572 242 572 256 560 260 L490 268 C460 270 440 262 432 250Z`;
 let o=hdSh(u,220,330);
 if(cham)o+=`<path d="M60 330 C200 318 400 318 590 326" stroke="#7a5a3a" stroke-width="12" stroke-linecap="round"/><path d="M100 326 q10 -8 20 -2 M400 322 q14 -10 26 -4" stroke="#5a8a3a" stroke-width="4" fill="none"/>`;
 if(S.sail)o+=`<path d="M200 214 C214 130 270 96 310 94 C350 96 392 136 404 216Z" fill="${shade(c,-.12)}"/><g stroke="${dd}" stroke-width="2.5" opacity=".55">${[226,256,286,316,346,376].map((x,i)=>`<path d="M${x} 214 L${x+4} ${[150,116,100,100,118,160][i]}"/>`).join('')}</g>`;
 const leg=(x,y,col)=>cham?`<path d="M${x-8} ${y} C${x-12} ${y+20} ${x-10} ${y+36} ${x-6} ${y+48} L${x+8} ${y+48} C${x+6} ${y+34} ${x+8} ${y+18} ${x+12} ${y}Z" fill="${col}"/><path d="M${x-10} ${y+50} q8 -8 18 0 M${x-4} ${y+48} q8 10 16 2" stroke="${shade(c,-.3)}" stroke-width="5" fill="none" stroke-linecap="round"/>`:`<path d="M${x-14} ${y} C${x-24} ${y+20} ${x-30} ${y+34} ${x-36} ${y+42} L${x-6} ${y+44} C${x-2} ${y+30} ${x+8} ${y+16} ${x+14} ${y}Z" fill="${col}"/><path d="M${x-40} ${y+44} l-10 4 M${x-34} ${y+46} l-6 8 M${x-26} ${y+46} l0 9" stroke="${hdClaw}" stroke-width="3" stroke-linecap="round"/>`;
 o+=leg(214,276,`url(#${u}d)`)+leg(404,274,`url(#${u}d)`);
 if(S.frill)o+=`<path d="M450 240 C430 180 450 150 476 150 C510 150 540 190 524 270 C500 300 460 296 450 240Z" fill="${shade(c,.1)}" stroke="${dd}" stroke-width="2"/><g stroke="#c0503a" stroke-width="2.5" opacity=".7">${[0,1,2,3,4,5].map(i=>`<path d="M470 236 L${450+i*16} ${160+Math.abs(i-2.5)*12}"/>`).join('')}</g><path d="M456 200 C470 180 500 176 516 190" stroke="#e8703a" stroke-width="6" fill="none" opacity=".6"/>`;
 o+=`<path d="${tail}" fill="url(#${u}g)"/><path d="${body}" fill="url(#${u}g)"/><path d="${head}" fill="url(#${u}g)"/>`;
 if(cham)o+=`<path d="M440 226 C446 190 470 176 492 180 C478 196 470 214 466 232Z" fill="${shade(c,-.1)}"/>`;
 o+=`<path d="M180 274 C240 292 360 294 440 262 C432 280 410 288 350 290 C270 294 196 290 180 274Z" fill="${l}" opacity=".6"/>`;
 o+=hdSkin(u)+hdMarks(u,[[210,210,14,40],[260,206,14,42],[310,204,14,42],[360,206,14,42],[100,258,10,26]],dd,.3);
 if(cham)o+=`<g clip-path="url(#${u}c)" stroke="${l}" stroke-width="3" opacity=".45">${[230,270,310,350,390].map(x=>`<path d="M${x} 210 L${x-6} 288"/>`).join('')}</g>`;
 if(S.thorns)o+=`<g fill="${shade(c,.15)}" stroke="${dd}" stroke-width="1">${Array.from({length:26},(_,i)=>{const x=190+(i%13)*20,y=i<13?214-Math.sin((i%13)/12*Math.PI)*8:242;return `<path d="M${x-6} ${y+4} L${x} ${y-14} L${x+6} ${y+4}Z"/>`}).join('')}<path d="M470 226 L480 204 L488 228Z M500 224 L512 204 L516 228Z"/></g>`;
 o+=leg(244,280,`url(#${u}g)`)+leg(432,276,`url(#${u}g)`);
 if(!cham)o+=`<path d="M450 252 L566 250" stroke="${dd}" stroke-width="2"/><path d="M566 250 l24 2 l6 -6 M590 252 l6 6" stroke="#c0303a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 else o+=`<path d="M470 248 Q500 254 528 242" stroke="${dd}" stroke-width="2" fill="none"/>`;
 if(cham)o+=`<circle cx="490" cy="222" r="14" fill="${c}" stroke="${dd}" stroke-width="1.5"/><circle cx="492" cy="222" r="6" fill="#20140a"/><circle cx="494" cy="220" r="2" fill="#fff"/>`;
 else o+=hdEye(480,238,cu,.75);
 return [o,{top:[480,222],eye:cham?[490,222]:[480,238],mouth:cham?[[470,248],[528,242]]:[[460,252],[560,250]],back:[[220,212],[280,206],[340,206],[400,214]],feet:cham?[]:[214,404],arm:[420,276],clip:[body,tail,head]}];
};
// ---------- MAMMALS ----------
HD.quad=(S,c,cu,u)=>{
 const dd=shade(c,-.55),l=shade(c,.4),ele=S.ele,gir=S.giraffe,bear=S.bear,hip=S.hippo,rh=S.horn,zeb=S.zebra,cat=S.mane||S.stripes||S.spots||(!ele&&!gir&&!bear&&!hip&&!rh&&!zeb&&!S.slim&&!S.wolf),deer=S.antler,fox=S.slim&&!S.spots&&!deer,wolf=S.wolf;
 const legH=gir?150:ele?120:hip?80:bear?96:deer||zeb?130:S.slim?120:104;
 const by=352-legH;
 const body=ele?`M150 ${by+30} C150 ${by-80} 260 ${by-110} 360 ${by-100} C440 ${by-92} 470 ${by-40} 466 ${by+10} C462 ${by+50} 420 ${by+66} 320 ${by+66} C230 ${by+66} 152 ${by+60} 150 ${by+30}Z`
  :hip?`M140 ${by+20} C140 ${by-70} 250 ${by-90} 340 ${by-86} C430 ${by-82} 470 ${by-40} 466 ${by+8} C462 ${by+50} 420 ${by+62} 320 ${by+62} C220 ${by+62} 142 ${by+52} 140 ${by+20}Z`
  :gir?`M220 ${by+10} C220 ${by-40} 280 ${by-70} 350 ${by-70} C410 ${by-70} 440 ${by-40} 438 ${by} C436 ${by+30} 410 ${by+44} 340 ${by+44} C270 ${by+44} 222 ${by+36} 220 ${by+10}Z`
  :bear?`M150 ${by+20} C150 ${by-56} 250 ${by-84} 340 ${by-80} C420 ${by-76} 460 ${by-40} 456 ${by+6} C452 ${by+44} 410 ${by+58} 320 ${by+58} C230 ${by+58} 152 ${by+50} 150 ${by+20}Z`
  :`M160 ${by+10} C160 ${by-44} 240 ${by-64} 330 ${by-62} C410 ${by-60} 450 ${by-36} 448 ${by} C446 ${by+32} 410 ${by+46} 320 ${by+46} C230 ${by+46} 162 ${by+38} 160 ${by+10}Z`;
 // head anchor
 let hx=470,hy=by-50;
 if(gir){hx=520;hy=by-210}else if(ele){hx=470;hy=by-60}else if(bear){hx=480;hy=by-40}else if(hip){hx=480;hy=by-30}else if(deer||zeb){hx=490;hy=by-90}
 const neck=gir?`M400 ${by-30} C420 ${by-100} 470 ${by-170} 506 ${by-214} L530 ${by-196} C500 ${by-150} 456 ${by-80} 430 ${by+6}Z`:deer||zeb?`M400 ${by-36} C430 ${by-70} 456 ${by-96} 476 ${by-104} L500 ${by-78} C480 ${by-60} 456 ${by-30} 436 ${by+4}Z`:wolf||fox||cat?`M404 ${by-40} C424 ${by-56} 446 ${by-62} 466 ${by-62} L474 ${by-20} C452 ${by-10} 432 ${by} 420 ${by+8}Z`:'';
 let o=hdSh(u,gir?160:200);
 const tailP=ele?`M160 ${by-10} C140 ${by+10} 136 ${by+40} 140 ${by+60}`:bear||hip?`M150 ${by} q-12 6 -10 16`:gir?`M224 ${by-10} C206 ${by+20} 204 ${by+60} 206 ${by+90}`:zeb||deer?`M166 ${by-20} C150 ${by} 146 ${by+30} 148 ${by+60}`:wolf||fox?`M164 ${by-20} C120 ${by-20} 96 ${by+20} 104 ${by+50}`:`M164 ${by-20} C120 ${by-10} 110 ${by+40} 120 ${by+70} Q126 ${by+82} 134 ${by+76}`;
 o+=`<path d="${tailP}" stroke="${shade(c,-.15)}" stroke-width="${wolf||fox?18:ele||gir||zeb||deer?6:8}" fill="none" stroke-linecap="round"/>`;
 if(S.mane||zeb||gir||ele)o+=`<circle cx="${(tailP.match(/([\d.]+) ([\d.]+)$/)||[0,0,0]).slice(1)[0]}" cy="0" r="0"/>`;
 // far legs
 const lg=(x,col,hoof)=>hdPillar(x,by+10,legH-10,col,0,ele||hip||bear?1.15:gir||deer||zeb||S.slim?.62:.8)+(hoof?`<path d="M${x-14} 346 h28 v6 h-28Z" fill="#3a3028"/>`:'');
 const hoof=gir||zeb||deer||rh;
 o+=lg(214,`url(#${u}d)`,hoof)+lg(404,`url(#${u}d)`,hoof);
 o+=`<path d="${body}" fill="url(#${u}g)"/>${neck?`<path d="${neck}" fill="url(#${u}g)"/>`:''}`;
 o+=`<path d="M180 ${by+30} C240 ${by+52} 360 ${by+56} 440 ${by+20} C430 ${by+40} 400 ${by+50} 320 ${by+50} C240 ${by+50} 190 ${by+44} 180 ${by+30}Z" fill="${l}" opacity="${ele||hip?.3:.6}"/>`;
 o+=`<g clip-path="url(#${u}c)"><rect x="-60" y="-200" width="720" height="600" fill="url(#${u}f)"/></g>`;
 // coat patterns
 if(S.stripes)o+=`<g clip-path="url(#${u}c)" fill="#1a1410" opacity=".85">${[190,224,258,292,326,360,394,428].map((x,i)=>`<path d="M${x} ${by-70} q-10 30 4 ${60+i%2*10} l9 -2 q-12 -30 -3 -${58+i%2*10}Z"/>`).join('')}</g>`;
 if(zeb)o+=`<g clip-path="url(#${u}c)" fill="#1a1a1a">${Array.from({length:13},(_,i)=>`<path d="M${180+i*22} ${by-80} q-8 40 6 ${110} l10 -2 q-12 -40 -4 -108Z"/>`).join('')}</g>`;
 if(S.spots)o+=`<g clip-path="url(#${u}c)" fill="#2a1a10" opacity=".75">${Array.from({length:40},(_,i)=>{const x=180+(i*37)%270,y=by-56+(i*23)%90;return S.slim?`<circle cx="${x}" cy="${y}" r="3.4"/>`:`<path d="M${x-6} ${y} a6 5 0 1 1 12 0 a6 5 0 1 1 -12 0" fill="none" stroke="#2a1a10" stroke-width="3"/>`}).join('')}</g>`;
 if(gir)o+=`<g clip-path="url(#${u}c)" fill="${shade(c,-.45)}" opacity=".85" stroke="${l}" stroke-width="3">${Array.from({length:22},(_,i)=>{const x=230+(i*41)%210,y=by-60+(i*29)%100;return `<path d="M${x} ${y} l18 -6 l12 12 l-6 16 l-20 2 l-8 -12Z"/>`}).join('')}${Array.from({length:8},(_,i)=>`<path d="M${420+i*12} ${by-30-i*24} l14 -4 l8 10 l-6 12 l-14 0Z"/>`).join('')}</g>`;
 if(S.panda)o+=`<path d="M300 ${by-80} C290 ${by-20} 300 ${by+40} 320 ${by+56} L380 ${by+56} C400 ${by+20} 406 ${by-40} 396 ${by-76}Z" fill="#1a1a1a" clip-path="url(#${u}c)"/>`;
 if(ele)o+=`<g stroke="${dd}" stroke-width="1.6" fill="none" opacity=".35">${Array.from({length:10},(_,i)=>`<path d="M${200+i*24} ${by-40+(i%3)*10} q10 4 20 0"/>`).join('')}</g>`;
 // near legs
 o+=lg(246,`url(#${u}g)`,hoof)+lg(434,`url(#${u}g)`,hoof);
 if(S.panda)o+=`<path d="M${434-18} ${by+10} h36 v${legH-12} h-36Z M${246-18} ${by+10} h36 v${legH-12} h-36Z" fill="#1a1a1a" opacity=".9"/>`;
 // heads
 let hd='',ex=hx+10,ey=hy,mouth,top;
 if(ele){hd=`<path d="M${hx-60} ${hy-10} C${hx-62} ${hy-80} ${hx+10} ${hy-96} ${hx+50} ${hy-70} C${hx+80} ${hy-50} ${hx+84} ${hy} ${hx+70} ${hy+30} C${hx+80} ${hy+80} ${hx+96} ${hy+130} ${hx+80} ${hy+160} C${hx+74} ${hy+170} ${hx+60} ${hy+166} ${hx+62} ${hy+154} C${hx+66} ${hy+120} ${hx+48} ${hy+80} ${hx+30} ${hy+46} C${hx} ${hy+40} ${hx-56} ${hy+30} ${hx-60} ${hy-10}Z" fill="url(#${u}g)"/><path d="M${hx-40} ${hy-60} C${hx-90} ${hy-70} ${hx-100} ${hy+10} ${hx-60} ${hy+40} C${hx-40} ${hy+50} ${hx-20} ${hy+30} ${hx-14} ${hy}Z" fill="${shade(c,-.12)}" stroke="${dd}" stroke-width="1.5"/><path d="M${hx+40} ${hy+40} C${hx+70} ${hy+50} ${hx+96} ${hy+40} ${hx+110} ${hy+20}" stroke="#fffaf0" stroke-width="${S.baby?0:10}" fill="none" stroke-linecap="round"/><g stroke="${dd}" stroke-width="1.5" opacity=".45">${[0,1,2,3,4,5].map(i=>`<path d="M${hx+52+i*2} ${hy+70+i*16} q8 2 14 -2"/>`).join('')}</g>`;ex=hx+30;ey=hy-30;mouth=[[hx+20,hy+40],[hx+40,hy+46]];top=[hx,hy-90];}
 else if(gir){hd=`<path d="M${hx-14} ${hy} C${hx-10} ${hy-24} ${hx+30} ${hy-30} ${hx+60} ${hy-14} L${hx+76} ${hy+4} C${hx+80} ${hy+14} ${hx+72} ${hy+22} ${hx+60} ${hy+20} L${hx+20} ${hy+24} C${hx} ${hy+24} ${hx-16} ${hy+16} ${hx-14} ${hy}Z" fill="url(#${u}g)"/><path d="M${hx} ${hy-20} l-4 -24 M${hx+14} ${hy-22} l0 -24" stroke="${shade(c,-.3)}" stroke-width="6" stroke-linecap="round"/><circle cx="${hx-4}" cy="${hy-46}" r="5" fill="#3a2a1a"/><circle cx="${hx+14}" cy="${hy-48}" r="5" fill="#3a2a1a"/><path d="M${hx-14} ${hy-6} l-18 -10 l6 16Z" fill="${c}"/>`;ex=hx+24;ey=hy-6;mouth=[[hx+50,hy+16],[hx+70,hy+14]];top=[hx+6,hy-40];}
 else if(bear){hd=`<path d="M${hx-30} ${hy} C${hx-30} ${hy-36} ${hx+10} ${hy-50} ${hx+40} ${hy-36} C${hx+60} ${hy-28} ${hx+76} ${hy-10} ${hx+80} ${hy+6} C${hx+80} ${hy+20} ${hx+60} ${hy+28} ${hx+30} ${hy+30} C${hx} ${hy+30} ${hx-30} ${hy+24} ${hx-30} ${hy}Z" fill="url(#${u}g)"/><circle cx="${hx-12}" cy="${hy-36}" r="12" fill="${S.panda?'#1a1a1a':c}"/><circle cx="${hx+20}" cy="${hy-42}" r="12" fill="${S.panda?'#1a1a1a':c}"/><ellipse cx="${hx+78}" cy="${hy+4}" rx="8" ry="6" fill="#1a1a1a"/>${S.panda?`<ellipse cx="${hx+34}" cy="${hy-10}" rx="14" ry="10" fill="#1a1a1a" transform="rotate(-20 ${hx+34} ${hy-10})"/>`:''}`;ex=hx+34;ey=hy-10;mouth=[[hx+50,hy+20],[hx+76,hy+16]];top=[hx+10,hy-46];}
 else if(hip){hd=`<path d="M${hx-30} ${hy} C${hx-30} ${hy-40} ${hx+20} ${hy-50} ${hx+50} ${hy-30} C${hx+90} ${hy-30} ${hx+110} ${hy} ${hx+106} ${hy+30} C${hx+100} ${hy+56} ${hx+40} ${hy+60} ${hx} ${hy+50} C${hx-24} ${hy+44} ${hx-30} ${hy+24} ${hx-30} ${hy}Z" fill="url(#${u}g)"/><ellipse cx="${hx+8}" cy="${hy-44}" rx="7" ry="9" fill="${c}"/><ellipse cx="${hx+90}" cy="${hy-6}" rx="5" ry="3.4" fill="${dd}"/><path d="M${hx+50} ${hy+40} Q${hx+80} ${hy+44} ${hx+104} ${hy+30}" stroke="${dd}" stroke-width="2.5" fill="none"/><path d="M${hx+70} ${hy+40} l4 10 l4 -9Z" fill="#fffaf0"/>`;ex=hx+30;ey=hy-26;mouth=[[hx+50,hy+40],[hx+104,hy+30]];top=[hx+20,hy-46];}
 else if(rh){hd=`<path d="M${hx-30} ${hy} C${hx-30} ${hy-36} ${hx+20} ${hy-44} ${hx+60} ${hy-24} L${hx+96} ${hy} C${hx+104} ${hy+14} ${hx+96} ${hy+30} ${hx+80} ${hy+32} L${hx+20} ${hy+36} C${hx-10} ${hy+36} ${hx-30} ${hy+24} ${hx-30} ${hy}Z" fill="url(#${u}g)"/><path d="M${hx+76} ${hy-14} C${hx+84} ${hy-50} ${hx+96} ${hy-70} ${hx+104} ${hy-80} C${hx+104} ${hy-50} ${hx+98} ${hy-24} ${hx+94} ${hy-6}Z M${hx+50} ${hy-30} l8 -22 l8 20Z" fill="#c8b898" stroke="#8a7a5a" stroke-width="1.5"/><ellipse cx="${hx-2}" cy="${hy-38}" rx="6" ry="12" fill="${c}"/><g stroke="${dd}" stroke-width="1.5" fill="none" opacity=".45"><path d="M${hx} ${hy+10} q10 6 22 2 M${hx+4} ${hy+20} q12 6 26 2"/></g>`;ex=hx+30;ey=hy-14;mouth=[[hx+60,hy+30],[hx+92,hy+26]];top=[hx+10,hy-40];}
 else if(deer||zeb){hd=`<path d="M${hx-20} ${hy} C${hx-16} ${hy-24} ${hx+20} ${hy-30} ${hx+44} ${hy-16} L${hx+76} ${hy+10} C${hx+82} ${hy+20} ${hx+74} ${hy+30} ${hx+62} ${hy+28} L${hx+20} ${hy+26} C${hx} ${hy+26} ${hx-20} ${hy+16} ${hx-20} ${hy}Z" fill="url(#${u}g)"/><path d="M${hx-6} ${hy-16} l-6 -24 l12 18Z" fill="${c}" stroke="${dd}" stroke-width="1"/><ellipse cx="${hx+70}" cy="${hy+16}" rx="5" ry="4" fill="#1a1a1a"/>${zeb?`<path d="M${hx-20} ${hy-10} L${hx-80} ${hy+70}" stroke="#1a1a1a" stroke-width="14"/><g fill="#1a1a1a">${[0,1,2,3].map(i=>`<path d="M${hx+i*12} ${hy-18} l6 0 l-2 40 l-6 0Z"/>`).join('')}</g>`:''}${deer?`<g stroke="#a88a5a" stroke-width="5" fill="none" stroke-linecap="round"><path d="M${hx} ${hy-22} C${hx-10} ${hy-60} ${hx-30} ${hy-80} ${hx-50} ${hy-90} M${hx-12} ${hy-50} l-20 -6 M${hx-24} ${hy-70} l-8 -20 M${hx+12} ${hy-22} C${hx+16} ${hy-60} ${hx+30} ${hy-84} ${hx+44} ${hy-96} M${hx+18} ${hy-56} l18 -8 M${hx+28} ${hy-76} l14 -4"/></g>`:''}`;ex=hx+18;ey=hy-6;mouth=[[hx+50,hy+22],[hx+72,hy+20]];top=[hx+6,hy-30];}
 else if(wolf||fox){hd=`<path d="M${hx-30} ${hy+20} l-10 12 l16 -5 l-4 13 l14 -10Z" fill="${c}"/><path d="M${hx-14} ${hy-12} L${hx-10} ${hy-52} L${hx+10} ${hy-20}Z M${hx+6} ${hy-18} L${hx+24} ${hy-56} L${hx+28} ${hy-12}Z" fill="${c}"/><path d="M${hx-10} ${hy-18} L${hx-8} ${hy-40} L${hx+2} ${hy-22}Z M${hx+12} ${hy-20} L${hx+22} ${hy-44} L${hx+24} ${hy-18}Z" fill="${S.glow?'#7a3a8a':'#c88a8a'}" opacity=".7"/><path d="M${hx-30} ${hy+10} C${hx-24} ${hy-18} ${hx+6} ${hy-24} ${hx+30} ${hy-10} L${hx+66} ${hy} C${hx+74} ${hy+6} ${hx+68} ${hy+14} ${hx+60} ${hy+16} L${hx+30} ${hy+24} C${hx} ${hy+30} ${hx-28} ${hy+26} ${hx-30} ${hy+10}Z" fill="url(#${u}g)"/><ellipse cx="${hx+66}" cy="${hy+2}" rx="6" ry="4.5" fill="#15151c"/><path d="M${hx+30} ${hy+18} Q${hx+46} ${hy+20} ${hx+64} ${hy+12}" stroke="${dd}" stroke-width="2" fill="none"/>${S.fangs?`<path d="M${hx+38} ${hy+18} l3 9 l3 -9Z M${hx+52} ${hy+16} l3 8 l3 -8Z" fill="#fff"/>`:''}<path d="M${hx+30} ${hy+18} C${hx+10} ${hy+26} ${hx-10} ${hy+24} ${hx-20} ${hy+16}" fill="${l}" opacity=".6"/>`;ex=hx+20;ey=hy-4;mouth=[[hx+30,hy+18],[hx+62,hy+12]];top=[hx+6,hy-30];}
 else {// cats
  if(S.mane)hd+=`<path d="M${hx-40} ${hy} C${hx-50} ${hy-50} ${hx-10} ${hy-74} ${hx+24} ${hy-64} C${hx+50} ${hy-56} ${hx+60} ${hy-30} ${hx+56} ${hy} C${hx+60} ${hy+40} ${hx+30} ${hy+60} ${hx} ${hy+56} C${hx-30} ${hy+52} ${hx-46} ${hy+30} ${hx-40} ${hy}Z" fill="${shade(c,-.3)}"/><g stroke="${shade(c,-.5)}" stroke-width="2.5" fill="none" opacity=".5">${Array.from({length:12},(_,i)=>{const a=i/12*Math.PI*2;return `<path d="M${hx+8+Math.cos(a)*30} ${hy-4+Math.sin(a)*30} q${Math.cos(a)*14} ${Math.sin(a)*10} ${Math.cos(a)*24} ${Math.sin(a)*24}"/>`}).join('')}</g>`;
  hd+=`<path d="M${hx-12} ${hy-22} C${hx-16} ${hy-40} ${hx-6} ${hy-48} ${hx+4} ${hy-40}Z M${hx+20} ${hy-30} C${hx+22} ${hy-48} ${hx+34} ${hy-50} ${hx+38} ${hy-36}Z" fill="${c}" stroke="${dd}" stroke-width="1.5"/>`;
  hd+=`<path d="M${hx-20} ${hy} C${hx-20} ${hy-30} ${hx+10} ${hy-40} ${hx+36} ${hy-30} C${hx+56} ${hy-22} ${hx+66} ${hy-4} ${hx+64} ${hy+10} C${hx+62} ${hy+28} ${hx+40} ${hy+36} ${hx+16} ${hy+34} C${hx-10} ${hy+32} ${hx-20} ${hy+18} ${hx-20} ${hy}Z" fill="url(#${u}g)"/><path d="M${hx+30} ${hy+8} C${hx+40} ${hy+30} ${hx+60} ${hy+28} ${hx+64} ${hy+12}" fill="${l}" opacity=".8"/><path d="M${hx+56} ${hy+2} l8 0 l-4 6Z" fill="#c87a7a"/><path d="M${hx+60} ${hy+8} q-2 8 -10 10 M${hx+60} ${hy+8} q4 8 2 12" stroke="${dd}" stroke-width="1.6" fill="none"/><g stroke="#fff" stroke-width="1" opacity=".7"><path d="M${hx+50} ${hy+12} l-26 -2 M${hx+50} ${hy+15} l-24 4 M${hx+64} ${hy+12} l20 -4 M${hx+64} ${hy+15} l20 2"/></g>`;
  if(S.stripes)hd+=`<g fill="#1a1410" opacity=".85"><path d="M${hx} ${hy-30} l4 14 l4 -14Z M${hx+14} ${hy-34} l3 12 l3 -12Z M${hx-14} ${hy-8} l14 4 l-14 4Z"/></g>`;
  if(S.slim)hd+=`<path d="M${hx+34} ${hy-6} C${hx+34} ${hy+10} ${hx+44} ${hy+22} ${hx+50} ${hy+24}" stroke="#1a1410" stroke-width="2.5" fill="none"/>`;
  ex=hx+30;ey=hy-10;mouth=[[hx+40,hy+22],[hx+62,hy+18]];top=[hx+10,hy-40];
 }
 o+=hd;
 if(!ele&&!bear&&!hip)o+=`<path d="M${ex-8} ${ey-6} Q${ex} ${ey-12} ${ex+9} ${ey-6}" stroke="${dd}" stroke-width="2.4" fill="none" opacity=".6"/>`;
 o+=cu.eyes==='scary'?hdEye(ex,ey,cu,.6):`<ellipse cx="${ex}" cy="${ey}" rx="${S.glow?7:5.5}" ry="${S.glow?6.5:5}" fill="#20140a"/><ellipse cx="${ex}" cy="${ey}" rx="${S.glow?6:4.6}" ry="${S.glow?5.6:4.2}" fill="${S.glow?'#b8ff6a':cat?'#d8b020':'#6a4a2a'}"/><ellipse cx="${ex+.4}" cy="${ey}" rx="${cat?1.4:2.4}" ry="${cat?3.8:2.4}" fill="#0a0604"/><circle cx="${ex+1.8}" cy="${ey-1.6}" r="1.3" fill="#fff"/>${S.glow?`<circle cx="${ex}" cy="${ey}" r="14" fill="${S.glow?'#b8ff6a':''}" opacity=".25"/>`:''}`;
 return [o,{top,eye:[ex,ey],mouth,back:[[220,by-56],[280,by-64],[340,by-62],[400,by-50]],feet:[246,434],arm:[440,by+20],clip:[body,neck||body]}];
};
// ---------- ROBOT PTEROSAURS ----------
HD.ptero=(S,c,cu,u)=>{
 const dd=shade(c,-.5),l=shade(c,.45),met=shade(c,.25);
 const nl=S.longneck?34:0,bh=S.bighead?1.18:1;
 const body=`M250 200 C262 176 320 168 360 180 C384 188 392 206 384 220 C372 236 320 240 280 232 C258 226 246 214 250 200Z`;
 const wingF=`M330 186 L250 60 L130 34 C160 70 170 100 168 130 C200 130 230 150 250 176 C260 188 290 196 330 200Z`;
 const wingB=`M300 186 L380 50 L520 24 C490 60 470 96 468 128 C440 130 410 150 380 178 C370 190 340 196 300 200Z`;
 let o='<g transform="translate(0 40)">';
 o+=`<path d="${wingB}" fill="${shade(c,-.25)}" opacity=".95"/><path d="M380 50 L370 190 M450 36 L410 160 M500 30 L440 140" stroke="${dd}" stroke-width="2" opacity=".5"/>`;
 if(S.vane)o+=`<path d="M252 206 C200 210 150 214 100 216" stroke="${dd}" stroke-width="4"/><path d="M100 216 l-22 -12 l-8 22Z" fill="${met}" stroke="${dd}" stroke-width="2"/>`;
 else o+=`<path d="M252 206 C230 208 210 210 190 212" stroke="${dd}" stroke-width="4"/>`;
 o+=`<path d="M290 230 L276 276 L262 290 M330 234 L324 280 L312 294" stroke="${dd}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M262 290 l-10 4 M312 294 l-10 4" stroke="#20242a" stroke-width="4" stroke-linecap="round"/>`;
 o+=`<path d="${body}" fill="url(#${u}g)"/><path d="M264 216 C300 234 350 234 380 216" stroke="${l}" stroke-width="3" fill="none" opacity=".6"/>`;
 o+=`<g fill="${l}" opacity=".9">${[[280,196],[310,190],[340,192],[360,204]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g><path d="M300 200 h40 v14 h-40Z" fill="#1a2030" stroke="${dd}" stroke-width="1.5"/><circle cx="310" cy="207" r="3" fill="#5ae0ff"/><circle cx="320" cy="207" r="3" fill="#ffd34a"/><circle cx="330" cy="207" r="3" fill="#ff6a8a"/>`;
 // neck + head
 const nx=380,ny=196;
 o+=`<path d="M${nx-6} ${ny-8} C${nx+20} ${ny-30-nl} ${nx+40} ${ny-50-nl} ${nx+56} ${ny-60-nl} L${nx+66} ${ny-46-nl} C${nx+50} ${ny-30-nl} ${nx+30} ${ny-10} ${nx+10} ${ny+12}Z" fill="url(#${u}g)"/>${nl?`<g stroke="${dd}" stroke-width="1.5" opacity=".6">${[0,1,2,3].map(i=>`<path d="M${nx+10+i*12} ${ny-14-i*22} l12 6"/>`).join('')}</g>`:''}`;
 const hx=nx+60,hy=ny-58-nl;
 const hd=`M${hx-16} ${hy} C${hx-14} ${hy-18*bh} ${hx+14} ${hy-22*bh} ${hx+40} ${hy-12*bh} L${hx+110*bh} ${hy+2} L${hx+40} ${hy+16*bh} C${hx+14} ${hy+20*bh} ${hx-16} ${hy+14} ${hx-16} ${hy}Z`;
 if(S.crest==='back')o+=`<path d="M${hx-10} ${hy-6} L${hx-80} ${hy-34} L${hx+10} ${hy-14}Z" fill="${met}" stroke="${dd}" stroke-width="2"/>`;
 if(S.crest==='tall')o+=`<path d="M${hx} ${hy-12} C${hx-10} ${hy-50} ${hx+10} ${hy-80} ${hx+30} ${hy-90} C${hx+30} ${hy-60} ${hx+30} ${hy-34} ${hx+24} ${hy-12}Z" fill="#e0405a" stroke="${dd}" stroke-width="2"/>`;
 if(S.crest==='sail')o+=`<path d="M${hx+10} ${hy-12} C${hx} ${hy-60} ${hx+40} ${hy-96} ${hx+90} ${hy-90} C${hx+70} ${hy-60} ${hx+60} ${hy-30} ${hx+50} ${hy-10}Z" fill="#e0405a" stroke="${dd}" stroke-width="2"/><path d="M${hx+20} ${hy-20} L${hx+60} ${hy-80} M${hx+36} ${hy-16} L${hx+76} ${hy-70}" stroke="#fff" stroke-width="2" opacity=".5"/>`;
 o+=`<path d="${hd}" fill="url(#${u}g)"/><path d="M${hx+20} ${hy+6} L${hx+104*bh} ${hy+3}" stroke="${dd}" stroke-width="2"/>`+(S.toothy?hdTeeth(hx+24,hx+96*bh,hy+5,9,1,.6):'');
 o+=`<circle cx="${hx+8}" cy="${hy-2}" r="${7*bh}" fill="#1a2030"/><circle cx="${hx+8}" cy="${hy-2}" r="${5*bh}" fill="#5ae0ff"/><circle cx="${hx+10}" cy="${hy-4}" r="1.8" fill="#fff"/><circle cx="${hx+8}" cy="${hy-2}" r="${12*bh}" fill="#5ae0ff" opacity=".2"/>`;
 o+=`<path d="${wingF}" fill="url(#${u}g)"/><path d="M250 60 L300 196 M190 46 L250 176 M150 40 L190 140" stroke="${dd}" stroke-width="2" opacity=".55"/><path d="M250 60 L130 34" stroke="${l}" stroke-width="4" opacity=".7"/>`;
 o+=`<g fill="${l}">${[[250,62],[200,52],[160,44],[230,120],[200,100],[270,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g><path d="M250 60 l-6 -10 l12 4Z" fill="#20242a"/>`;
 o+='</g>';return [o,{top:[hx+10,hy+22],eye:[hx+8,hy+38],mouth:[[hx+24,hy+46],[hx+100*bh,hy+43]],back:[[290,216],[330,212],[360,218]],feet:[],arm:[340,230],clip:[body,hd].map(d=>d)}];
};

// ---------- FANTASY FIGURES (Shadow Mountains) ----------
HD.figure=(S,c,cu,u)=>{
 const dd=shade(c,-.5),l=shade(c,.3);let o=hdSh(u,S.troll?150:S.skulk?90:100);
 const eyes=(x1,x2,y,r,ir,glow)=>[x1,x2].map(x=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.85}" fill="${glow?ir:'#f6f0e0'}"/>${glow?`<circle cx="${x}" cy="${y}" r="${r*2.2}" fill="${ir}" opacity=".25"/>`:`<circle cx="${x+r*.1}" cy="${y}" r="${r*.62}" fill="${ir}"/><circle cx="${x+r*.12}" cy="${y}" r="${r*.32}" fill="#0a0604"/><circle cx="${x+r*.32}" cy="${y-r*.28}" r="${r*.2}" fill="#fff"/>`}`).join('');
 let A={feet:[]},clip=[];
 if(S.troll){
  const body=`M196 300 C180 200 220 130 300 124 C380 130 420 200 404 300 C380 320 220 320 196 300Z`;clip=[body];
  o+=`<path d="M232 290 C226 320 228 340 222 352 L276 352 C280 330 284 310 282 290Z M318 290 C316 310 320 330 324 352 L378 352 C372 340 374 320 368 290Z" fill="url(#${u}d)"/><path d="M214 352 h68 v-8 c-10 -6 -54 -6 -68 0Z M318 352 h68 v-8 c-14 -6 -58 -6 -68 0Z" fill="${shade(c,-.35)}"/>`;
  o+=`<path d="M210 170 C170 200 156 250 164 300 C170 314 190 312 192 296 C190 256 200 220 226 196Z" fill="url(#${u}g)"/>`;
  o+=`<path d="${body}" fill="url(#${u}g)"/><path d="M240 230 C260 300 340 300 360 230 C360 280 340 306 300 306 C260 306 240 280 240 230Z" fill="${l}" opacity=".45"/>`;
  o+=`<g clip-path="url(#${u}c)"><rect width="600" height="380" fill="url(#${u}f)"/></g>`;
  o+=`<path d="M200 270 Q300 290 400 270 L402 290 Q300 310 198 290Z" fill="#6a4a2a"/><path d="M220 290 l10 30 l10 -28 M260 296 l8 28 l10 -26 M340 296 l8 26 l10 -28 M370 290 l8 28 l8 -30" fill="#7a5a3a" stroke="#4a3018" stroke-width="1.5"/>`;
  o+=`<path d="M390 170 C430 190 446 230 444 266 C442 282 424 284 420 270 C420 240 410 214 380 196Z" fill="url(#${u}g)"/>`;
  o+=`<path d="M420 280 L470 60 C474 40 500 40 506 56 L460 290Z" fill="#7a5a3a" stroke="#4a3018" stroke-width="2"/><ellipse cx="490" cy="70" rx="30" ry="40" fill="#8a6a42" stroke="#4a3018" stroke-width="2"/><g fill="#5a8a3a" opacity=".7"><circle cx="480" cy="60" r="7"/><circle cx="500" cy="84" r="5"/></g><g fill="#c8b898">${[[470,50],[508,62],[476,96],[504,104]].map(([x,y])=>`<path d="M${x} ${y} l-8 -6 l4 10Z"/>`).join('')}</g>`;
  o+=`<ellipse cx="430" cy="272" rx="22" ry="18" fill="${c}"/>`;
  o+=`<path d="M250 136 C246 80 270 52 300 52 C330 52 354 80 350 136 C340 160 320 170 300 170 C280 170 260 160 250 136Z" fill="url(#${u}g)"/>`;
  o+=`<path d="M246 96 l-24 -12 l20 22Z M354 96 l24 -12 l-20 22Z" fill="${c}"/>`;
  o+=`<path d="M262 92 Q280 80 296 90 M304 90 Q320 80 338 92" stroke="${dd}" stroke-width="7" fill="none" stroke-linecap="round"/>`+eyes(280,320,100,7,'#c8a020');
  o+=`<path d="M300 100 C290 120 282 136 294 140 C304 142 314 136 306 118Z" fill="${shade(c,-.12)}"/><circle cx="292" cy="126" r="3" fill="${dd}" opacity=".5"/><circle cx="312" cy="112" r="2.6" fill="${dd}" opacity=".5"/>`;
  o+=`<path d="M272 148 Q300 162 328 148" stroke="${dd}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M278 150 l4 -14 l5 14Z M316 150 l5 -14 l4 14Z" fill="#f4ecd4"/>`;
  o+=`<path d="M276 58 l4 -14 M296 52 l0 -16 M318 56 l4 -14" stroke="${dd}" stroke-width="3" stroke-linecap="round"/>`;
  A={top:[300,50],eye:[-999,-999],mouth:[[280,150],[320,150]],back:[[250,150],[300,130],[350,150]],feet:[],arm:null};
 } else if(S.orc){
  const body=`M226 300 C214 220 240 150 300 146 C360 150 386 220 374 300Z`;clip=[body];
  o+=`<path d="M254 290 L248 352 L290 352 L292 290Z M308 290 L310 352 L352 352 L346 290Z" fill="#3a3a44"/><path d="M244 352 h50 v-10 h-50Z M306 352 h50 v-10 h-50Z" fill="#2a2a30"/>`;
  o+=`<path d="M232 170 C200 200 190 240 196 280" stroke="${c}" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="${body}" fill="url(#${u}g)"/>`;
  o+=`<path d="M236 170 H364 L370 290 H230Z" fill="#5a5a68"/>${[190,220,250].map(y=>`<path d="M234 ${y} H366" stroke="#3a3a48" stroke-width="4"/>`).join('')}<g fill="#8a8a98">${[[250,180],[350,180],[250,240],[350,240],[300,210]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`;
  o+=`<path d="M220 160 C230 140 260 140 270 160 L262 186 L224 186Z M380 160 C370 140 340 140 330 160 L338 186 L376 186Z" fill="#6a6a78" stroke="#3a3a48" stroke-width="2"/>${[[232,148],[250,142],[368,148],[350,142]].map(([x,y])=>`<path d="M${x-5} ${y+6} L${x} ${y-14} L${x+5} ${y+6}Z" fill="#a8a8b4"/>`).join('')}`;
  o+=`<path d="M368 170 C400 200 410 240 404 280" stroke="${c}" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="M404 290 L440 110 L452 96 L456 116 L420 296Z" fill="#b8b8c4" stroke="#5a5a68" stroke-width="2"/><path d="M432 150 l8 -6 M426 180 l8 -6 M420 210 l8 -6" stroke="#5a5a68" stroke-width="2"/><path d="M392 286 H434 V298 H392Z" fill="#6a4a2a"/><circle cx="404" cy="282" r="14" fill="${c}"/>`;
  o+=`<path d="M258 150 C254 104 274 80 300 80 C326 80 346 104 342 150 C334 172 316 180 300 180 C284 180 266 172 258 150Z" fill="url(#${u}g)"/>`;
  o+=`<path d="M256 120 Q256 70 300 66 Q344 70 344 120 L344 104 Q300 96 256 104Z" fill="#4a4a58"/>${[266,284,300,316,334].map(x=>`<path d="M${x-6} ${78+Math.abs(x-300)*.3} L${x} ${48+Math.abs(x-300)*.4} L${x+6} ${78+Math.abs(x-300)*.3}Z" fill="#8a8a98" stroke="#3a3a48" stroke-width="1"/>`).join('')}<path d="M298 100 V150" stroke="#4a4a58" stroke-width="8"/>`;
  o+=`<path d="M270 118 L292 126 M330 118 L308 126" stroke="${dd}" stroke-width="5" stroke-linecap="round"/>`+eyes(282,318,128,5.5,'#e04020');
  o+=`<path d="M276 158 Q300 168 324 158" stroke="${dd}" stroke-width="4" fill="none"/><path d="M282 162 l4 -16 l5 16Z M310 162 l5 -16 l4 16Z" fill="#f4ecd4"/><path d="M326 116 l10 20" stroke="${shade(c,-.3)}" stroke-width="2.5"/>`;
  A={top:[300,48],eye:[-999,-999],mouth:[[282,160],[318,160]],back:[[250,170],[300,150],[350,170]],feet:[],arm:null};
 } else if(S.goblin){
  const body=`M250 320 C244 260 262 220 300 218 C338 220 356 260 350 320Z`;clip=[body];
  o+=`<path d="M272 310 L266 346 L286 346 L290 310Z M310 310 L314 346 L334 346 L328 310Z" fill="url(#${u}d)"/><path d="M256 352 q10 -10 34 -6 l0 6Z M310 352 l0 -6 q24 -4 34 6Z" fill="${shade(c,-.3)}"/>`;
  o+=`<path d="M256 236 C232 256 228 284 236 306" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="${body}" fill="url(#${u}g)"/><path d="M252 260 L348 260 L356 330 L340 316 L328 334 L312 316 L300 336 L288 316 L272 334 L260 316 L244 330Z" fill="#7a5a3a"/><path d="M270 280 l60 0 M266 300 l68 0" stroke="#5a3a1a" stroke-width="2" opacity=".6"/><path d="M252 262 H348" stroke="#4a3018" stroke-width="5"/>`;
  o+=`<path d="M344 236 C366 254 372 282 364 304" stroke="${c}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M362 306 L388 270 L394 274 L370 310Z" fill="#c8c8d0" stroke="#6a6a78" stroke-width="1.5"/><circle cx="364" cy="306" r="7" fill="${c}"/>`;
  o+=`<path d="M246 176 L180 140 L206 178 L184 188 L250 198Z M354 176 L420 140 L394 178 L416 188 L350 198Z" fill="${c}" stroke="${dd}" stroke-width="1.5"/><path d="M240 180 L200 158 L222 184Z M360 180 L400 158 L378 184Z" fill="#d88a8a" opacity=".6"/>`;
  o+=`<path d="M250 190 C246 146 270 124 300 124 C330 124 354 146 350 190 C344 214 324 226 300 226 C276 226 256 214 250 190Z" fill="url(#${u}g)"/><g clip-path="url(#${u}c)"></g>`;
  o+=`<path d="M266 162 Q282 154 294 164 M306 164 Q318 154 334 162" stroke="${dd}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`+eyes(282,318,172,7,'#e8c020');
  o+=`<path d="M300 172 C312 186 324 196 314 202 C306 206 298 200 296 192Z" fill="${shade(c,-.1)}"/>`;
  o+=`<path d="M272 204 Q300 220 328 204 Q320 216 300 218 Q280 216 272 204Z" fill="#3a1a1a"/><g fill="#f4ecd4">${[280,288,296,304,312,320].map(x=>`<path d="M${x-3} 206 l3 6 l3 -6Z"/>`).join('')}</g>`;
  A={top:[300,122],eye:[-999,-999],mouth:[[280,208],[320,208]],back:[[270,224],[300,218],[330,224]],feet:[],arm:null};
 } else if(S.skulk){
  const body=`M250 300 C240 260 256 222 300 218 C344 222 360 260 350 300 C340 320 260 320 250 300Z`;clip=[body];
  o+=`<path d="M258 300 C230 300 220 330 236 350 L276 350 C270 336 274 320 284 314Z M342 300 C370 300 380 330 364 350 L324 350 C330 336 326 320 316 314Z" fill="url(#${u}d)"/><path d="M226 352 q14 -8 30 -4 q12 -2 20 4Z M374 352 q-14 -8 -30 -4 q-12 -2 -20 4Z" fill="${shade(c,-.25)}"/>`;
  o+=`<path d="${body}" fill="url(#${u}g)"/><g stroke="${dd}" stroke-width="2" fill="none" opacity=".45">${[0,1,2,3].map(i=>`<path d="M${276} ${240+i*12} q24 6 48 0"/>`).join('')}</g>`;
  o+=`<path d="M266 290 L334 290 L328 316 L272 316Z" fill="#8a7a6a"/><path d="M270 300 l60 0" stroke="#5a4a3a" stroke-width="2"/>`;
  o+=`<path d="M262 236 C236 240 228 220 238 196 C244 184 256 182 262 190" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M338 236 C362 240 372 222 366 200 C362 188 350 184 344 192" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  o+=`<circle cx="300" cy="188" r="10" fill="none" stroke="#ffcf2a" stroke-width="6"/><circle cx="300" cy="188" r="16" fill="#ffe27a" opacity=".3"/><path d="M296 180 l3 -3 l3 3" stroke="#fff" stroke-width="2" fill="none"/>`;
  o+=`<path d="M256 192 C266 202 280 200 290 192 M310 192 C320 200 334 202 344 192" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="M244 140 C240 90 266 64 300 64 C334 64 360 90 356 140 C350 168 326 182 300 182 C274 182 250 168 244 140Z" fill="url(#${u}g)"/>`;
  o+=`<path d="M244 130 l-26 -14 l22 26Z M356 130 l26 -14 l-22 26Z" fill="${c}"/>`;
  o+=`<path d="M276 66 C270 50 262 40 252 36 M300 64 C302 46 300 34 296 26 M318 66 C328 52 338 46 348 46" stroke="#3a3a2a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  o+=`<ellipse cx="276" cy="124" rx="19" ry="22" fill="#eef8ff"/><ellipse cx="324" cy="124" rx="19" ry="22" fill="#eef8ff"/><circle cx="278" cy="126" r="13" fill="#5aa0c8"/><circle cx="326" cy="126" r="13" fill="#5aa0c8"/><circle cx="278" cy="126" r="7" fill="#0a1218"/><circle cx="326" cy="126" r="7" fill="#0a1218"/><circle cx="283" cy="120" r="4" fill="#fff"/><circle cx="331" cy="120" r="4" fill="#fff"/>`;
  o+=`<path d="M258 104 Q276 96 292 104 M308 104 Q324 96 342 104" stroke="${dd}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M296 146 q4 4 8 0" stroke="${dd}" stroke-width="2" fill="none"/>`;
  o+=`<path d="M280 160 Q300 170 320 160" stroke="${dd}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M290 162 l3 6 l3 -5Z M304 163 l3 5 l3 -6Z" fill="#f4ecd4"/>`;
  A={top:[300,60],eye:[-999,-999],mouth:[[286,162],[314,162]],back:[[270,224],[300,218],[330,224]],feet:[],arm:null};
 } else {// shadow rider
  const body=`M236 352 C230 270 244 170 300 150 C356 170 370 270 364 352Z`;clip=[body];
  o+=`<path d="M220 352 C214 280 230 180 300 140 C370 180 386 280 380 352 L366 336 L352 352 L338 334 L322 352 L308 334 L292 352 L278 334 L262 352 L248 334Z" fill="#14141c"/>`;
  o+=`<path d="M240 340 C246 270 260 200 300 160 M360 340 C354 270 340 200 300 160 M270 340 C276 280 286 220 300 180 M330 340 C324 280 314 220 300 180" stroke="#2a2a38" stroke-width="3" fill="none" opacity=".8"/>`;
  o+=`<path d="M246 200 C226 230 222 262 232 290" stroke="#1a1a24" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M354 200 C380 220 394 250 396 280" stroke="#1a1a24" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  o+=`<path d="M392 280 L452 80 L462 70 L464 90 L404 288Z" fill="#c8d0dc" stroke="#6a7484" stroke-width="2"/><path d="M380 284 H418 V296 H380Z" fill="#3a3a48"/><circle cx="396" cy="282" r="12" fill="#3a3a48"/><path d="M386 280 l20 0 M386 286 l20 0" stroke="#8a8a98" stroke-width="2"/>`;
  o+=`<path d="M246 160 C240 100 268 60 300 56 C332 60 360 100 354 160 C340 180 260 180 246 160Z" fill="#1a1a24"/><path d="M266 150 C262 108 280 86 300 84 C320 86 338 108 334 150 C320 162 280 162 266 150Z" fill="#05050a"/>`+eyes(286,314,124,5,'#9ad8ff',true);
  o+=`<path d="M300 56 C302 40 296 30 290 24" stroke="#1a1a24" stroke-width="6" fill="none" stroke-linecap="round"/>`;
  A={top:[300,54],eye:[-999,-999],mouth:[[286,150],[314,150]],back:[[260,180],[300,160],[340,180]],feet:[],arm:null};
 }
 A.clip=clip;return [o,A];
};

function hdDino(sp,cu,S,k){
 const u='hd'+(++hdU),c=cu.color||(S.robo||k==='figure'?S.col:hdNat(S.col));
 const [inner,A]=HD[k](S,c,cu,u);
 // customisations (design coords)
 let extra='',under='';
 if(cu.spikes&&cu.spikes!=='none'&&A.back)under=A.back.map(([x,y])=>{const h=cu.spikes==='big'?44:24;return `<path d="M${x-14} ${y+14} L${x} ${y-h} L${x+14} ${y+14}Z" fill="${cu.spikeCol||hdBone}" stroke="${shade(cu.spikeCol||hdBone,-.4)}" stroke-width="1.2"/>`}).join('');
 const [tx,ty]=A.top;
 if(cu.horns==='one')extra+=`<path d="M${tx-10} ${ty+8} L${tx+6} ${ty-50} L${tx+12} ${ty+8}Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}"/>`;
 if(cu.horns==='three')extra+=[-24,0,24].map((d,i)=>`<path d="M${tx+d-8} ${ty+8} L${tx+d} ${ty-(i===1?44:30)} L${tx+d+8} ${ty+8}Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}"/>`).join('');
 if(cu.horns==='lots')extra+=[-32,-16,0,16,32].map(d=>`<path d="M${tx+d-7} ${ty+8} L${tx+d} ${ty-22} L${tx+d+7} ${ty+8}Z" fill="${hdBone}" stroke="${shade(hdBone,-.4)}"/>`).join('');
 if(cu.teeth==='big'&&A.mouth){const [[a,b],[e,f]]=A.mouth;extra+=Array.from({length:6},(_,i)=>{const t=(i+.5)/6,x=a+(e-a)*t,y=b+(f-b)*t;return `<path d="M${x-6} ${y} L${x} ${y+18} L${x+6} ${y}Z" fill="#fffaf0" stroke="#c8b898"/>`}).join('')}
 if(cu.claws&&A.feet)extra+=A.feet.map(x=>`<path d="M${x+30} 340 q16 0 20 12 l-16 -4Z M${x+6} 342 q12 0 15 10 l-13 -3Z" fill="${hdClaw}"/>`).join('');
 if(cu.arms==='four'&&A.arm){const [ax,ay]=A.arm;extra+=`<path d="M${ax-20} ${ay+16} q22 6 30 26" stroke="${shade(c,-.2)}" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M${ax+10} ${ay+42} l8 6 M${ax+6} ${ay+44} l2 10" stroke="${hdClaw}" stroke-width="3" stroke-linecap="round"/>`}
 const pat=cu.pattern==='stripes'?`<g clip-path="url(#${u}c)" fill="${shade(c,-.55)}" opacity=".4">${[120,170,220,270,320,370,420,470].map(x=>`<path d="M${x} 60 l20 0 l-14 260 l-20 0Z"/>`).join('')}</g>`:cu.pattern==='spots'?`<g clip-path="url(#${u}c)" fill="${shade(c,-.55)}" opacity=".4">${[[180,170,16],[230,220,12],[280,160,18],[330,210,14],[380,170,12],[210,140,9],[300,240,10],[420,200,10]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`:'';
 const sc=(cu.size||1)*(S.size||1);
 // map design (600x380, ground 352) into frame (300x220, ground 205)
 return `<g transform="translate(150 205) scale(${sc}) translate(-150 -205)"><g transform="translate(8 36) scale(.48)"><defs>${hdDefs(u,c,S.robo?'metal':S.sea?'sea':'')}<clipPath id="${u}c">${A.clip.map(p=>`<path d="${p}"/>`).join('')}</clipPath></defs>${under}${inner}${pat}${extra}</g></g>`;
}


const IMG={"viperfish1":{"u":"mm_b672f9a6f7.webp","r":0.3375},"viperfish2":{"u":"mm_13703c0ed3.webp","r":0.3893},"viperfish3":{"u":"mm_bcff4f448a.webp","r":0.5411},"gulpereel1":{"u":"mm_29742688b6.webp","r":0.3732},"gulpereel2":{"u":"mm_f8aab479d5.webp","r":0.5232},"gulpereel3":{"u":"mm_1a56f59f85.webp","r":0.6125},"seaspider1":{"u":"mm_bc89c0e072.webp","r":0.6893},"seaspider2":{"u":"mm_9ede8e40a3.webp","r":0.5821},"seaspider3":{"u":"mm_f71ecadab7.webp","r":0.6607},"goblinshark1":{"u":"mm_03d3d94c2e.webp","r":0.4179},"goblinshark2":{"u":"mm_abf8b3a42a.webp","r":0.3536},"goblinshark3":{"u":"mm_130ee187d5.webp","r":0.6518},"colossalsquid1":{"u":"mm_afa75ecd2e.webp","r":0.7393},"colossalsquid2":{"u":"mm_7f2e812c48.webp","r":0.4768},"colossalsquid3":{"u":"mm_de2bccac8f.webp","r":0.6571},"dsglim":{"u":"mm_a22863e36d.webp","r":1.0177},"trenchbeast":{"u":"mm_ff566b6826.webp","r":0.4893},"mammoth1":{"u":"mm_90c9be8ad2.webp","r":0.6731},"mammoth2":{"u":"mm_d08e645e8b.webp","r":0.6808},"mammoth3":{"u":"mm_8f9e20651c.webp","r":0.6673},"mammoth4":{"u":"mm_37352212c2.webp","r":0.6673},"sloth1":{"u":"mm_ca9915916b.webp","r":0.6731},"sloth2":{"u":"mm_6249ed9531.webp","r":0.6481},"sloth3":{"u":"mm_6588310e92.webp","r":0.6673},"sloth4":{"u":"mm_21aed5fceb.webp","r":1.0526},"wombat1":{"u":"mm_184ec6e309.webp","r":0.6596},"wombat2":{"u":"mm_8794ae0244.webp","r":0.6712},"wombat3":{"u":"mm_ecb770c3bf.webp","r":0.675},"wombat4":{"u":"mm_1503f533b6.webp","r":0.6731},"sabre1":{"u":"mm_abcc4a95a7.webp","r":0.6692},"sabre2":{"u":"mm_ebb8275ddc.webp","r":0.6692},"sabre3":{"u":"mm_8e17262568.webp","r":0.5058},"sabre4":{"u":"mm_724a965748.webp","r":0.6673},"woollyrhino":{"u":"mm_b02640485c.webp","r":0.6673},"megaloceros":{"u":"mm_b4cd15eb85.webp","r":0.675},"glyptodon":{"u":"mm_dbaa6c0f0e.webp","r":0.6673},"doedicurus":{"u":"mm_ef91359492.webp","r":0.5},"thylacoleo":{"u":"mm_5c73c974b2.webp","r":0.5019},"procoptodon":{"u":"mm_9cea3bcde0.webp","r":0.6731},"genyornis":{"u":"mm_688d678b89.webp","r":0.9192},"megalania":{"u":"mm_794d557e3a.webp","r":0.3327},"cavebear":{"u":"mm_1e0c9d3ab1.webp","r":0.6654},"direwolf":{"u":"mm_3d5bf4b21e.webp","r":0.5556},"macrauchenia":{"u":"mm_6eb0624ac9.webp","r":0.6712},"haastseagle":{"u":"mm_6adf281d6b.webp","r":0.6673},"monkey4":{"u":"mm_ad62314d16.webp","r":1.5158},"monkey3":{"u":"mm_370cb3ac8c.webp","r":1.7349},"monkey2":{"u":"mm_c273c10477.webp","r":0.6806},"monkey1":{"u":"mm_9b784d5338.webp","r":0.8833},"skulk4":{"u":"mm_eac4515319.webp","r":1.1576},"skulk3":{"u":"mm_b1cbf2be86.webp","r":1.4201},"skulk2":{"u":"mm_dd4de72abd.webp","r":1.5965},"tortoise":{"u":"mm_6d904900fc.webp","r":0.5556},"titanoboa":{"u":"mm_167f25688e.webp","r":0.2667},"snapper":{"u":"mm_46de2e2745.webp","r":0.4375},"saltie":{"u":"mm_4e7d3658c0.webp","r":0.2208},"rattle":{"u":"mm_9e16b44e9a.webp","r":0.425},"python":{"u":"mm_305836fa07.webp","r":0.4},"komodo":{"u":"mm_925c2834fd.webp","r":0.2597},"gator":{"u":"mm_92db8592e3.webp","r":0.2528},"frilled":{"u":"mm_dc85689936.webp","r":0.6222},"dimetro":{"u":"mm_821cbcb6a3.webp","r":0.4792},"deino2":{"u":"mm_0acecee619.webp","r":0.2625},"cobra":{"u":"mm_6712101782.webp","r":0.5194},"chameleon":{"u":"mm_2f00131743.webp","r":0.675},"anaconda":{"u":"mm_eaeaae3893.webp","r":0.2514},"wyvern":{"u":"mm_e5cdf53dad.webp","r":0.7181},"warg":{"u":"mm_502a04d50b.webp","r":0.5444},"troll":{"u":"mm_80d51e68c8.webp","r":1.0315},"shadowwolf":{"u":"mm_5ff1768345.webp","r":0.5042},"rider":{"u":"mm_b8f43f0233.webp","r":1.374},"orc":{"u":"mm_895a5e08a2.webp","r":1.1576},"jeweldragon":{"u":"mm_2571b152de.webp","r":0.6069},"goblin":{"u":"mm_c30aca0c18.webp","r":1.2457},"gilddragon":{"u":"mm_ba52e52e56.webp","r":0.6097},"firedragon":{"u":"mm_a2e71bb98e.webp","r":0.4847},"dragonking":{"u":"mm_529628e729.webp","r":0.6611},"babydragon":{"u":"mm_5e5e509381.webp","r":0.675},"titanhatzeg":{"u":"mm_7d4fbe9696.webp","r":0.4917},"tapejara":{"u":"mm_4952f7330f.webp","r":0.5306},"quetzal":{"u":"mm_db379a524a.webp","r":0.45},"pterodactyl":{"u":"mm_68fa2ac960.webp","r":0.4042},"pteranodon":{"u":"mm_98c6af3fe5.webp","r":0.3819},"hatzeg":{"u":"mm_3a070c9af3.webp","r":0.4792},"goldquetz":{"u":"mm_6ca5e5cbea.webp","r":0.6403},"dsung":{"u":"mm_93282dbc78.webp","r":0.5764},"dimorpho":{"u":"mm_5e99265bcc.webp","r":0.4514},"cosmicquetz":{"u":"mm_5fc4fc9964.webp","r":0.5458},"zebra":{"u":"mm_e24fadae74.webp","r":0.7597},"tiger":{"u":"mm_01099267f2.webp","r":0.5},"rhino":{"u":"mm_53d507f2e0.webp","r":0.5361},"reindeer":{"u":"mm_41f976f948.webp","r":0.8306},"polar":{"u":"mm_796d7cede6.webp","r":0.5361},"panther":{"u":"mm_0f025ee092.webp","r":0.4722},"panda":{"u":"mm_06e95ee449.webp","r":0.5903},"lion":{"u":"mm_4a0bfd3084.webp","r":0.6583},"leopard":{"u":"mm_bfea2a68ed.webp","r":0.4861},"jaguar":{"u":"mm_902319ed22.webp","r":0.5292},"hippo":{"u":"mm_592faaca24.webp","r":0.4611},"giraffe":{"u":"mm_16214917a7.webp","r":1.1146},"elephant":{"u":"mm_a05d1fca67.webp","r":0.6722},"cheetah":{"u":"mm_09c95a372b.webp","r":0.4931},"arcticfox":{"u":"mm_e81115ad0e.webp","r":0.5764},"whaleshark":{"u":"mm_7866722116.webp","r":0.3233},"vampire":{"u":"mm_5428181098.webp","r":0.6233},"tylo":{"u":"mm_c30dcd1c61.webp","r":0.2989},"tripod":{"u":"mm_6c1d824bc2.webp","r":0.7133},"tigershark":{"u":"mm_4321e52836.webp","r":0.3267},"thresher":{"u":"mm_b04b875668.webp","r":0.2978},"squid":{"u":"mm_73c3bd8041.webp","r":0.2522},"spermwhale":{"u":"mm_836ab9cb1d.webp","r":0.2433},"orca":{"u":"mm_71c2274a7a.webp","r":0.4933},"mosa":{"u":"mm_4bb8232b61.webp","r":0.28},"megalodon":{"u":"mm_773b557488.webp","r":0.33},"lio":{"u":"mm_195621c4c3.webp","r":0.3244},"krono":{"u":"mm_5def69ec58.webp","r":0.3267},"ichthyo":{"u":"mm_f986253c1a.webp","r":0.3233},"gwhite":{"u":"mm_bf2c0764fc.webp","r":0.3911},"gulper":{"u":"mm_4bf6da70a8.webp","r":0.2389},"greenturtle":{"u":"mm_b30fce3ffc.webp","r":0.4978},"goblinshark":{"u":"mm_6d7b577de0.webp","r":0.2511},"giantsquid":{"u":"mm_eb87278de9.webp","r":0.2733},"frilledshark":{"u":"mm_98591b688d.webp","r":0.1533},"elasmo":{"u":"mm_8bb1b79fb7.webp","r":0.2944},"dunk":{"u":"mm_0ec25fed1c.webp","r":0.3256},"dumbo":{"u":"mm_5e818c8df0.webp","r":0.6733},"bluewhale":{"u":"mm_470975ec8a.webp","r":0.2211},"blobfish":{"u":"mm_5000e148cd.webp","r":0.41},"barreleye":{"u":"mm_da00271e5a.webp","r":0.5022},"archelon":{"u":"mm_7cb3a458ba.webp","r":0.4589},"utah":{"u":"mm_8c326fd7d3.webp","r":0.3411},"styraco":{"u":"mm_c2afec5602.webp","r":0.3956},"plateo":{"u":"mm_2a910f38d2.webp","r":0.3511},"minmi":{"u":"mm_74d47cb64d.webp","r":0.3078},"lago":{"u":"mm_168c76c211.webp","r":0.3378},"kentro":{"u":"mm_a6c1a5947b.webp","r":0.39},"iguano":{"u":"mm_2c1c75479f.webp","r":0.3522},"euoplo":{"u":"mm_e8e04b82f2.webp","r":0.3267},"eoraptor":{"u":"mm_6c0d60af84.webp","r":0.3622},"edmonto":{"u":"mm_26affdb8ac.webp","r":0.3278},"corytho":{"u":"mm_1edf61f0c2.webp","r":0.3467},"chung":{"u":"mm_e7b716ecd4.webp","r":0.3778},"centro":{"u":"mm_6df19664e6.webp","r":0.3633},"argentino":{"u":"mm_b7ab6dec6c.webp","r":0.3267},"archaeo":{"u":"mm_0c3662012d.webp","r":0.3422},"irri":{"u":"mm_59211d9548.webp","r":0.3178},"baryonyx":{"u":"mm_9483d714b3.webp","r":0.3278},"allo":{"u":"mm_2ac80ddbaf.webp","r":0.3344},"deino":{"u":"mm_67f66e5a11.webp","r":0.3356},"dilo":{"u":"mm_13d5800d22.webp","r":0.3422},"carno":{"u":"mm_0628a8d93b.webp","r":0.3511},"giga":{"u":"mm_c60523a160.webp","r":0.3267},"parasaur":{"u":"mm_c2b3a3315f.webp","r":0.3389},"pachy":{"u":"mm_3f9a8ac5a1.webp","r":0.4222},"ankylo":{"u":"mm_d7026f9a69.webp","r":0.3267},"velo":{"u":"mm_ca6681289c.webp","r":0.3344},"diplo":{"u":"mm_eaf8813fbf.webp","r":0.1933},"brachio":{"u":"mm_422b264aa5.webp","r":0.6687},"stego":{"u":"mm_e54e5a20b0.webp","r":0.3367},"trex":{"u":"mm_242e45ea8f.webp","r":0.3344},"tri":{"u":"mm_0cf12e4e4b.webp","r":0.3356},"spino":{"u":"mm_b69fb001d5.webp","r":0.3333},"refrex":{"u":"mm_468a4d9516.webp","r":0.6667},"champ_stego":{"u":"mm_a93eb9fae4.webp","r":0.3367},"champ_ankylo":{"u":"mm_846436175f.webp","r":0.3267},"champ_tri":{"u":"mm_4b3bada3f8.webp","r":0.3356},"champ_utah":{"u":"mm_cd77e78eb3.webp","r":0.3411},"champ_spino":{"u":"mm_add02433bb.webp","r":0.3333},"champ_trex":{"u":"mm_983f765538.webp","r":0.3344},"champ_argentino":{"u":"mm_52e468c223.webp","r":0.3267},"champ_corytho":{"u":"mm_2c5117d92f.webp","r":0.3467},"rumble1":{"u":"mm_ceb12c3427.webp","r":1.1667},"rumble2":{"u":"mm_2dc48338ea.webp","r":0.9111},"rumble3":{"u":"mm_d5ec36e646.webp","r":0.7706},"rumble4":{"u":"mm_766f986469.webp","r":0.9272},"glowmoth1":{"u":"mm_1001a07b78.webp","r":0.6661},"glowmoth2":{"u":"mm_83127e312a.webp","r":0.797},"glowmoth3":{"u":"mm_22612a4d3b.webp","r":0.6464},"krabbor1":{"u":"mm_7ef40a8a71.webp","r":0.6429},"krabbor2":{"u":"mm_dcaf33ee67.webp","r":0.7339},"krabbor3":{"u":"mm_26dc4a3f52.webp","r":0.6643},"kongo1":{"u":"mm_311d2d8814.webp","r":0.9375},"kongo2":{"u":"mm_a25bbcb934.webp","r":0.8468},"kongo3":{"u":"mm_ca0cb29253.webp","r":1.1475},"hydra1":{"u":"mm_6fcca80026.webp","r":0.7107},"hydra2":{"u":"mm_749eb1cc43.webp","r":0.6714},"hydra3":{"u":"mm_046aa60cd7.webp","r":0.6464},"minotaur1":{"u":"mm_b141dacb90.webp","r":1.2174},"minotaur2":{"u":"mm_ae6db4feec.webp","r":0.7107},"minotaur3":{"u":"mm_7f8c264467.webp","r":1.0219},"griffin1":{"u":"mm_969b442151.webp","r":0.9745},"griffin2":{"u":"mm_f9a88b1df7.webp","r":0.7018},"griffin3":{"u":"mm_2cf3c0ac27.webp","r":0.6679},"phoenix1":{"u":"mm_1096a91618.webp","r":0.8537},"phoenix2":{"u":"mm_6a78144dc5.webp","r":0.6607},"phoenix3":{"u":"mm_1096fb8eac.webp","r":0.6607},"cerberus1":{"u":"mm_fbdcd52440.webp","r":0.725},"cerberus2":{"u":"mm_f387b99120.webp","r":0.675},"cerberus3":{"u":"mm_6dd3ddeb03.webp","r":0.7214},"kraken1":{"u":"mm_ef25996a13.webp","r":0.9655},"kraken2":{"u":"mm_b215c75ddc.webp","r":0.6554},"kraken3":{"u":"mm_0fcde295d6.webp","r":0.6679},"cyclops":{"u":"mm_f6b9fb9e86.webp","r":1.1966},"chimera1":{"u":"mm_be5b4e7b02.webp","r":0.6732},"chimera2":{"u":"mm_b1e68f7ad5.webp","r":0.5446},"chimera3":{"u":"mm_f370fc7dee.webp","r":0.6554},"glitchrex1":{"u":"mm_878b52922d.webp","r":0.7161},"glitchrex2":{"u":"mm_f473765e82.webp","r":0.6911},"glitchrex3":{"u":"mm_1bf50ee4c5.webp","r":0.6893},"fogrex1":{"u":"mm_145ff0f80f.webp","r":0.6554},"fogrex2":{"u":"mm_48929674b2.webp","r":0.6536},"fogrex3":{"u":"mm_db78147d89.webp","r":0.5036},"twinrex1":{"u":"mm_cb304e17cc.webp","r":0.6893},"twinrex2":{"u":"mm_27a67de5d6.webp","r":0.6661},"twinrex3":{"u":"mm_f11e4ae3a6.webp","r":0.6857},"lavarex1":{"u":"mm_964f66da0c.webp","r":0.7107},"lavarex2":{"u":"mm_3522550cce.webp","r":0.6696},"lavarex3":{"u":"mm_ee128916a6.webp","r":0.4964},"zap":{"u":"mm_a7f9c02a2f.webp","r":0.7539},"eseal1":{"u":"mm_fce585bbb3.webp","r":0.5089},"eseal2":{"u":"mm_33d2a430b4.webp","r":0.6143},"eseal3":{"u":"mm_7253dbf0af.webp","r":0.6661},"glitchrex4":{"u":"mm_1b036d8e24.webp","r":0.68},"fogrex4":{"u":"mm_fe9d7573d7.webp","r":0.6683},"twinrex4":{"u":"mm_4268f63bda.webp","r":0.675},"lavarex4":{"u":"mm_fa715752ec.webp","r":0.67},"blobbo1":{"u":"mm_f1e16396e0.webp","r":0.917},"blobbo2":{"u":"mm_c88a63cdd8.webp","r":0.7125},"blobbo3":{"u":"mm_14418e432e.webp","r":0.6321},"bubbler1":{"u":"mm_7105cc1e30.webp","r":0.7664},"bubbler2":{"u":"mm_fef51e27bf.webp","r":0.65},"bubbler3":{"u":"mm_7ed7aae2a9.webp","r":0.6643},"oozeworm1":{"u":"mm_c75d431e73.webp","r":0.5446},"oozeworm2":{"u":"mm_b337573867.webp","r":0.4804},"oozeworm3":{"u":"mm_7e76177b10.webp","r":0.6768},"sludge1":{"u":"mm_b89bc34deb.webp","r":0.5804},"sludge2":{"u":"mm_0fe5196704.webp","r":0.6982},"sludge3":{"u":"mm_fb3b1836ff.webp","r":0.6929},"mudmonster1":{"u":"mm_330abf0b11.webp","r":0.8251},"mudmonster2":{"u":"mm_9583f4db65.webp","r":0.6893},"mudmonster3":{"u":"mm_f493bc8e84.webp","r":0.6732},"splodge":{"u":"mm_8934a99122.webp","r":0.9971},"slimeking":{"u":"mm_e99b83e56a.webp","r":0.495},"blobbo4":{"u":"mm_a72fb00c96.webp","r":0.6667},"bubbler4":{"u":"mm_c72684a83e.webp","r":0.5133},"oozeworm4":{"u":"mm_225ecb7233.webp","r":0.665},"sludge4":{"u":"mm_19a63d3c1e.webp","r":0.6717},"mudmonster4":{"u":"mm_e3161e27f0.webp","r":0.67},"dungbeetle1":{"u":"mm_132771e1fc.webp","r":0.6089},"dungbeetle2":{"u":"mm_38fdaa3239.webp","r":0.6143},"dungbeetle3":{"u":"mm_a47aa2838e.webp","r":0.6679},"burptoad1":{"u":"mm_f7c5714653.webp","r":0.9882},"burptoad2":{"u":"mm_c40bcad70b.webp","r":0.6839},"burptoad3":{"u":"mm_8c3317f2e7.webp","r":0.675},"buzzfly1":{"u":"mm_8e2042634f.webp","r":0.8696},"buzzfly2":{"u":"mm_7f237ac568.webp","r":0.7836},"buzzfly3":{"u":"mm_3e291428b3.webp","r":0.6964},"pongcloud1":{"u":"mm_ba395d5ee5.webp","r":0.8451},"pongcloud2":{"u":"mm_cb6f709d56.webp","r":0.7692},"pongcloud3":{"u":"mm_2ebdea9d01.webp","r":0.6714},"bogtroll1":{"u":"mm_f6045734bf.webp","r":1.1475},"bogtroll2":{"u":"mm_b8499edfb6.webp","r":1.3462},"bogtroll3":{"u":"mm_9731be3a30.webp","r":0.7214},"rolly":{"u":"mm_687f860fe5.webp","r":0.7024},"kingstink":{"u":"mm_5134fc768b.webp","r":0.6983},"moth1":{"u":"mm_ee109e2aa2.webp","r":0.6875},"moth2":{"u":"mm_a8f8e0d4f6.webp","r":0.7446},"moth3":{"u":"mm_c7298cc024.webp","r":0.6589},"beetle1":{"u":"mm_30cb15d004.webp","r":0.725},"beetle2":{"u":"mm_592fac3df5.webp","r":0.6518},"beetle3":{"u":"mm_4abf6efd18.webp","r":0.6857},"spider1":{"u":"mm_b7451e50bd.webp","r":0.7125},"spider2":{"u":"mm_a1fa6fad23.webp","r":1.0194},"spider3":{"u":"mm_b5f7e55f89.webp","r":0.6875},"mantis1":{"u":"mm_ea7f043d49.webp","r":0.8124},"mantis2":{"u":"mm_330415998b.webp","r":0.8077},"mantis3":{"u":"mm_fdb3d352bc.webp","r":0.6857},"cockroach1":{"u":"mm_f718c5ad94.webp","r":0.6054},"cockroach2":{"u":"mm_821e52eae3.webp","r":0.6625},"cockroach3":{"u":"mm_7d26ce61e0.webp","r":0.6446},"dot":{"u":"mm_e8b13e7a16.webp","r":0.7524},"bugqueen":{"u":"mm_58618bdf2b.webp","r":0.4891},"emberblob1":{"u":"mm_b8a1c4626d.webp","r":1.1082},"emberblob2":{"u":"mm_654d365e57.webp","r":0.7706},"emberblob3":{"u":"mm_6192ae5919.webp","r":0.4964},"salamander1":{"u":"mm_da1548a377.webp","r":0.6232},"salamander2":{"u":"mm_7091cb5688.webp","r":0.5161},"salamander3":{"u":"mm_fb56a48a46.webp","r":0.4929},"magmacrab1":{"u":"mm_ae32a13f3f.webp","r":0.7464},"magmacrab2":{"u":"mm_c670add444.webp","r":0.6625},"magmacrab3":{"u":"mm_4646fdc9f9.webp","r":0.5},"rockbeast1":{"u":"mm_74ee5c3dca.webp","r":0.7821},"rockbeast2":{"u":"mm_1478207958.webp","r":0.7018},"rockbeast3":{"u":"mm_02702efbd2.webp","r":0.675},"firebat1":{"u":"mm_405a2a7f77.webp","r":0.6161},"firebat2":{"u":"mm_4a090b20b3.webp","r":0.5518},"firebat3":{"u":"mm_2a24af967f.webp","r":0.5},"spark":{"u":"mm_614018b69c.webp","r":0.6881},"magmadragon":{"u":"mm_796e60e7c4.webp","r":0.5703},"ghostraptor1":{"u":"mm_ce560d3a66.webp","r":0.7464},"ghostraptor2":{"u":"mm_5512ddcac7.webp","r":0.6786},"ghostraptor3":{"u":"mm_ce94926e7f.webp","r":0.6732},"bonetrike1":{"u":"mm_4e93e0e592.webp","r":0.6804},"bonetrike2":{"u":"mm_75084603b4.webp","r":0.6625},"bonetrike3":{"u":"mm_4773a10fc9.webp","r":0.6714},"longneck1":{"u":"mm_6c2be057a4.webp","r":0.6964},"longneck2":{"u":"mm_3fc9701c29.webp","r":0.6589},"longneck3":{"u":"mm_ce2f295b1f.webp","r":0.7161},"spookstego1":{"u":"mm_13e57226be.webp","r":0.5839},"spookstego2":{"u":"mm_b1059e97f6.webp","r":0.6268},"spookstego3":{"u":"mm_3c7a4c092a.webp","r":0.6393},"ghostptero1":{"u":"mm_4a951bcc69.webp","r":0.5625},"ghostptero2":{"u":"mm_2700909773.webp","r":0.6554},"ghostptero3":{"u":"mm_359cf00e74.webp","r":0.6643},"boo":{"u":"mm_767e505015.webp","r":0.5826},"boneking":{"u":"mm_86bfedf003.webp","r":0.6733},"bottlebug1":{"u":"mm_020436a394.webp","r":0.7196},"bottlebug2":{"u":"mm_35c31204a2.webp","r":0.6536},"bottlebug3":{"u":"mm_29c3bcf478.webp","r":0.6607},"cancrab1":{"u":"mm_1432704472.webp","r":0.7125},"cancrab2":{"u":"mm_40f8af6ec5.webp","r":0.6732},"cancrab3":{"u":"mm_f928ed9aa4.webp","r":0.6768},"tyreworm1":{"u":"mm_03deb548d0.webp","r":0.4607},"tyreworm2":{"u":"mm_c8e0cc9c3b.webp","r":0.4911},"tyreworm3":{"u":"mm_d1c240d9eb.webp","r":0.675},"binbeast1":{"u":"mm_a0e4924668.webp","r":1.2017},"binbeast2":{"u":"mm_59260aa264.webp","r":0.7911},"binbeast3":{"u":"mm_30a86c001e.webp","r":0.6821},"scraprobot1":{"u":"mm_b83903b06d.webp","r":0.7857},"scraprobot2":{"u":"mm_7059c1c224.webp","r":1.0108},"scraprobot3":{"u":"mm_4e88110703.webp","r":0.6804},"tinny":{"u":"mm_738fde4bc0.webp","r":0.9239},"junkgolem":{"u":"mm_987e698350.webp","r":0.6625},"glowcap1":{"u":"mm_abe4295cda.webp","r":0.7875},"glowcap2":{"u":"mm_091fea9bd5.webp","r":0.7804},"glowcap3":{"u":"mm_37d913138d.webp","r":0.675},"puffball1":{"u":"mm_4efc7b3d55.webp","r":1.1133},"puffball2":{"u":"mm_20587e698b.webp","r":0.8304},"puffball3":{"u":"mm_961ee1c8df.webp","r":0.6714},"slimemould1":{"u":"mm_75b3fda5d7.webp","r":0.7304},"slimemould2":{"u":"mm_9f11a1dcd5.webp","r":0.7},"slimemould3":{"u":"mm_2915c530db.webp","r":0.6571},"stinkhorn1":{"u":"mm_fe357120b4.webp","r":1.039},"stinkhorn2":{"u":"mm_2070864bd6.webp","r":0.9696},"stinkhorn3":{"u":"mm_cb26aeae72.webp","r":0.6857},"shelfmonster1":{"u":"mm_04297dcbab.webp","r":0.7393},"shelfmonster2":{"u":"mm_9c560c7c61.webp","r":0.7821},"shelfmonster3":{"u":"mm_6ffdcb79e8.webp","r":0.6768},"fgpip":{"u":"mm_4f3e62e58a.webp","r":1.0487},"toadstoolgiant":{"u":"mm_b1675de61c.webp","r":0.6679},"spottedhyena1":{"u":"mm_c1965c9b6a.webp","r":0.8304},"spottedhyena2":{"u":"mm_139354705a.webp","r":0.7393},"spottedhyena3":{"u":"mm_7a7055029c.webp","r":0.6696},"aardwolf1":{"u":"mm_5a254e6ecc.webp","r":0.8036},"aardwolf2":{"u":"mm_bc0a885e0f.webp","r":0.675},"aardwolf3":{"u":"mm_edcd510a99.webp","r":0.6732},"stripedhyena1":{"u":"mm_efd3cf1c28.webp","r":0.8286},"stripedhyena2":{"u":"mm_1483d56d1b.webp","r":0.7},"stripedhyena3":{"u":"mm_1850ddc552.webp","r":0.6732},"brownhyena1":{"u":"mm_a12ca48b04.webp","r":0.8286},"brownhyena2":{"u":"mm_be797147c0.webp","r":0.7018},"brownhyena3":{"u":"mm_9a13d61ae3.webp","r":0.6661},"cavehyena1":{"u":"mm_5605e38da9.webp","r":0.8232},"cavehyena2":{"u":"mm_63ddb2fe5d.webp","r":0.6589},"cavehyena3":{"u":"mm_3e2a691d4b.webp","r":0.6821},"hydusty":{"u":"mm_3fb15999d4.webp","r":1.7778},"hyenaqueen":{"u":"mm_1f06efbafe.webp","r":0.6964},"megantereon1":{"u":"mm_e2b654f88d.webp","r":0.7768},"megantereon2":{"u":"mm_5bf41bc638.webp","r":0.5911},"megantereon3":{"u":"mm_6c65bc91b5.webp","r":0.65},"scimitarcat1":{"u":"mm_d19617dc83.webp","r":0.775},"scimitarcat2":{"u":"mm_fcd9edfeb4.webp","r":0.6714},"scimitarcat3":{"u":"mm_6299d822b1.webp","r":0.6429},"xenosmilus1":{"u":"mm_a692aa1576.webp","r":0.7589},"xenosmilus2":{"u":"mm_d579e38fde.webp","r":0.6607},"xenosmilus3":{"u":"mm_9881d5ad88.webp","r":0.6839},"pouchsabre1":{"u":"mm_46da11681d.webp","r":1.2095},"pouchsabre2":{"u":"mm_a302b7a571.webp","r":0.6214},"pouchsabre3":{"u":"mm_96ba1d9959.webp","r":0.6107},"barbourofelis1":{"u":"mm_ecf4938e5d.webp","r":0.7536},"barbourofelis2":{"u":"mm_b2e6123baa.webp","r":0.6643},"barbourofelis3":{"u":"mm_7956b2632b.webp","r":0.6768},"sbpebble":{"u":"mm_70b4c6ee75.webp","r":0.7304},"sabreking":{"u":"mm_b0dafa7606.webp","r":0.6643},"orangutan1":{"u":"mm_f664493cbd.webp","r":0.8429},"orangutan2":{"u":"mm_bacd9800db.webp","r":1.5556},"orangutan3":{"u":"mm_183469a827.webp","r":1.0448},"gibbon1":{"u":"mm_6a7ca375e2.webp","r":1.0072},"gibbon2":{"u":"mm_2075ccb92e.webp","r":1.0606},"gibbon3":{"u":"mm_0c908db2fa.webp","r":1.0036},"proboscis1":{"u":"mm_2375fec501.webp","r":0.9929},"proboscis2":{"u":"mm_d12ee13082.webp","r":0.7875},"proboscis3":{"u":"mm_4ed07fba22.webp","r":0.9857},"slowloris1":{"u":"mm_fd34d344ec.webp","r":1.1594},"slowloris2":{"u":"mm_cc15468dac.webp","r":0.7732},"slowloris3":{"u":"mm_e1be5602ff.webp","r":1.5385},"sumatran1":{"u":"mm_3592ad07b2.webp","r":1.3759},"sumatran2":{"u":"mm_7de669aa80.webp","r":1.1667},"sumatran3":{"u":"mm_5e10fc85c3.webp","r":1.1966},"ogpeep":{"u":"mm_9fb2ea375c.webp","r":1.3239},"raja":{"u":"mm_38ec37309e.webp","r":1.0163},"lv_stella":{"u":"mm_b6b3281924.webp","r":0.8125},"lv_pearl":{"u":"mm_8c1e15c00b.webp","r":0.625},"lv_rose":{"u":"mm_c616d7a55f.webp","r":0.6982},"lv_moon":{"u":"mm_47ddd8ac34.webp","r":0.9554},"lv_moongrey":{"u":"mm_ca0b0ca365.webp","r":0.9554},"lv_aurora":{"u":"mm_f981298262.webp","r":0.7768}};
const PETIMG={plesio:'pipS',grasssnake:'wiggleS',babyele:'tinyS',skulk:'skulkS',cookie:'cookieS',platecarpus:'zipS',angler:'glowS',isopod:'crunchS',gharial:'gullyS',thorny:'pricklesS',boxturtle:'pebbleS',rhampho:'sparkyS'},PETC={};
function petImg(sp){if(PETC[sp]!==undefined)return PETC[sp];const el=PETIMG[sp]&&document.querySelector('#'+PETIMG[sp]+' image');return PETC[sp]=el?{u:el.getAttribute('href'),r:el.getAttribute('height')/el.getAttribute('width')}:null}
function imgDino(sp,cu,S){const I=IMG[S.imgOf||sp]||petImg(S.imgOf||sp),sc=(cu.size||1)*(S.size||1),w=Math.min(300,172/(I.r*sc),S.skulk||S.imgOnly?Math.min(172/sc,128)/I.r:9e9),h=w*I.r;return `<g transform="translate(150 205) scale(${sc}) translate(-150 -205)"><ellipse cx="150" cy="205" rx="${w*.36}" ry="5" fill="#000" opacity=".2"/><image ${S.flt?`filter="url(#${S.flt})"`:''} href="${I.u}" x="${150-w/2}" y="${207-h}" width="${w}" height="${h}"/></g>`}
function drawSkulk(sp,cu){const S=SPECIES[sp],c=cu.color||S.col,d=shade(c,-.3),dd=shade(c,-.55),l=shade(c,.28),bl=shade(c,.42),st=`stroke="${dd}" stroke-width="2.2" stroke-linejoin="round"`,k=Math.max(.75,Math.min(1.15,cu.size||1)),U=(window.__skU=(window.__skU||0)+1),
 lim=(p,w)=>`<path d="${p}" fill="none" stroke="${dd}" stroke-width="${w+4.4}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`,
 M=s=>`<g transform="translate(300 0) scale(-1 1)">${s}</g>`,both=s=>s+M(s),moss='#6f7d3a',mossd='#3f4a20',bone='#ece0c2',boned='#9a8a66';let g='';
 if(sp==='skulk'||sp==='skulk0'){g=`<ellipse cx="150" cy="206" rx="42" ry="5" fill="#000" opacity=".2"/>`
 +both(lim('M140 184 Q114 176 113 194 Q113 203 122 205',11)+`<ellipse cx="121" cy="205" rx="12" ry="4.5" fill="${c}" ${st}/><path d="M112 204 l-3 2 M117 206 l-2 2.5" stroke="${dd}" stroke-width="1.6"/>`)
 +`<path d="M142 138 L158 138 L161 158 L139 158Z" fill="${c}" ${st}/>`
 +`<path d="M150 148 C130 148 126 170 131 186 C135 197 165 197 169 186 C174 170 170 148 150 148Z" fill="${c}" ${st}/><ellipse cx="150" cy="176" rx="11" ry="12" fill="${bl}" opacity=".7"/><path d="M141 160 q3 2 6 0 M153 160 q3 2 6 0" stroke="${d}" stroke-width="1.3" fill="none"/>`
 +`<path d="M130 182 L170 182 L167 197 L161 190 L156 200 L150 191 L144 199 L139 190 L133 197Z" fill="${moss}" stroke="${mossd}" stroke-width="1.8" stroke-linejoin="round"/><path d="M138 185 l5 5 M143 185 l-5 5" stroke="#c9a24a" stroke-width="1.6"/>`
 +both(lim('M137 157 Q126 168 141 171',7))+`<ellipse cx="150" cy="168" rx="8.5" ry="9.5" fill="#3fd0b0" stroke="#1f7a6a" stroke-width="2"/><ellipse cx="147" cy="164" rx="2.6" ry="3.4" fill="#fff" opacity=".75"/>`
 +both(`<path d="M127 116 Q102 100 88 106 Q102 124 129 131Z" fill="${c}" ${st}/><path d="M124 118 Q106 108 97 109 Q108 121 126 127Z" fill="#e9a08e" opacity=".75"/>`)
 +`<path d="M150 98 C129 98 123 112 124 124 C125 138 137 146 150 146 C163 146 175 138 176 124 C177 112 171 98 150 98Z" fill="${c}" ${st}/><ellipse cx="150" cy="104" rx="14" ry="4" fill="${l}" opacity=".5"/>`
 +both(`<ellipse cx="140" cy="119" rx="8.5" ry="9.5" fill="#ffd23a" ${st}/><circle cx="141" cy="120" r="3.8" fill="#2a1a0a"/><circle cx="138.6" cy="117" r="1.7" fill="#fff"/><path d="M131 128 q3 2 6 1" stroke="${d}" stroke-width="1.2" fill="none"/>`)
 +`<path d="M148 126 q2 3 4 0" stroke="${dd}" stroke-width="1.4" fill="none"/><path d="M140 134 Q150 141 160 134" stroke="${dd}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M146 136.5 l2 3.5 l2-3" fill="#fff" stroke="${dd}" stroke-width=".8"/>`
 +`<path d="M146 99 Q141 87 132 85 M150 98 Q152 85 159 80 M155 99 Q164 91 170 93 M143 100 Q134 94 128 97" stroke="#ddd8c6" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 g=`<g transform="translate(150 206) scale(${(sp==='skulk0'?.62:.85)*k}) translate(-150 -206)">${g}</g>`}
 else if(sp==='skulk2'){g=`<ellipse cx="150" cy="206" rx="52" ry="5.5" fill="#000" opacity=".22"/>`
 +both(lim('M138 172 Q124 188 126 202',17)+`<ellipse cx="122" cy="204" rx="16" ry="6" fill="${c}" ${st}/><path d="M108 202 l-4 4 M114 205 l-3 4 M120 206 l-1 4" stroke="${bone}" stroke-width="2.4" stroke-linecap="round"/>`)
 +`<path d="M136 100 L164 100 L168 120 L132 120Z" fill="${c}" ${st}/>`
 +`<path d="M150 112 C118 112 110 140 116 166 C120 186 180 186 184 166 C190 140 182 112 150 112Z" fill="${c}" ${st}/><ellipse cx="150" cy="154" rx="19" ry="20" fill="${bl}" opacity=".6"/><path d="M140 146 h20 M141 156 h18 M143 166 h14" stroke="${d}" stroke-width="1.4" opacity=".7"/>`
 +`<path d="M116 128 Q140 150 150 186 L138 186 Q130 156 112 140Z" fill="${moss}" stroke="${mossd}" stroke-width="1.8" stroke-linejoin="round"/>`
 +`<path d="M118 168 L182 168 L178 187 L170 179 L163 191 L155 181 L147 192 L139 180 L131 190 L124 179Z" fill="${moss}" stroke="${mossd}" stroke-width="1.8" stroke-linejoin="round"/>`
 +both(lim('M124 122 Q102 140 106 166',15)+`<path d="M108 136 l8 -3 M106 146 l8 -2" stroke="${d}" stroke-width="2" stroke-linecap="round"/><circle cx="106" cy="171" r="10.5" fill="${c}" ${st}/><path d="M99 171 q3 3 6 0 q3 3 6 0" stroke="${dd}" stroke-width="1.4" fill="none"/><path d="M98 178 l-2 4 M104 181 l-1 4 M110 180 l1 4" stroke="${bone}" stroke-width="2.2" stroke-linecap="round"/>`)
 +`<path d="M134 116 Q150 134 166 116" stroke="#6b4a2a" stroke-width="2" fill="none"/><ellipse cx="150" cy="131" rx="6.5" ry="7.5" fill="#3fd0b0" stroke="#1f7a6a" stroke-width="2"/><ellipse cx="148" cy="128.5" rx="2" ry="2.6" fill="#fff" opacity=".75"/>`
 +both(`<path d="M126 84 Q104 70 92 76 Q100 80 98 84 Q110 94 128 98Z" fill="${c}" ${st}/><path d="M124 86 Q108 78 101 79 Q110 90 125 94Z" fill="#e9a08e" opacity=".6"/><path d="M136 64 Q130 54 132 48 Q140 56 143 63Z" fill="${bone}" stroke="${boned}" stroke-width="1.6"/>`)
 +`<path d="M150 62 C126 62 120 76 121 88 C122 102 134 110 150 110 C166 110 178 102 179 88 C180 76 174 62 150 62Z" fill="${c}" ${st}/>`
 +`<path d="M127 80 Q150 70 173 80 L172 87 Q150 79 128 87Z" fill="${d}"/>`
 +both(`<path d="M131 85 L147 90 Q147 99 139 99 Q131 99 131 90Z" fill="#ffb02a" ${st}/><circle cx="141" cy="93" r="3.4" fill="#2a1a0a"/><circle cx="139.5" cy="91.5" r="1.2" fill="#fff"/>`)
 +`<path d="M147 96 q3 3 6 0" stroke="${dd}" stroke-width="1.4" fill="none"/><path d="M137 104 Q150 99 163 104" stroke="${dd}" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M141 102.5 l2 5 l2.5-5.6Z M159 102.5 l-2 5 l-2.5-5.6Z" fill="#fff" stroke="${dd}" stroke-width=".9"/>`
 +`<path d="M146 63 Q142 52 134 50 M152 62 Q155 50 162 47" stroke="#ddd8c6" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 g=`<g transform="translate(150 206) scale(${k}) translate(-150 -206)">${g}</g>`}
 else{g=`<defs><radialGradient id="skAu${U}"><stop offset=".4" stop-color="#8a3aff" stop-opacity=".45"/><stop offset="1" stop-color="#8a3aff" stop-opacity="0"/></radialGradient></defs><ellipse cx="150" cy="120" rx="110" ry="96" fill="url(#skAu${U})"/><ellipse cx="150" cy="206" rx="66" ry="6.5" fill="#000" opacity=".28"/>`
 +`<path d="M112 84 L188 84 L208 198 L196 189 L188 203 L176 191 L164 203 L150 193 L136 203 L124 191 L112 203 L104 189 L92 198Z" fill="#2c2340" stroke="#15101f" stroke-width="2" stroke-linejoin="round"/>`
 +both(`<path d="M128 74 L118 56 L136 70Z M114 84 L100 70 L118 82Z" fill="${d}" ${st}/>`)
 +both(lim('M134 162 L128 198',26)+`<ellipse cx="124" cy="203" rx="21" ry="7" fill="${c}" ${st}/><path d="M106 202 l-5 5 M113 206 l-3 5 M121 207 l-1 5" stroke="${bone}" stroke-width="3" stroke-linecap="round"/>`)
 +`<path d="M134 46 L166 46 L174 76 L126 76Z" fill="${c}" ${st}/>`
 +`<path d="M150 68 C108 68 94 90 102 120 C108 146 126 170 150 170 C174 170 192 146 198 120 C206 90 192 68 150 68Z" fill="${c}" ${st}/><path d="M150 76 C130 76 120 90 124 104 Q150 112 176 104 C180 90 170 76 150 76Z" fill="${l}" opacity=".35"/><path d="M126 104 Q150 114 174 104 M150 104 V160" stroke="${d}" stroke-width="2.2" fill="none"/><path d="M137 124 h9 M154 124 h9 M138 136 h8 M154 136 h8" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/>`
 +`<path d="M120 156 L180 156 L178 176 L170 169 L163 182 L155 172 L147 183 L139 171 L131 181 L123 170Z" fill="#3a2d4a" stroke="#15101f" stroke-width="1.8" stroke-linejoin="round"/><rect x="118" y="148" width="64" height="11" rx="3" fill="#4a3220" stroke="#22150a" stroke-width="1.8"/><circle cx="150" cy="153.5" r="9" fill="#b050ff" opacity=".35"/><ellipse cx="150" cy="153.5" rx="5.5" ry="6.5" fill="#c070ff" stroke="#5a1a8a" stroke-width="1.8"/>`
 +both(lim('M110 92 Q76 110 80 140',24)+lim('M80 140 Q82 158 93 166',24)+`<ellipse cx="88" cy="114" rx="11" ry="8" fill="${l}" opacity=".35" transform="rotate(-35 88 114)"/><path d="M78 126 l9 -4 M77 136 l9 -2" stroke="${d}" stroke-width="2.2" stroke-linecap="round"/><circle cx="95" cy="170" r="15" fill="${c}" ${st}/><path d="M86 168 q4 4 8 0 q4 4 8 0" stroke="${dd}" stroke-width="1.6" fill="none"/><path d="M84 181 l-3 6 M92 185 l-1 6 M100 184 l1 6 M106 179 l3 5" stroke="${bone}" stroke-width="3" stroke-linecap="round"/><path d="M104 80 L98 66 L112 78Z" fill="${bone}" stroke="${boned}" stroke-width="1.6"/>`)
 +both(`<path d="M130 52 Q114 44 116 33 Q124 42 138 45Z" fill="${bone}" stroke="${boned}" stroke-width="1.8" stroke-linejoin="round"/><path d="M128 60 Q110 52 102 56 Q112 66 129 68Z" fill="${c}" ${st}/>`)
 +`<path d="M150 40 C131 40 126 52 127 62 C128 74 138 82 150 82 C162 82 172 74 173 62 C174 52 169 40 150 40Z" fill="${c}" ${st}/>`
 +both(`<circle cx="140" cy="60" r="8" fill="#b050ff" opacity=".35"/><path d="M133 56 L147 61 L145 65.5 L134 62.5Z" fill="#e2a8ff" stroke="#6a1aa0" stroke-width="1.4"/><path d="M128 51 L148 59" stroke="${dd}" stroke-width="4" stroke-linecap="round"/>`)
 +`<path d="M136 72 Q150 68 164 72 Q158 81 150 81 Q142 81 136 72Z" fill="#3a1020" stroke="${dd}" stroke-width="1.8"/><path d="M140 77 l2-6 l2.5 6Z M160 77 l-2-6 l-2.5 6Z" fill="#fff" stroke="${dd}" stroke-width=".9"/><path d="M144 46 l-3-7 l5 5Z M150 44 l0-8 l3 7Z M156 46 l3-7 l-1 7Z" fill="${d}" ${st}/>`;
 g=`<g transform="translate(150 206) scale(${.93*k}) translate(-150 -206)">${g}</g>`}
 return g}

function drawDino(sp,cu={}){if(typeof sp==='string'&&SPECIES[sp]&&SPECIES[sp].star&&!cu._s)return drawDino(sp,Object.assign({},cu,{_s:1}))+SSPK;if(typeof sp==='string'&&sp.startsWith('gold_')&&SPECIES[sp]&&SPECIES[sp].gold)return `<g filter="url(#goldF)">${gevoParts(sp.slice(5),cu.size,1)}${drawDino(sp.slice(5),{size:cu.size})}${gevoParts(sp.slice(5),cu.size,0)}</g>${GOLDSPK}`;if(SPECIES[sp]&&(SPECIES[sp].skulkDraw||SPECIES[sp].imgOnly)&&(IMG[sp]||petImg(sp)))return imgDino(sp,{size:cu.size},SPECIES[sp]);
 if((IMG[SPECIES[sp].imgOf||sp]||petImg(SPECIES[sp].imgOf||sp))&&!SPECIES[sp].noIMG&&!Object.keys(cu).some(x=>x!=="size"&&x!=="_s"&&cu[x]))return imgDino(sp,cu,SPECIES[sp]);if(SPECIES[sp].skulkDraw)return drawSkulk(sp,cu);
 const S=SPECIES[sp],k=S.kind,NAT=!S.robo&&k!=='figure'&&k!=='dragon'&&!S.toy,col=cu.color||(NAT&&typeof hdNat==='function'?hdNat(S.col):S.col),dk=shade(col,-.32),dd=shade(col,-.5),lt=shade(col,.55),id='dc'+(++dUid),BONE='#efe4c8',HORN='#e8dcc0',BEAK='#5a4636';
 const toes=x=>`<path d="M${x-15} 205 q5 -9 10 0 q5 -9 10 0 q5 -9 10 0Z" fill="${BONE}"/>`;
 const leg=(x,top,w,c)=>{const l=x-w/2,r=x+w/2,mid=top+(200-top)*.45;return `<path d="M${l} ${top} C${l-6} ${top+14} ${l-5} ${mid} ${l+3} ${mid+12} Q${l+4} 190 ${l-1} 200 L${r+5} 200 Q${r+4} 193 ${r-2} 188 C${r+1} ${mid+10} ${r+7} ${top+16} ${r} ${top}Z" fill="${c}"/><path d="M${l+3} ${mid+6} q${w*.3} 5 ${w*.55} 0" stroke="${shade(c,-.3)}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".6"/>`+toes(x)};
 const grad=`<linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dk}"/><stop offset=".5" stop-color="${col}"/><stop offset="1" stop-color="${col}"/></linearGradient>`;
 let body,back='',front='',head='',A,tex=[];
 if(HD[k]&&!S.noHD)return hdDino(sp,cu,S,k);
 if(k==='dragon'){const sc=(cu.size||1)*(S.size||1);return `<g transform="translate(150 205) scale(${sc}) translate(-150 -205)">${DRAG(160,170,.5,!!cu.sleep,col,{baby:S.baby,wyvern:S.wyvern,fire:S.fire&&!cu.sleep,nosmoke:!S.fire,scary:cu.eyes==='scary',bigTeeth:cu.teeth==='big',pattern:cu.pattern,spikeCol:cu.spikeCol})}</g>`}
 if(k==='cera'){
  body='M50 118 Q60 72 132 70 Q190 70 212 100 Q222 128 208 156 Q170 172 120 170 Q70 168 52 150 Q44 136 50 118Z';
  const edge=(pts)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="${dk}"/>`).join('');
  const fr=S.frill==='small'?`<path d="M202 112 Q192 74 228 68 Q224 92 216 114Z" fill="${dk}"/><path d="M206 110 Q200 82 222 76 Q218 94 214 110Z" fill="${shade(col,-.1)}"/>`
   :`<path d="M206 130 Q164 94 182 50 Q212 22 248 42 Q260 68 238 106Z" fill="${dk}"/><path d="M210 124 Q176 92 190 58 Q214 36 242 50 Q250 70 234 102Z" fill="${shade(col,-.08)}"/><path d="M200 112 Q196 84 212 64 M222 106 Q222 78 236 58" stroke="${dk}" stroke-width="3" fill="none" opacity=".6"/>`
     +(S.frill==='spiky'?[[178,78,-62],[184,52,-40],[204,32,-18],[228,26,4],[250,36,26],[258,58,48]].map(([x,y,a])=>`<path transform="rotate(${a} ${x} ${y})" d="M${x-7} ${y+8} L${x} ${y-34} L${x+7} ${y+8}Z" fill="${HORN}" stroke="${shade(HORN,-.2)}" stroke-width="1.5"/>`).join(''):edge([[182,66],[190,48],[206,36],[224,32],[242,40],[252,56],[250,76]]));
  back=`<path d="M56 112 Q20 116 2 144 Q8 150 16 146 Q34 136 56 142Z" fill="url(#g${id})"/>`+leg(82,140,26,dk)+leg(182,140,26,dk)+fr;
  front=leg(108,140,28,col)+leg(206,140,28,col);
  head=`<path d="M196 96 Q232 80 262 94 Q286 106 288 124 Q282 140 260 140 Q228 142 206 132 Q192 118 196 96Z" fill="${col}"/><path d="M206 128 Q236 138 262 134" stroke="${dk}" stroke-width="2" fill="none"/><path d="M280 110 Q300 118 292 138 Q284 132 274 132Z" fill="${BEAK}"/><path d="M244 132 L284 128" stroke="${dd}" stroke-width="2.5"/><circle cx="276" cy="108" r="2.2" fill="${dd}"/>`
   +(S.brow?`<path d="M228 98 Q244 66 282 46 Q260 74 242 104Z" fill="${shade(HORN,-.12)}"/><path d="M240 100 Q258 70 294 54 Q270 80 252 106Z" fill="${HORN}"/>`:'')
   +(S.nose==='small'?`<path d="M264 100 Q270 88 278 82 Q278 96 276 104Z" fill="${HORN}"/>`:S.nose==='big'?`<path d="M258 104 Q264 74 282 46 Q284 80 278 108Z" fill="${HORN}" stroke="${shade(HORN,-.2)}" stroke-width="1.5"/>`:'');
  A={top:[236,88],mouth:[[244,134],[280,130]],back:[[64,98],[88,80],[112,72],[136,70],[160,71],[184,80]],feet:[82,108,182,206],eye:[236,108],brow:1,arm:[194,124],belly:'M74 152 Q130 176 198 150 Q184 168 124 170 Q84 168 74 152Z'};
  tex=[[90,100],[120,92],[150,96],[176,104],[110,124],[140,120],[170,128],[96,136]];
 } else if(k==='rex'){
  body='M96 116 Q110 80 170 78 Q214 80 226 104 Q232 130 212 148 Q180 166 140 160 Q104 152 96 116Z';
  const thigh=(dx,c)=>`<path d="M${120+dx} 118 Q${150+dx} 98 ${178+dx} 128 Q${182+dx} 158 ${162+dx} 168 L${158+dx} 198 L${136+dx} 198 L${144+dx} 166 Q${118+dx} 150 ${120+dx} 118Z" fill="${c}"/><path d="M${132+dx} 205 q6 -10 11 0 q6 -10 11 0 q6 -10 11 0Z" fill="${BONE}"/>`;
  back=`<path d="M104 104 Q50 94 0 110 Q2 118 8 120 Q56 124 110 140Z" fill="url(#g${id})"/>`+thigh(24,dk);
  front=thigh(0,col)+`<path d="M212 130 q14 4 16 14" stroke="${col}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M226 142 l4 6 M222 144 l2 7" stroke="${BONE}" stroke-width="2.5" stroke-linecap="round"/>`;
  head=`<path d="M198 94 Q204 60 236 52 Q276 46 296 62 Q300 76 296 86 L292 94 Q262 98 232 104 Q208 108 198 94Z" fill="${col}"/><path d="M226 104 L294 96 Q292 112 270 118 Q242 122 226 104Z" fill="${dk}"/><path d="M240 58 Q252 52 264 56" stroke="${dd}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="290" cy="64" r="2.6" fill="${dd}"/><g fill="#fff">${[236,246,256,266,276,286].map(x=>`<path d="M${x-3} ${101-((x-236)/50)*7} l3 7 l3 -7Z"/>`).join('')}${[240,252,264,276].map(x=>`<path d="M${x-3} ${110-((x-236)/50)*7} l3 -6 l3 6Z"/>`).join('')}</g>`;
  A={top:[252,50],mouth:[[230,104],[290,96]],back:[[118,98],[140,82],[164,75],[188,76],[208,84]],feet:[148,172],eye:[252,68],brow:1,arm:[206,124],belly:'M118 138 Q160 166 214 136 Q200 158 160 162 Q128 160 118 138Z'};
  if(S.croc){head=`<path d="M198 96 Q204 70 228 64 L294 76 Q302 82 296 88 L234 102 Q210 106 198 96Z" fill="${col}"/><path d="M230 102 L294 88 Q294 96 280 100 L238 108 Q228 108 230 102Z" fill="${dk}"/><circle cx="288" cy="78" r="2.4" fill="${dd}"/><g fill="#fff">${[244,256,268,280].map(x=>`<path d="M${x-2.5} ${101-((x-236)/56)*10} l2.5 6 l2.5 -6Z"/>`).join('')}</g>`;A.eye=[244,76];A.top=[246,64];A.mouth=[[236,102],[290,90]]}
  if(S.sail)back=`<path d="M104 104 Q112 22 156 10 Q196 14 214 92Z" fill="${shade(col,-.15)}"/><g stroke="${dd}" stroke-width="2.5" opacity=".6">${[124,140,156,172,190].map((x,i)=>`<path d="M${x} 96 L${x+4} ${[48,26,16,24,50][i]}"/>`).join('')}</g><path d="M104 104 Q112 22 156 10 Q196 14 214 92" stroke="${dd}" stroke-width="3" fill="none"/>`+back;
  if(S.crest&&S.croc)head+=`<path d="M232 66 q10 -12 22 -6" stroke="${dk}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if(S.bull)head+=`<path d="M236 62 q-10 -14 -4 -26 q8 10 12 24Z" fill="${HORN}"/><path d="M256 58 q-4 -16 6 -26 q4 12 2 26Z" fill="${HORN}"/>`;
  if(S.twin)head+=`<path d="M230 66 q14 -34 30 -10Z" fill="#c0503a"/><path d="M244 64 q14 -34 30 -8Z" fill="#e07050"/>`;
  else if(S.crest)head+=`<path d="M242 58 l3 -15 l10 12Z" fill="${HORN}"/><path d="M262 52 q6 -7 12 0 q6 -7 12 0" stroke="${dd}" stroke-width="3" fill="none"/>`;
  if(S.dome){head=`<path d="M204 100 Q206 70 228 64 L276 74 Q290 80 288 92 L240 104 Q214 108 204 100Z" fill="${col}"/><path d="M222 70 Q226 36 254 36 Q280 40 280 76 Q252 66 222 70Z" fill="${shade(col,.15)}"/>${[226,240,256,272].map(x=>`<circle cx="${x}" cy="${x<250?72:70}" r="4" fill="${BONE}"/>`).join('')}<circle cx="284" cy="84" r="2.2" fill="${dd}"/><path d="M246 98 L286 92" stroke="${dd}" stroke-width="2.5"/>`;A.top=[252,36];A.eye=[256,82];A.mouth=[[246,98],[286,92]]}
  if(S.dwing){back=`<path d="M150 96 Q110 10 40 20 Q70 40 60 60 Q90 56 96 80 Q120 70 140 110Z" fill="${dk}"/><path d="M150 96 L48 24 M146 100 L64 58 M142 104 L96 80" stroke="${dd}" stroke-width="2.5" opacity=".6"/>`+back}
  if(S.dhorn){head+=`<path d="M234 66 L220 40 L244 60Z M252 62 L246 34 L262 58Z" fill="${BONE}"/>`}
  if(S.fire){head+=`<path d="M288 100 Q320 90 330 104 Q318 104 326 116 Q310 110 298 116Z" fill="#ffb84a"/><path d="M290 102 Q310 98 318 106 Q308 106 300 110Z" fill="#ffe14a"/>`}
  if(S.feathers){back+=`<path d="M4 108 l-10 -10 l14 4 l-8 -12 l14 8 l-2 -12 l12 16Z" fill="${dk}"/>`;front+=`<path d="M212 128 l10 18 l4 -10 l6 12 l2 -12" fill="${dk}"/><path d="M150 196 q8 -16 18 -12" stroke="${BONE}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
  if(S.smallHead){const T=(x,y)=>[230+(x-230)*.72,96+(y-96)*.72];head=`<g transform="translate(230 96) scale(.72) translate(-230 -96)">${head}</g>`;A.eye=T(...A.eye);A.top=T(...A.top);A.mouth=A.mouth.map(p=>T(...p))}
  tex=[[130,100],[160,92],[190,96],[150,120],[180,118],[205,110],[60,108],[80,112]];
 } else if(k==='stego'){
  body='M44 150 Q52 96 112 74 Q160 60 200 88 Q232 112 236 150 Q200 172 140 172 Q80 172 44 150Z';
  const kite=(x,y,h,c)=>`<path d="M${x-14} ${y+12} Q${x-17} ${y-h*.4} ${x} ${y-h} Q${x+17} ${y-h*.4} ${x+14} ${y+12}Z" fill="${c}" stroke="${shade(c,-.25)}" stroke-width="1.5"/>`;
  const P=[[70,112,26],[92,92,34],[116,80,42],[140,74,44],[164,78,40],[186,90,32],[206,106,24]];
  back=`<path d="M50 140 Q20 136 0 120 Q4 140 12 150 Q30 158 52 156Z" fill="url(#g${id})"/><path d="M8 124 L-4 100 L18 120Z M20 132 L10 106 L30 128Z M10 146 L-6 152 L12 140Z M22 150 L8 162 L26 146Z" fill="${BONE}"/>`
   +(S.plates==='kentro'?[[172,82,30],[190,90,26],[206,102,20]].map(([x,y,h])=>kite(x,y,h,'#e86a3a')).join('')+[[70,112],[88,96],[106,84],[124,76],[142,72],[160,74]].map(([x,y],i)=>`<path d="M${x-6} ${y+10} L${x-14} ${y-40-i*2} L${x+6} ${y+8}Z" fill="${BONE}" stroke="${shade(BONE,-.25)}" stroke-width="1.5"/>`).join('')+`<path d="M196 122 L232 150 L200 134Z" fill="${BONE}" stroke="${shade(BONE,-.25)}" stroke-width="1.5"/><path d="M30 134 L4 104 L40 128Z M40 140 L20 112 L50 134Z" fill="${BONE}"/>`
    :S.plates==='chung'?P.map(([x,y,h])=>`<path d="M${x-11} ${y+12} L${x} ${y-h*.8} L${x+11} ${y+12}Z" fill="#d86a4a" stroke="${shade('#d86a4a',-.25)}" stroke-width="1.5"/>`).join('')+`<path d="M30 132 L16 108 L38 128Z" fill="${BONE}"/>`
    :P.map(([x,y,h],n)=>kite(x+10,y-2,h*.9,shade('#e0603a',-.15))).join('')+P.map(([x,y,h])=>kite(x,y,h,'#e86a3a')).join(''))+leg(92,140,28,dk)+leg(192,152,24,dk);
  front=leg(116,140,30,col)+leg(210,152,26,col);
  head=`<path d="M220 134 Q244 124 266 138 Q276 150 264 158 Q240 162 226 154Z" fill="${col}"/><path d="M262 140 Q280 146 274 156 Q268 154 262 154Z" fill="${BEAK}"/><path d="M236 154 L266 152" stroke="${dd}" stroke-width="2"/>`;
  A={top:[248,128],mouth:[[244,156],[266,153]],back:[[60,126],[226,118]],feet:[92,116,192,210],eye:[250,142],arm:[206,128],belly:'M68 154 Q140 182 222 152 Q200 170 140 172 Q86 170 68 154Z'};
  tex=[[90,130],[120,120],[150,116],[180,124],[110,146],[150,146],[190,144]];
 } else if(k==='shark'){
  body='M30 120 Q80 82 170 84 Q240 88 288 116 Q250 140 170 146 Q90 148 30 120Z';
  const TL=cu.tail||(S.longtail?'long':'normal');
  back=(TL==='big'?`<path d="M40 116 L-14 30 Q14 96 10 120 Q14 144 -10 200 L40 126Z" fill="${dk}"/>`:TL==='long'?`<path d="M40 114 Q0 70 -60 34 Q-14 86 14 118 Q16 136 6 152 L40 126Z" fill="${dk}"/>`:`<path d="M40 116 L0 66 Q18 98 14 120 Q18 140 6 162 L40 126Z" fill="${dk}"/>`)+`<path d="M196 134 L170 176 Q200 164 222 138Z" fill="${dk}"/>`;
  front=(cu.fin==='giant'?`<path d="M126 88 L150 -24 Q192 36 200 90Z" fill="${dk}"/>`:cu.fin==='big'?`<path d="M134 88 L158 10 Q184 54 194 90Z" fill="${dk}"/>`:`<path d="M140 88 L160 40 Q176 68 188 90Z" fill="${dk}"/>`)+`<path d="M66 106 l10 -16 l10 16Z" fill="${dk}"/><path d="M212 134 L194 178 Q222 166 238 136Z" fill="${col}"/><g stroke="${dd}" stroke-width="2.5" fill="none" opacity=".6">${[220,229,238].map(x=>`<path d="M${x} 104 q-4 12 0 24"/>`).join('')}</g>`+(S.collar?`<path d="M212 92 Q206 118 214 142 L230 142 Q222 118 228 90Z" fill="${dd}"/>`:'')+(S.spots?`<g clip-path="url(#${id})" fill="#f4f4f8" opacity=".85">${[[70,108],[96,100],[122,96],[150,94],[180,96],[206,100],[84,120],[112,114],[140,112],[168,112],[196,114],[224,108],[100,132],[130,128],[160,128],[190,126]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6"/>`).join('')}</g>`:'')+(S.stripes?`<g clip-path="url(#${id})" fill="${dd}" opacity=".5">${[70,96,122,148,174,200].map(x=>`<path d="M${x} 84 l10 0 l-6 34 l-10 0Z"/>`).join('')}</g>`:'');
  head=S.spots?`<path d="M262 124 L290 118" stroke="${dd}" stroke-width="4" stroke-linecap="round"/>`:`<path d="M236 130 L280 122" stroke="${dd}" stroke-width="3" stroke-linecap="round"/>`+(S.fangs||S.white?`<g fill="#fff">${[242,250,258,266,274].map((x,i)=>`<path d="M${x-3} ${129-i*1.6} l3 7 l3 -7Z"/>`).join('')}</g>`:'');
  A={top:[214,86],mouth:[[238,129],[278,123]],back:[[100,88],[124,85],[196,86],[220,90]],feet:[],eye:[254,106],belly:S.white?'M44 126 Q160 150 280 120 Q250 140 170 146 Q90 148 44 126Z':'M60 128 Q160 154 268 122 Q240 140 170 146 Q100 148 60 128Z'};
  if(S.armor){head=`<path d="M206 86 Q262 86 290 116 L284 134 Q250 144 208 142 Q200 114 206 86Z" fill="${shade(col,-.22)}"/><path d="M222 92 Q230 116 224 140 M246 92 Q254 116 250 140" stroke="${dd}" stroke-width="3" fill="none" opacity=".6"/><path d="M252 130 L288 122 L284 134Z" fill="#efe4c8"/><path d="M256 132 L286 128" stroke="${dd}" stroke-width="2"/>`}
  if(S.goblin&&!cu.nose){head+=`<path d="M262 100 L308 108 L266 118Z" fill="${col}"/><path d="M238 130 L280 134 L246 144Z" fill="${shade(col,-.15)}"/><g fill="#fff">${[248,258,268].map(x=>`<path d="M${x} 133 l2 -6 l2 6Z"/>`).join('')}</g>`}
  if(cu.nose==='long'){head+=`<path d="M268 106 L306 114 L270 126Z" fill="${col}"/>`}
  if(cu.nose==='saw'){head+=`<path d="M270 110 L306 114 L270 122Z" fill="${col}"/><g fill="#fff">${[278,287,296].map(x=>`<path d="M${x} 112 l2 -6 l2 6Z M${x} 120 l2 6 l2 -6Z"/>`).join('')}</g>`}
  if(cu.nose==='hammer'){head+=`<path d="M256 100 Q266 92 276 94 L276 136 Q266 136 256 128Z" fill="${col}"/><rect x="270" y="66" width="22" height="94" rx="10" fill="${col}"/><circle cx="281" cy="74" r="6" fill="#fff"/><circle cx="282" cy="74" r="3.5" fill="#2a1a10"/>`;A.eye=[281,150]}
  tex=[[90,104],[120,98],[150,96],[180,98],[200,108]];
 } else if(k==='plesio'){
  const big=S.neck==='none';
  body=big?'M50 128 Q70 90 150 88 Q220 90 238 124 Q224 160 150 164 Q76 164 50 128Z':'M70 130 Q90 96 150 94 Q210 96 226 128 Q214 160 150 164 Q90 164 70 130Z';
  back=`<path d="M${big?56:76} 124 Q40 126 16 138 Q44 146 ${big?58:78} 140Z" fill="url(#g${id})"/><path d="M100 150 Q80 180 56 194 Q96 188 118 156Z" fill="${dk}"/><path d="M188 150 Q198 182 212 198 Q222 176 204 150Z" fill="${dk}"/>`;
  front=`<path d="M122 156 Q104 190 84 204 Q124 196 138 160Z" fill="${col}"/><path d="M206 150 Q224 182 242 196 Q240 170 220 146Z" fill="${col}"/>`;
  if(S.neck==='long'){head=`<path d="M206 116 Q250 96 252 56 Q252 22 278 14" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="286" cy="14" rx="15" ry="9" fill="${col}"/><path d="M286 19 L300 17" stroke="${dd}" stroke-width="2"/>`;A={top:[284,6],eye:[286,11],mouth:[[286,19],[300,17]]}}
  else if(big){head=S.n==='Kronosaurus'?`<path d="M192 96 Q252 74 304 106 Q306 122 294 132 Q250 150 196 146Z" fill="${col}"/><path d="M200 104 Q230 92 262 92" stroke="${dd}" stroke-width="2" fill="none" opacity=".5"/>`:`<path d="M200 104 Q250 90 298 110 Q300 120 292 126 Q250 140 204 140Z" fill="${col}"/>`;head+=`<path d="M214 128 L294 122" stroke="${dd}" stroke-width="3"/><g fill="#fff">${[224,236,248,260,272,284].map((x,i)=>`<path d="M${x-3} ${128-i*.6} l3 8 l3 -8Z"/>`).join('')}</g>`;A={top:[244,94],eye:[246,108],mouth:[[216,128],[292,122]]}}
  else{head=`<path d="M206 114 Q236 84 252 56" stroke="${col}" stroke-width="20" fill="none" stroke-linecap="round"/><ellipse cx="264" cy="50" rx="19" ry="11" fill="${col}"/><path d="M266 56 L282 54" stroke="${dd}" stroke-width="2"/>`;A={top:[262,40],eye:[264,46],mouth:[[266,56],[282,54]]}}
  Object.assign(A,{back:[[110,96],[134,92],[158,92],[182,96]],feet:[],belly:'M90 150 Q150 176 214 148 Q200 164 150 164 Q104 164 90 150Z'});
  tex=[[110,110],[140,104],[170,104],[196,112],[130,130],[166,130]];
 } else if(k==='mosa'){
  body='M40 124 Q80 98 160 98 Q222 98 252 112 Q240 138 160 140 Q80 142 40 124Z';
  back=`<path d="M46 120 Q32 120 20 124 L8 98 Q16 118 12 134 L4 160 Q24 140 46 132Z" fill="${dk}"/><path d="M100 134 Q92 160 80 170 Q110 162 118 138Z" fill="${dk}"/><path d="M196 132 Q188 160 176 172 Q206 162 214 136Z" fill="${dk}"/>`;
  front=`<path d="M116 134 Q110 160 98 172 Q126 164 132 138Z" fill="${col}"/><path d="M212 132 Q206 160 196 174 Q224 162 230 136Z" fill="${col}"/>`;
  head=`<path d="M236 104 Q272 96 300 110 Q302 118 294 120 L240 128Z" fill="${col}"/><path d="M240 128 L294 120 Q292 130 270 133 L244 134Z" fill="${dk}"/><g fill="#fff">${[248,258,268,278,288].map((x,i)=>`<path d="M${x-3} ${127-i*1.3} l3 7 l3 -7Z"/>`).join('')}</g>`;
  if(S.rostrum)head+=`<path d="M292 108 L306 116 L294 122Z" fill="${col}"/>`;
  A={top:[256,98],mouth:[[244,128],[292,121]],back:[[90,104],[118,99],[146,98],[174,98],[202,100]],feet:[],eye:[258,108],belly:'M60 128 Q160 150 246 120 Q230 136 160 140 Q90 142 60 128Z'};
  tex=[[80,112],[110,108],[140,106],[170,106],[200,108],[120,126],[160,126]];
 } else if(k==='ichthy'){
  const O=S.orca;
  body=O?'M50 122 Q90 76 170 78 Q250 82 282 120 Q256 148 170 150 Q96 152 50 122Z':'M60 120 Q100 86 170 88 Q220 92 244 112 Q222 136 170 140 Q100 142 60 120Z';
  back=`<path d="${O?'M56 120 L14 80 Q32 108 28 122 Q32 138 14 166 L56 126Z':'M66 118 L28 76 Q44 104 40 120 Q44 136 28 164 L66 124Z'}" fill="${dk}"/>`;
  front=(O?`<path d="M140 82 L152 18 L178 84Z" fill="${col}"/><path d="M200 136 L180 176 L224 140Z" fill="${col}"/><path d="M58 124 Q120 130 180 127 Q250 122 280 121 Q256 148 170 150 Q96 152 58 124Z" fill="#f4f4f8"/><ellipse cx="236" cy="98" rx="16" ry="7" fill="#f4f4f8"/><path d="M120 92 Q130 84 150 86 Q140 96 120 92Z" fill="#9a9aa8" opacity=".6"/>`:`<path d="M150 90 L166 58 L184 92Z" fill="${dk}"/><path d="M200 130 L184 160 L218 136Z" fill="${dk}"/>`);
  head=O?`<path d="M262 128 Q272 132 282 124" stroke="${dd}" stroke-width="2.5" fill="none"/>`:`<path d="M234 104 L300 112 L236 122Z" fill="${col}"/><path d="M240 116 L298 113" stroke="${dd}" stroke-width="2"/>`;
  A=O?{top:[230,82],mouth:[[262,128],[282,124]],back:[[100,86],[124,80],[196,80],[222,86]],feet:[],eye:[256,108],belly:'M58 124 Q120 130 180 127 Q250 122 280 121 Q256 148 170 150 Q96 152 58 124Z'}:{top:[214,92],mouth:[[240,116],[296,113]],back:[[110,92],[134,89],[200,92]],feet:[],eye:[222,106],belly:'M70 124 Q160 148 236 118 Q220 136 170 140 Q100 142 70 124Z'};
  tex=O?[]:[[100,104],[130,100],[160,98],[190,102]];
 } else if(k==='squid'){
  const GS=S.n==='Giant squid';body=GS?'M20 120 Q60 104 140 106 Q172 108 180 120 Q172 132 140 134 Q60 136 20 120Z':'M30 120 Q64 84 140 90 Q174 96 182 120 Q174 146 140 150 Q64 156 30 120Z';
  back=(GS?`<path d="M30 114 L0 100 L14 120 L0 140 L30 126Z" fill="${dk}"/>`:`<path d="M44 110 L6 84 L26 120 L6 156 L44 130Z" fill="${dk}"/><g fill="#fff">${[0,1].map(t=>[282,290,298].map(x=>`<path d="M${x} ${126+t*30} l2 -6 l2 6Z"/>`).join('')).join('')}</g>`)+[0,1].map(t=>`<path d="M200 ${116+t*10} Q250 ${150+t*20} 290 ${130+t*30}" stroke="${dk}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="292" cy="${130+t*30}" rx="9" ry="6" fill="${dk}"/>`).join('');
  front=[0,1,2,3,4,5,6,7].map(i=>{const y=104+i*5,dy=(i-3.5)*12;return `<path d="M196 ${y} Q236 ${y+dy*.5} 256 ${y+dy} Q266 ${y+dy+8} 258 ${y+dy+12}" stroke="${i%2?col:shade(col,-.12)}" stroke-width="8" fill="none" stroke-linecap="round"/>`}).join('')+`<ellipse cx="192" cy="120" rx="22" ry="24" fill="${col}"/><g fill="${dd}" opacity=".35">${[[80,110],[110,104],[130,124],[96,132]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`;
  head='';A={top:[190,96],mouth:[[204,128],[210,132]],back:[[70,100],[100,94],[130,94]],feet:[],eye:[194,116],belly:'M50 128 Q110 150 176 128 Q170 142 140 146 Q80 150 50 128Z'};
  tex=[];
 } else if(k==='turtle'){
  body='M66 140 Q84 78 160 80 Q230 84 240 140Z';
  back=`<path d="M92 138 Q70 166 50 176 Q90 172 112 142Z" fill="${dk}"/>`;
  front=`<path d="M60 136 Q150 156 246 136 Q240 152 150 156 Q70 154 60 136Z" fill="#e8d8a0"/><g fill="none" stroke="${dd}" stroke-width="3" opacity=".5"><path d="M110 88 L120 138 M160 82 L160 140 M206 90 L198 138 M76 116 Q160 104 236 116"/></g><path d="M200 140 Q232 172 274 194 Q220 192 186 148Z" fill="${shade(col,.15)}"/><path d="M232 122 Q252 112 260 100" stroke="${shade(col,.15)}" stroke-width="22" stroke-linecap="round" fill="none"/>`;
  head=`<ellipse cx="270" cy="98" rx="24" ry="17" fill="${shade(col,.15)}"/><path d="M286 98 Q298 104 290 112 L276 108Z" fill="${BEAK}"/>`;
  if(!S.sea){body='M66 150 Q70 66 156 62 Q236 66 244 150Z';back=leg(100,150,30,dk)+leg(200,150,30,dk);front=(S.dots?`<g fill="#ffd34a">${[[110,100],[150,86],[190,100],[130,124],[176,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>`:'')+(S.ridge?`<g fill="${dd}">${[100,130,160,190,220].map(x=>`<path d="M${x-10} ${x<150?84+Math.abs(150-x)*.3:84+Math.abs(150-x)*.3} l10 -18 l10 18Z"/>`).join('')}</g>`:'')+`<path d="M60 146 Q150 162 250 146 Q244 160 150 162 Q66 160 60 146Z" fill="#c8b890"/><g fill="none" stroke="${dd}" stroke-width="3" opacity=".5"><path d="M100 76 L116 148 M156 64 L156 150 M212 78 L196 148 M74 112 Q156 96 238 112"/></g>`+leg(122,150,30,col)+leg(222,150,30,col)+`<path d="M236 126 Q256 116 262 104" stroke="${shade(col,.15)}" stroke-width="22" stroke-linecap="round" fill="none"/>`}
  A={top:[266,82],mouth:[[262,108],[288,108]],back:[[100,92],[130,82],[160,80],[190,82],[220,92]],feet:S.sea?[]:[100,122,200,222],eye:[272,94],belly:'M80 140 Q160 150 230 140Z'};
  tex=[];
 } else if(k==='figure'){
  const R=S.rider,T=S.troll,O=S.orc,G=S.goblin,K=S.skulk;
  body=R?'M110 200 Q100 120 130 80 Q150 64 170 80 Q200 120 190 200Z':K?'M120 160 Q118 120 150 112 Q182 120 180 160 Q170 176 150 176 Q130 176 120 160Z':T?'M90 190 Q80 100 150 90 Q220 100 210 190Z':'M110 190 Q104 110 150 102 Q196 110 190 190Z';
  back=R?'':(K?`<path d="M124 150 Q100 170 104 200 M176 150 Q200 170 196 200" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/>`:`<path d="M${T?120:130} 186 V204 M${T?180:170} 186 V204" stroke="${dk}" stroke-width="${T?26:16}" stroke-linecap="round"/>`);
  front=(T?`<path d="M96 120 Q60 150 70 190" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M204 120 Q236 130 240 160" stroke="${col}" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M236 170 L250 90 Q262 80 268 92 L254 172Z" fill="#7a5a3a"/><path d="M110 150 H190 V176 H110Z" fill="#7a6a4a"/>`:'')
   +(O?`<path d="M112 120 H188 V170 H112Z" fill="#5a5a68"/><path d="M112 130 H188 M112 150 H188" stroke="#3a3a48" stroke-width="3"/><path d="M110 120 Q84 150 90 186 M190 120 Q216 150 210 186" stroke="${col}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M208 180 L230 120 L238 124 L216 184Z" fill="#a8acb8"/>`:'')
   +(G?`<path d="M114 130 Q96 160 100 186 M186 130 Q204 160 200 186" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M118 150 H182 V176 H118Z" fill="#7a5a3a"/>`:'')
   +(K?`<path d="M126 136 Q104 140 96 160 M174 136 Q196 140 204 160" stroke="${col}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M130 166 H170 V176 H130Z" fill="#8a7a6a"/>`:'')
   +(R?`<path d="M120 200 L110 140 Q130 120 150 124 Q170 120 190 140 L180 200Z" fill="#1a1a24"/><path d="M128 120 Q150 60 172 120Z" fill="#14141c"/><circle cx="142" cy="100" r="4" fill="#9ad8ff"/><circle cx="158" cy="100" r="4" fill="#9ad8ff"/><path d="M110 196 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16" fill="#1a1a24"/>`:'');
  const hy=K?96:R?96:T?70:O?80:96, hr=T?40:K?30:G?28:30;
  head=R?'':`<circle cx="150" cy="${hy}" r="${hr}" fill="${col}"/>`
   +(K?`<ellipse cx="136" cy="${hy-4}" rx="12" ry="14" fill="#e8f8ff"/><ellipse cx="164" cy="${hy-4}" rx="12" ry="14" fill="#e8f8ff"/><circle cx="138" cy="${hy-2}" r="7" fill="#4a8aa8"/><circle cx="166" cy="${hy-2}" r="7" fill="#4a8aa8"/><circle cx="138" cy="${hy-2}" r="3.5" fill="#111"/><circle cx="166" cy="${hy-2}" r="3.5" fill="#111"/><path d="M118 ${hy-10} L104 ${hy-18} L120 ${hy} M182 ${hy-10} L196 ${hy-18} L180 ${hy}" fill="${col}"/><path d="M140 ${hy+16} Q150 ${hy+22} 160 ${hy+16}" stroke="#5a4a4a" stroke-width="2.5" fill="none"/><path d="M146 ${hy-30} l-2 -12 M154 ${hy-30} l2 -14 M150 ${hy-30} v-10" stroke="#8a8070" stroke-width="2"/>`:'')
   +(T?`<ellipse cx="150" cy="${hy+10}" rx="14" ry="12" fill="${shade(col,-.12)}"/><path d="M130 ${hy+26} Q150 ${hy+34} 170 ${hy+26}" stroke="#3a3a2a" stroke-width="3" fill="none"/><path d="M138 ${hy+26} l3 -6 l3 6Z M156 ${hy+26} l3 -6 l3 6Z" fill="#fff"/>`:'')
   +(O?`<path d="M118 ${hy-6} Q120 ${hy-40} 150 ${hy-42} Q180 ${hy-40} 182 ${hy-6}Z" fill="#5a5a68"/>${[124,138,150,162,176].map(x=>`<path d="M${x-5} ${hy-34} L${x} ${hy-56} L${x+5} ${hy-34}Z" fill="#8a8a98"/>`).join('')}<path d="M136 ${hy+18} l3 -10 l3 10Z M158 ${hy+18} l3 -10 l3 10Z" fill="#fff"/><path d="M134 ${hy+18} Q150 ${hy+22} 166 ${hy+18}" stroke="#2a3a1a" stroke-width="3" fill="none"/>`:'')
   +(G?`<path d="M124 ${hy} L96 ${hy-16} L126 ${hy+10}Z M176 ${hy} L204 ${hy-16} L174 ${hy+10}Z" fill="${col}"/><path d="M140 ${hy+12} Q150 ${hy+18} 160 ${hy+12}" stroke="#2a3a1a" stroke-width="2.5" fill="none"/><path d="M150 ${hy-2} L158 ${hy+6} L150 ${hy+8}Z" fill="${shade(col,-.15)}"/>`:'');
  A={top:[150,hy-hr-4],mouth:[[140,hy+16],[160,hy+16]],back:[[130,104],[150,100],[170,104]],feet:[],eye:K||R?[-9999,-9999]:[162,hy-6],belly:'M0 0Z'};
  if(!K&&!R){head+=`<circle cx="${138}" cy="${hy-6}" r="${T?5:4.5}" fill="#fff"/><circle cx="${139}" cy="${hy-6}" r="${T?3:2.6}" fill="#2a1a10"/>`}
  tex=[];
 } else if(k==='ptero'){
  const metal=`url(#g${id})`;
  body='M120 128 Q140 108 180 110 Q206 114 210 128 Q200 142 170 144 Q136 144 120 128Z';
  back=`<path d="M150 116 L40 30 Q60 70 56 98 Q90 96 120 128Z" fill="${dk}"/><path d="M60 46 L116 120 M50 70 L118 124" stroke="${dd}" stroke-width="2.5" opacity=".6"/>`+(S.vane?`<path d="M122 132 Q80 150 40 156" stroke="${dk}" stroke-width="4" fill="none"/><path d="M40 156 L24 146 L18 162 L32 170Z" fill="${S.robo?'#6ae0ff':dk}"/>`:`<path d="M122 132 L100 140" stroke="${dk}" stroke-width="4"/>`);
  front=`<path d="M168 114 L260 40 Q252 80 262 108 Q220 110 196 134Z" fill="${col}"/><path d="M250 52 L192 122 M258 84 L198 128" stroke="${dd}" stroke-width="2.5" opacity=".6"/><path d="M150 142 l-6 22 M166 144 l2 22" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>`+(S.robo?`<g fill="#e8eef8">${[[132,124],[150,118],[170,118],[190,124],[160,136]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g><path d="M120 128 L104 132 L120 136" fill="#ff9a3a"/><path d="M118 130 L94 133 L118 134" fill="#ffe14a"/>`:'');
  const nx=S.longneck?236:206,ny=S.longneck?70:112;
  head=(S.longneck?`<path d="M200 118 Q222 96 236 74" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/>`:'')
   +`<ellipse cx="${nx+8}" cy="${ny}" rx="${S.bighead?22:16}" ry="${S.bighead?16:11}" fill="${col}"/><path d="M${nx+18} ${ny-6} L${nx+(S.longneck?84:62)} ${ny+2} L${nx+18} ${ny+8}Z" fill="${shade(col,.15)}"/>`
   +(S.crest==='back'?`<path d="M${nx} ${ny-6} L${nx-46} ${ny-26} L${nx+4} ${ny+2}Z" fill="${shade(col,-.15)}"/>`:S.crest==='tall'?`<path d="M${nx+2} ${ny-8} Q${nx+10} ${ny-44} ${nx+30} ${ny-40} L${nx+16} ${ny-4}Z" fill="#e05040"/>`:S.crest==='sail'?`<path d="M${nx+2} ${ny-8} Q${nx+20} ${ny-56} ${nx+52} ${ny-30} L${nx+22} ${ny-4}Z" fill="#ff7aa0"/>`:'')
   +(S.toothy?`<g fill="#fff">${[0,1,2,3].map(i=>`<path d="M${nx+24+i*8} ${ny+4} l2 5 l2 -5Z"/>`).join('')}</g>`:'')
   +(S.robo?`<circle cx="${nx+8}" cy="${ny-2}" r="7" fill="#6ae0ff" opacity=".35"/>`:'');
  A={top:[nx+8,ny-12],mouth:[[nx+20,ny+5],[nx+50,ny+4]],back:[[140,112],[160,108],[180,110]],feet:[],eye:[nx+8,ny-2],belly:'M130 134 Q170 146 204 132 Q196 142 170 144 Q140 144 130 134Z'};
  tex=[];
 } else if(k==='quad'){
  const LC=S.panda?'#2a2a2a':col,LD=S.panda?'#1a1a1a':dk;
  body=S.giraffe?'M90 100 Q100 70 160 70 Q216 72 222 100 Q216 124 160 126 Q100 126 90 100Z':S.hippo?'M50 140 Q56 96 150 92 Q236 94 244 140 Q238 172 150 174 Q60 172 50 140Z':S.wolf?'M70 132 Q80 104 150 102 Q206 100 222 112 Q234 130 218 146 Q150 154 86 150 Q70 146 70 132Z':S.slim?'M70 130 Q82 104 150 102 Q214 104 226 128 Q218 148 150 150 Q86 150 70 130Z':'M60 134 Q70 96 150 94 Q226 96 236 134 Q228 164 150 166 Q74 166 60 134Z';
  back=(S.ele?'':S.wolf?`<path d="M76 122 Q34 104 16 132 Q8 154 26 156 Q30 144 44 140 Q60 136 78 140Z" fill="${col}"/><path d="M24 136 Q14 148 22 154 Q26 146 34 142Z" fill="${shade(col,.3)}"/><path d="M150 102 l6 -12 l6 10 l7 -13 l5 13 l8 -10 l3 14Z M100 106 l5 -9 l5 8 l6 -10 l4 10Z" fill="${dk}"/>`:`<path d="M${S.giraffe?92:64} ${S.giraffe?96:124} Q40 ${S.giraffe?110:140} 34 ${S.giraffe?150:170}" stroke="${dk}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="34" cy="${S.giraffe?152:172}" r="${S.mane?8:4}" fill="${S.mane?'#a8642a':dk}"/>`)+leg(S.giraffe?110:96,S.giraffe?110:150,S.hippo||S.ele?30:20,LD)+leg(S.giraffe?196:200,S.giraffe?110:150,S.hippo||S.ele?30:20,LD);
  front=leg(S.giraffe?126:118,S.giraffe?112:152,S.hippo||S.ele?30:20,LC)+leg(S.giraffe?212:220,S.giraffe?110:150,S.hippo||S.ele?30:20,LC)
   +(S.stripes||S.zebra?`<g clip-path="url(#${id})" fill="${S.zebra?'#222':'#2a1a10'}">${[80,100,120,140,160,180,200,220].map(x=>`<path d="M${x} 90 q8 30 -2 70 l8 0 q8 -40 0 -70Z"/>`).join('')}</g>`:'')
   +(S.spots||S.giraffe?`<g clip-path="url(#${id})" fill="${S.giraffe?'#a8642a':'#3a2a1a'}">${(S.giraffe?[[110,84],[140,80],[170,82],[200,88],[126,104],[160,106],[192,106]]:[[90,116],[110,108],[130,120],[150,110],[170,122],[190,112],[210,124],[120,136],[160,138],[196,136]]).map(([x,y])=>S.giraffe?`<rect x="${x-9}" y="${y-7}" width="18" height="14" rx="4"/>`:`<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`:'')
   +(S.panda?`<path d="M180 96 Q210 100 226 130 Q210 150 190 140Z" fill="#222"/>`+'':'');
  if(S.ele){head=`<ellipse cx="236" cy="${S.baby?110:104}" rx="36" ry="34" fill="${col}"/><path d="M258 114 Q284 140 270 196 Q262 200 258 194 Q268 150 244 128Z" fill="${col}"/><path d="M224 82 Q170 70 180 130 Q196 150 226 128Z" fill="${shade(col,-.12)}"/>${S.baby?'':`<path d="M256 128 Q276 140 290 132" stroke="#fffaf0" stroke-width="7" fill="none" stroke-linecap="round"/>`}`;A={top:[236,70],mouth:[[248,130],[262,130]],eye:[248,98]}}
  else if(S.giraffe){head=`<path d="M200 90 L240 14 L258 22 L224 100Z" fill="${col}"/>${[[230,40],[238,60],[222,74]].map(([x,y])=>`<rect x="${x-6}" y="${y-5}" width="12" height="10" rx="3" fill="#a8642a"/>`).join('')}<ellipse cx="258" cy="14" rx="22" ry="12" fill="${col}"/><path d="M246 2 l-2 -12 M256 2 l2 -12" stroke="#a8642a" stroke-width="4" stroke-linecap="round"/><circle cx="244" cy="-10" r="3.5" fill="#a8642a"/><circle cx="258" cy="-10" r="3.5" fill="#a8642a"/>`;A={top:[256,0],mouth:[[268,20],[278,18]],eye:[262,10]}}
  else if(S.hippo){head=`<path d="M220 108 Q270 100 296 124 Q300 156 268 160 Q232 160 220 140Z" fill="${col}"/><circle cx="236" cy="104" r="9" fill="${col}"/><circle cx="252" cy="102" r="9" fill="${col}"/><ellipse cx="282" cy="126" rx="4" ry="3" fill="${dd}"/>`;A={top:[244,94],mouth:[[244,148],[292,146]],eye:[244,110]}}
  else if(S.wolf){const fg=S.fangs?`<path d="M272 131 l3 9 l3 -9Z M286 129 l3 8 l3 -8Z" fill="#fff"/>`:`<path d="M276 131 l2 5 l2 -5Z" fill="#fff"/>`;
   head=`<path d="M212 142 l-10 12 l16 -5 l-4 13 l14 -10 l2 10 l8 -14Z" fill="${col}"/><path d="M222 98 L224 58 L246 90Z M242 92 L258 54 L264 98Z" fill="${col}"/><path d="M227 92 L228 70 L240 90Z M248 92 L257 66 L260 94Z" fill="${S.glow?'#7a3a8a':'#c88a8a'}" opacity=".7"/><path d="M206 120 Q212 92 240 90 Q262 92 270 108 L300 117 Q308 123 301 130 L268 138 Q240 148 216 140Z" fill="${col}"/><path d="M268 134 Q284 136 300 128" stroke="${dd}" stroke-width="2.5" fill="none" stroke-linecap="round"/>${fg}<ellipse cx="301" cy="121" rx="5.5" ry="4.5" fill="#15151c"/><path d="M244 102 Q254 96 264 104" stroke="${dd}" stroke-width="4" fill="none" stroke-linecap="round"/>`+(S.glow?`<circle cx="254" cy="110" r="12" fill="#8af0ff" opacity=".35"/>`:'');
   A={top:[244,90],mouth:[[268,133],[298,128]],eye:[254,110]}}
  else{const hc=S.slim?'M218 118 Q244 98 272 112 Q284 124 270 134 Q244 140 222 132Z':'M216 116 Q246 92 278 110 Q290 126 274 140 Q246 148 220 136Z';
   head=(S.mane?`<circle cx="244" cy="118" r="40" fill="#a8642a"/>`:'')+`<path d="${hc}" fill="${col}"/><circle cx="232" cy="102" r="9" fill="${col}"/><circle cx="256" cy="100" r="9" fill="${col}"/>`+(S.panda?`<circle cx="232" cy="102" r="9" fill="#222"/><circle cx="256" cy="100" r="9" fill="#222"/><ellipse cx="254" cy="118" rx="8" ry="6" fill="#222"/>`:'')+(S.horn?`<path d="M268 116 L290 84 L282 120Z" fill="#efe4c8"/>`:'')+(S.antler?`<path d="M234 96 Q226 60 206 50 M230 76 L214 70 M252 94 Q262 58 284 50 M258 74 L274 66" stroke="#8a6a3a" stroke-width="5" fill="none" stroke-linecap="round"/>`:'')+(S.zebra?`<path d="M216 116 Q210 90 230 92" stroke="#222" stroke-width="8" fill="none"/>`:'')+`<ellipse cx="276" cy="124" rx="5" ry="4" fill="${dd}"/>`+(S.cheetah||S.slim?`<path d="M256 120 Q258 132 270 136" stroke="#2a1a10" stroke-width="2.5" fill="none"/>`:'');
   if(S.glow)head+=`<circle cx="258" cy="116" r="11" fill="#b8ff6a" opacity=".4"/>`;
   A={top:[246,96],mouth:[[256,136],[274,134]],eye:[258,116]}}
  Object.assign(A,{back:[[100,98],[130,94],[160,94],[190,96]],feet:S.giraffe?[110,126,196,212]:[96,118,200,220],belly:S.giraffe?'M100 108 Q160 130 216 108 Q200 124 160 126 Q110 126 100 108Z':'M80 150 Q150 172 220 150 Q200 164 150 166 Q100 166 80 150Z'});
  tex=[];
 } else if(k==='snake'){
  const W=S.huge?36:26,C=S.hood;
  body='M0 0Z';
  const path=C?'M30 190 Q90 210 150 196 Q200 184 186 160 Q170 136 196 110 Q214 86 210 60':'M10 180 Q50 140 92 178 Q134 214 176 172 Q206 142 236 132';
  back=`<path d="${path}" stroke="${dk}" stroke-width="${W+4}" fill="none" stroke-linecap="round"/><path d="${path}" stroke="${col}" stroke-width="${W}" fill="none" stroke-linecap="round"/><path d="${path}" stroke="${lt}" stroke-width="${W*.35}" fill="none" stroke-linecap="round" transform="translate(0 ${W*.28})" opacity=".55"/><path d="${path}" stroke="${dd}" stroke-width="${W*.55}" fill="none" stroke-dasharray="${S.spots?'6 16':S.rattle?'10 10':'4 22'}" opacity="${S.huge||S.spots||S.rattle?.55:.3}"/>`+(S.rattle?`<g fill="#e8d4a0" stroke="#a8885a" stroke-width="1.5">${[0,1,2].map(i=>`<ellipse cx="${6-i*7}" cy="${184+i*3}" rx="6" ry="8"/>`).join('')}</g>`:'')+(S.collar?`<path d="M222 128 q8 -8 16 4" stroke="#ffe14a" stroke-width="7" fill="none"/>`:'');
  front=C?`<ellipse cx="210" cy="74" rx="28" ry="40" fill="${col}"/><ellipse cx="210" cy="76" rx="18" ry="30" fill="${lt}" opacity=".6"/><path d="M200 70 q10 -10 20 0 q-10 10 -20 0" fill="${dd}" opacity=".5"/>`:'';
  const hx=C?212:250,hy=C?46:126;
  head=`<ellipse cx="${hx}" cy="${hy}" rx="${S.huge?28:22}" ry="${S.huge?18:14}" fill="${col}"/><path d="M${hx+18} ${hy+4} l14 0 l6 -5 M${hx+32} ${hy+4} l6 5" stroke="#e0405a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  A={top:[hx,hy-14],mouth:[[hx+6,hy+7],[hx+20,hy+6]],back:C?[[160,196],[120,200],[80,200]]:[[60,160],[100,184],[150,190]],feet:[],eye:[hx+8,hy-4],belly:'M0 0Z'};
  tex=[];
 } else if(k==='croc'){
  body='M40 150 Q60 120 140 118 Q210 118 232 134 Q234 156 200 164 Q120 170 60 166 Q40 162 40 150Z';
  back=`<path d="M46 146 Q10 146 -14 160 Q16 166 50 162Z" fill="${dk}"/>${[0,1,2,3,4].map(i=>`<path d="M${36-i*10} ${148+i*2} l4 -8 l4 8Z" fill="${dd}"/>`).join('')}`+leg(84,156,16,dk)+leg(186,154,16,dk);
  front=leg(104,156,16,col)+leg(206,154,16,col)+`<g fill="${dd}" opacity=".6">${[70,90,110,130,150,170,190].map(x=>`<path d="M${x-5} 122 l5 -8 l5 8Z"/>`).join('')}</g>`;
  const sn=S.thin?'M222 134 L304 138 Q310 142 304 146 L222 152Z':S.round?'M222 128 Q300 126 300 142 Q300 156 222 156Z':S.wide?'M220 124 Q296 124 302 140 Q300 158 220 160Z':'M222 128 L300 134 Q306 142 298 150 L222 156Z';
  head=`<path d="${sn}" fill="${col}"/><path d="M226 144 L${S.thin?302:296} 143" stroke="${dd}" stroke-width="2.5"/><g fill="#fff">${[236,248,260,272,284].map(x=>`<path d="M${x} 143 l2 5 l2 -5Z"/>`).join('')}</g><circle cx="228" cy="124" r="9" fill="${col}"/>`+(S.thin?`<circle cx="304" cy="140" r="7" fill="${col}"/>`:'');
  A={top:[228,114],mouth:[[230,144],[292,143]],back:[[80,120],[110,118],[140,118],[170,118],[200,122]],feet:[84,104,186,206],eye:[229,122],belly:'M60 160 Q140 172 220 158 Q200 166 140 168 Q80 168 60 160Z'};
  tex=[[90,140],[120,136],[150,136],[180,140]];
 } else if(k==='lizard'){
  body=S.thorns?'M80 150 Q90 110 150 108 Q210 110 220 150 Q200 170 150 170 Q100 170 80 150Z':'M60 150 Q80 120 150 118 Q210 120 226 140 Q220 162 160 164 Q100 166 60 150Z';
  back=(S.cham?`<path d="M64 146 Q20 150 18 176 Q20 196 40 194 Q56 190 50 176 Q44 168 36 174" stroke="${col}" stroke-width="12" fill="none" stroke-linecap="round"/>`:`<path d="M66 144 Q20 150 -10 180 Q30 172 70 160Z" fill="${dk}"/>`)+leg(96,158,22,dk)+leg(194,156,22,dk);
  front=leg(116,158,22,col)+leg(212,156,22,col)+(S.thorns?`<g fill="${shade(col,-.2)}">${[[100,118],[124,110],[150,106],[176,110],[200,118],[110,140],[140,134],[170,134],[196,140]].map(([x,y])=>`<path d="M${x-6} ${y+4} L${x} ${y-12} L${x+6} ${y+4}Z"/>`).join('')}</g>`:'')+(S.sail?`<path d="M96 124 Q100 30 150 20 Q200 30 204 124Z" fill="#d8784a" stroke="${dd}" stroke-width="3"/>${[110,126,142,158,174,190].map(x=>`<path d="M${x} 122 L${x+(x-150)*.2} ${40+Math.abs(x-150)*.9}" stroke="${dd}" stroke-width="3"/>`).join('')}`:'')+(S.frill?`<path d="M214 100 Q196 130 214 168 Q236 180 248 160 Q262 130 250 100 Q234 86 214 100Z" fill="#e8784a"/><path d="M224 104 L232 164 M214 120 L242 150 M216 150 L246 116" stroke="#c0503a" stroke-width="3"/>`:'');
  head=S.cham?`<path d="M216 128 Q226 96 254 92 Q280 96 282 124 Q270 146 240 146Z" fill="${col}"/><path d="M226 106 Q240 80 262 82 Q250 92 248 104Z" fill="${shade(col,-.15)}"/><circle cx="256" cy="114" r="12" fill="${lt}"/>`:`<path d="M218 128 Q250 116 288 128 Q296 138 286 146 Q250 152 220 150Z" fill="${col}"/><path d="M286 138 l12 0 l5 -4 M298 138 l5 4" stroke="#e0405a" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  A={top:[250,118],mouth:[[250,144],[286,142]],back:[[100,122],[130,118],[160,118],[190,122]],feet:[96,116,194,212],eye:S.cham?[258,114]:[262,130],belly:'M80 158 Q150 172 216 156 Q200 164 150 166 Q100 166 80 158Z'};
  tex=[[110,138],[140,134],[170,134],[196,138]];
 } else if(k==='angler'){
  body='M70 130 Q70 78 150 74 Q222 76 238 122 Q238 162 150 170 Q80 168 70 130Z';
  back=`<path d="M76 128 L30 96 Q42 128 30 160Z" fill="${dk}"/><path d="M110 168 L96 196 L130 172Z" fill="${dk}"/>`;
  front=`<path d="M190 128 L248 98 Q260 128 250 160Z" fill="#1a0f1a"/><g fill="#fff">${[[206,122],[218,114],[230,108],[242,104],[210,138],[224,146],[238,152]].map(([x,y],i)=>`<path d="M${x-3} ${y} l3 ${i<4?10:-10} l3 ${i<4?-10:10}Z"/>`).join('')}</g><path d="M150 76 Q180 10 236 30" stroke="${dk}" stroke-width="4" fill="none"/><circle cx="240" cy="36" r="22" fill="#ffe97a" opacity=".3"/><circle cx="240" cy="36" r="10" fill="#fff6a0"/><path d="M130 150 l12 18 l8 -18" fill="${dk}"/>`;
  head='';A={top:[160,74],mouth:[[200,130],[248,130]],back:[[110,82],[140,76],[170,76]],feet:[],eye:[196,100],belly:'M90 150 Q150 172 220 150 Q200 166 150 170 Q100 168 90 150Z'};
  tex=[[110,110],[140,104],[170,108],[120,134]];
 } else if(k==='whale'){
  if(S.blue){body='M24 122 Q60 96 150 92 Q250 92 296 116 Q270 140 150 146 Q60 146 24 122Z';
   back=`<path d="M30 120 L0 96 Q14 118 4 124 Q14 130 0 150 L30 126Z" fill="${dk}"/>`;front=`<path d="M200 132 L178 168 L222 138Z" fill="${dk}"/><path d="M70 100 l10 -10 l6 10Z" fill="${dk}"/><g stroke="${lt}" stroke-width="2" opacity=".6">${[0,1,2,3].map(i=>`<path d="M200 ${132+i*3} L290 ${121+i*2}"/>`).join('')}</g>`;head=`<path d="M246 124 L294 118" stroke="${dd}" stroke-width="2.5"/>`;
   A={top:[250,96],mouth:[[246,124],[294,118]],back:[[90,96],[130,93],[170,92],[210,94]],feet:[],eye:[244,112],belly:'M40 126 Q150 150 286 120 Q270 140 150 146 Q60 146 40 126Z'}}
  else{body='M20 124 Q40 92 120 86 L262 80 Q298 82 298 118 Q298 160 250 166 Q140 170 60 152 Q28 142 20 124Z';
   back=`<path d="M26 122 L-4 96 Q10 118 0 126 Q10 134 -4 156 L26 128Z" fill="${dk}"/>`;front=`<path d="M190 150 L172 184 L214 156Z" fill="${dk}"/><g stroke="${dd}" stroke-width="2.5" opacity=".4" fill="none">${[80,100,120].map(x=>`<path d="M${x} 96 q6 -6 12 0"/>`).join('')}</g><path d="M200 158 L286 150 Q284 162 250 166 Q220 168 200 158Z" fill="${shade(col,.25)}"/>`;head=`<path d="M206 156 L282 148" stroke="${dd}" stroke-width="2.5"/>`;
   A={top:[250,80],mouth:[[206,156],[282,148]],back:[[80,90],[110,87],[140,85],[170,84]],feet:[],eye:[232,136],belly:'M50 146 Q150 172 280 150 Q260 164 200 166 Q120 168 50 146Z'}}
  tex=[];
 } else if(k==='gulper'){
  body='M40 150 Q60 130 120 132 Q160 134 196 120 Q214 112 222 120 Q214 140 170 152 Q110 166 60 160Z';
  back=`<path d="M44 152 Q10 160 -10 176 Q20 178 50 160" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="-12" cy="178" r="5" fill="#ff7aa0"/>`;
  front=`<path d="M204 112 Q250 60 296 84 Q290 130 240 140 Q218 136 204 124Z" fill="${shade(col,.15)}"/><path d="M212 116 Q250 86 290 90" stroke="${dd}" stroke-width="3" fill="none"/><path d="M212 124 Q250 128 286 102" stroke="${dd}" stroke-width="3" fill="none"/>`;
  head='';A={top:[210,104],mouth:[[214,118],[286,96]],back:[[100,134],[140,134],[180,126]],feet:[],eye:[214,110],belly:'M60 158 Q120 164 170 150 Z'};
  tex=[];
 } else if(k==='dumbo'){
  body='M100 120 Q100 50 160 48 Q220 50 220 120 Q220 150 160 152 Q100 150 100 120Z';
  back=`<path d="M108 82 Q70 60 66 90 Q74 108 106 100Z" fill="${dk}"/><path d="M212 82 Q250 60 254 90 Q246 108 214 100Z" fill="${dk}"/>`;
  front=`<path d="M100 140 Q90 184 116 196 Q126 172 130 150 Q140 190 160 196 Q178 190 186 150 Q194 172 204 196 Q230 184 220 140Z" fill="${shade(col,-.08)}"/><g fill="${shade(col,.3)}">${[[124,100],[196,100],[160,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`;
  head=`<circle cx="138" cy="108" r="6.5" fill="#fff"/><circle cx="139" cy="108" r="3.8" fill="#2a1a10"/>`;A={top:[160,48],mouth:[[150,132],[170,132]],back:[[130,58],[160,50],[190,58]],feet:[],eye:[182,108],belly:'M110 134 Q160 156 210 134 Q200 150 160 152 Q120 150 110 134Z'};
  tex=[];
 } else if(k==='isopod'){
  body='M56 160 Q64 88 160 84 Q246 88 256 160Z';
  back=[70,92,114,136,158,180,202,224].map(x=>`<path d="M${x} 160 l-6 30" stroke="${dk}" stroke-width="5" stroke-linecap="round"/>`).join('')+`<path d="M60 150 L30 150 L40 164Z" fill="${dk}"/>`;
  front=`<g stroke="${dk}" stroke-width="3" fill="none" opacity=".7">${[90,116,142,168,194,220].map(x=>`<path d="M${x} ${x<160?96:94} Q${x+6} 128 ${x} 160"/>`).join('')}</g>`+[80,102,124,146,168,190,212,234].map(x=>`<path d="M${x} 160 l6 30" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`).join('')+`<path d="M246 130 Q280 100 300 110 M248 138 Q284 130 300 140" stroke="${dk}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="240" cy="130" rx="12" ry="9" fill="#2a2a3a"/>`;
  head='';A={top:[200,90],mouth:[[244,150],[254,150]],back:[[100,94],[130,88],[160,86],[190,88],[220,96]],feet:[],eye:[240,128],belly:'M64 156 Q160 168 250 156Z'};
  tex=[[110,120],[150,112],[190,118]];
 } else if(k==='tripod'){
  body='M70 100 Q120 82 220 90 Q252 96 262 104 Q242 116 200 118 Q120 122 70 100Z';
  back=`<path d="M74 100 Q50 150 40 204" stroke="${dk}" stroke-width="3" fill="none"/><path d="M150 116 Q140 160 128 204 M190 116 Q200 160 214 204" stroke="${dk}" stroke-width="3" fill="none"/>`;
  front=`<path d="M120 88 L130 70 L170 70 L180 88Z" fill="${dk}" opacity=".7"/><path d="M200 112 L186 130 L216 116Z" fill="${dk}"/><path d="M222 92 Q240 70 262 60 M226 94 Q250 80 274 76" stroke="${dk}" stroke-width="2" fill="none"/>`;
  head=`<path d="M244 108 L262 104" stroke="${dd}" stroke-width="2"/>`;A={top:[230,90],mouth:[[244,108],[262,104]],back:[[110,90],[140,86],[180,86]],feet:[],eye:[240,98],belly:'M90 108 Q160 124 240 110 Q220 118 160 120 Q110 120 90 108Z'};
  tex=[];
 } else if(k==='eelshark'){
  body='M20 130 Q80 108 160 116 Q230 122 284 110 Q296 120 284 132 Q230 142 160 138 Q80 134 20 142Z';
  back=`<path d="M24 134 L0 150 L26 146Z" fill="${dk}"/><path d="M60 128 L70 146 L84 130Z" fill="${dk}"/>`;
  front=`<g fill="none" stroke="${dd}" stroke-width="3">${[226,234,242,250,258].map(x=>`<path d="M${x} 116 q-5 4 0 8 q5 4 0 8 q-5 4 0 8"/>`).join('')}</g><path d="M200 136 L186 154 L214 138Z" fill="${dk}"/>`;
  head=`<path d="M270 126 L292 120" stroke="${dd}" stroke-width="2.5"/><g fill="#fff">${[274,280,286].map(x=>`<path d="M${x} 124 l2 5 l2 -5Z"/>`).join('')}</g>`;A={top:[264,110],mouth:[[270,126],[292,120]],back:[[100,114],[140,114],[180,118],[220,120]],feet:[],eye:[274,116],belly:'M40 138 Q160 144 280 130 Q230 140 160 138 Q80 136 40 138Z'};
  tex=[];
 } else if(k==='vamp'){
  body='M110 110 Q110 50 160 46 Q210 50 210 110 Q210 130 160 132 Q110 130 110 110Z';
  back=`<path d="M116 70 Q80 56 80 84 Q92 96 114 90Z" fill="${dk}"/><path d="M204 70 Q240 56 240 84 Q228 96 206 90Z" fill="${dk}"/>`;
  front=`<path d="M100 116 Q70 180 90 198 L120 176 L140 200 L160 178 L180 200 L200 176 L230 198 Q250 180 220 116Z" fill="${shade(col,-.2)}"/><g fill="#efe4c8">${[106,132,160,188,214].map((x,i)=>`<path d="M${x} ${150+i%2*14} l4 -10 l4 10Z"/>`).join('')}</g><circle cx="138" cy="96" r="6.5" fill="#fff"/><circle cx="139.2" cy="96" r="3.8" fill="#2a1a10"/>`;
  head='';A={top:[160,46],mouth:[[150,126],[170,126]],back:[[130,56],[160,48],[190,56]],feet:[],eye:[182,96],belly:'M118 118 Q160 136 202 118Z'};
  tex=[];
 } else if(k==='barrel'){
  body='M80 140 Q100 108 170 108 Q220 110 236 132 Q220 156 170 158 Q100 158 80 140Z';
  back=`<path d="M84 140 L50 118 L60 140 L50 162Z" fill="${dk}"/><path d="M130 110 L140 90 L160 108Z" fill="${dk}"/>`;
  front=`<path d="M170 112 Q176 60 214 58 Q250 62 250 104 Q248 128 228 130 Q196 130 176 124Z" fill="#c8f0ff" opacity=".45" stroke="#e8fbff" stroke-width="2"/><g fill="#7af06a"><ellipse cx="206" cy="90" rx="8" ry="13"/><ellipse cx="222" cy="92" rx="7" ry="12"/></g><path d="M196 152 L182 172 L210 156Z" fill="${dk}"/>`;
  head=`<path d="M232 136 L244 134" stroke="${dd}" stroke-width="2"/>`;A={top:[212,58],mouth:[[232,136],[244,134]],back:[[110,112],[140,108]],feet:[],eye:[214,140],belly:'M96 146 Q170 164 230 140 Q220 156 170 158 Q110 158 96 146Z'};
  tex=[];
 } else if(k==='blob'){
  body='M80 150 Q70 80 160 76 Q250 80 240 150 Q230 190 160 190 Q90 190 80 150Z';
  back=`<path d="M84 160 L50 150 L60 178Z" fill="${dk}"/>`;
  front=`<path d="M150 120 Q160 112 174 120 Q186 150 162 160 Q140 152 150 120Z" fill="${shade(col,-.08)}"/><path d="M136 172 Q162 160 188 172" stroke="${dd}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="196" cy="110" r="6.5" fill="#fff"/><circle cx="196" cy="111" r="3.5" fill="#2a1a10"/>`;
  head='';A={top:[160,76],mouth:[[140,172],[186,172]],back:[[110,86],[140,78],[180,78],[210,86]],feet:[],eye:[126,110],belly:'M90 166 Q160 196 232 166 Q220 190 160 190 Q100 190 90 166Z'};
  tex=[[110,110],[200,140],[120,150]];
 } else if(k==='anky'){
  body='M40 150 Q50 100 120 92 Q190 88 226 118 Q240 140 228 160 Q180 172 130 172 Q70 172 40 150Z';
  const cy=x=>94+Math.pow((x-128)/86,2)*36,cone=(x,y,h,c)=>`<path d="M${x-8} ${y+6} Q${x} ${y-h} ${x+8} ${y+6}Z" fill="${c}"/>`;
  const club=S.club==='big'?`<ellipse cx="16" cy="146" rx="20" ry="15" fill="${dk}"/><ellipse cx="12" cy="142" rx="10" ry="7" fill="${shade(col,.2)}"/>`:S.club==='mid'?`<ellipse cx="18" cy="146" rx="14" ry="11" fill="${dk}"/><ellipse cx="15" cy="143" rx="7" ry="5" fill="${shade(col,.2)}"/>`:`<path d="M22 140 L6 146 L22 152Z" fill="${dk}"/>`;
  back=`<path d="M48 134 Q32 136 18 140 Q16 150 22 152 Q34 152 50 156Z" fill="url(#g${id})"/>${[30,40].map(x=>cone(x,140,8,BONE)).join('')}${club}`+leg(80,150,26,dk)+leg(186,150,26,dk);
  front=leg(104,150,28,col)+leg(210,150,28,col)
   +[0,1].map(r=>[...Array(r?8:9)].map((_,i)=>{const x=58+i*20+r*10,y=cy(x)+6+r*20;return cone(x,y,r?8:13,r?shade(col,.18):shade(col,.3))}).join('')).join('')
   +[60,84,108,132,156,180,204].map(x=>`<path d="M${x-7} 158 L${x} ${S.shoulder&&x>170?182:172} L${x+7} 158Z" fill="${BONE}"/>`).join('')
   +(S.shoulder?`<path d="M200 120 L236 96 L214 132Z M206 134 L244 124 L214 144Z" fill="${BONE}" stroke="${shade(BONE,-.25)}" stroke-width="1.5"/>`:'');
  head=`<path d="M214 120 Q240 106 268 116 Q286 126 280 146 Q258 156 232 152 Q214 142 214 120Z" fill="${col}"/><path d="M276 126 Q292 132 286 146 Q280 146 272 146Z" fill="${BEAK}"/><path d="M244 148 L280 144" stroke="${dd}" stroke-width="2"/>`
   +(S.hhorn?`<path d="M224 116 L210 100 L234 112Z M228 150 L212 162 L236 148Z" fill="${BONE}"/>`:'')+(S.lids?`<path d="M244 118 L252 106 L258 120Z" fill="${BONE}"/>`:'')+`<g fill="${shade(col,.25)}">${[[234,124],[262,120],[236,140]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.2"/>`).join('')}</g>`;
  A={top:[244,112],mouth:[[248,148],[280,144]],back:[[64,112],[90,100],[116,94],[142,94],[168,98],[194,106]],feet:[80,104,186,210],eye:[252,128],arm:[206,140],belly:'M60 158 Q140 180 222 158 Q196 172 130 172 Q80 172 60 158Z'};
  tex=[[90,130],[120,124],[150,124],[180,130],[110,146],[150,146],[190,146]];
 } else if(k==='hadro'){
  body='M76 122 Q92 84 150 82 Q200 82 222 108 Q230 132 212 152 Q170 168 122 162 Q82 154 76 122Z';
  const thigh=(dx,c)=>`<path d="M${104+dx} 116 Q${136+dx} 96 ${166+dx} 126 Q${170+dx} 158 ${150+dx} 168 L${146+dx} 198 L${124+dx} 198 L${130+dx} 166 Q${102+dx} 150 ${104+dx} 116Z" fill="${c}"/><path d="M${120+dx} 205 q6 -10 11 0 q6 -10 11 0 q6 -10 11 0Z" fill="${BONE}"/>`;
  back=`<path d="M84 108 Q40 100 0 112 Q2 120 8 122 Q50 126 90 142Z" fill="url(#g${id})"/>`+thigh(22,dk)+`<path d="M206 140 L210 198 L222 198 L218 140Z" fill="${dk}"/>`;
  front=thigh(0,col)+`<path d="M196 140 L198 198 L212 198 L210 140Z" fill="${col}"/><path d="M193 205 q5 -9 10 0 q5 -9 10 0Z" fill="${BONE}"/>`+(S.thumb?`<path d="M210 150 L224 140 L214 158Z" fill="${BONE}"/>`:'');
  head=`<path d="M204 110 Q214 80 234 64 L252 76 Q232 94 224 124Z" fill="${col}"/><path d="M230 60 Q250 46 272 56 L294 70 Q300 80 290 84 L262 84 Q240 82 230 70Z" fill="${col}"/><path d="M276 66 Q302 66 302 76 Q298 86 280 84Z" fill="#d8b878"/><circle cx="292" cy="70" r="2" fill="${dd}"/><path d="M262 82 L294 80" stroke="${dd}" stroke-width="2"/>`
   +(S.crest==='tube'?`<path d="M246 54 Q222 30 184 22 Q178 28 184 34 Q218 42 236 64Z" fill="${shade(col,-.18)}"/><path d="M240 54 Q218 36 188 28" stroke="${lt}" stroke-width="3" fill="none" opacity=".5"/>`:S.crest==='helmet'?`<path d="M234 58 Q232 24 258 22 Q276 28 268 58Z" fill="${shade(col,-.18)}"/><path d="M244 54 Q244 32 258 30" stroke="${lt}" stroke-width="3" fill="none" opacity=".5"/>`:'');
  A={top:[254,46],mouth:[[262,82],[294,80]],back:[[104,96],[130,86],[156,82],[182,86],[204,96]],feet:[132,154,204],eye:[256,64],arm:[200,124],belly:'M98 144 Q150 170 212 146 Q196 162 150 164 Q114 160 98 144Z'};
  tex=[[110,104],[140,96],[170,96],[196,106],[130,124],[160,122],[190,124]];
 } else {
  body='M70 146 Q76 100 140 92 Q196 80 226 104 Q238 130 224 160 Q180 174 130 172 Q84 170 70 146Z';
  back=`<path d="M76 136 Q36 140 4 168 Q14 172 24 166 Q50 156 80 156Z" fill="url(#g${id})"/>`+leg(96,148,26,dk)+leg(198,128,26,dk);
  front=leg(120,148,28,col)+leg(218,128,28,col);
  head=`<path d="M200 106 Q216 52 234 18 Q238 8 250 10 L262 20 Q246 56 230 122Z" fill="${col}"/><path d="M204 100 Q220 56 238 22" stroke="${lt}" stroke-width="5" fill="none" opacity=".5"/><path d="M236 16 Q244 0 262 2 Q284 4 292 16 Q290 28 272 30 Q250 32 242 24Z" fill="${col}"/><ellipse cx="254" cy="2" rx="10" ry="7" fill="${dk}"/><path d="M262 26 L290 22" stroke="${dd}" stroke-width="2"/>`;
  if(S.neck==='level'){head=`<path d="M200 112 Q240 84 274 72 L282 86 Q248 98 224 130Z" fill="${col}"/><ellipse cx="286" cy="76" rx="15" ry="9" fill="${col}"/><path d="M288 82 L299 80" stroke="${dd}" stroke-width="2"/>`;back=`<path d="M76 136 Q30 150 0 178 Q2 182 6 180 Q40 162 80 156Z" fill="url(#g${id})"/>`+leg(96,148,26,dk)+leg(198,146,26,dk);front=leg(120,148,28,col)+leg(218,146,28,col)}
  if(S.neck==='short'){head=`<path d="M200 110 Q222 78 238 60 L252 68 Q236 92 222 126Z" fill="${col}"/><ellipse cx="252" cy="60" rx="15" ry="10" fill="${col}"/><path d="M254 66 L266 64" stroke="${dd}" stroke-width="2"/>`;front=leg(120,148,28,col)+`<path d="M214 122 q16 10 14 26" stroke="${col}" stroke-width="10" fill="none" stroke-linecap="round"/>`;back=`<path d="M76 136 Q36 140 4 168 Q14 172 24 166 Q50 156 80 156Z" fill="url(#g${id})"/>`+leg(96,148,26,dk)+leg(198,150,24,dk)}
  if(S.neck==='mid'){head=`<path d="M200 106 Q224 62 246 38 L262 46 Q244 76 226 126Z" fill="${col}"/><ellipse cx="262" cy="38" rx="17" ry="11" fill="${col}"/><path d="M266 44 L280 42" stroke="${dd}" stroke-width="2"/>`;back=`<path d="M76 136 Q36 140 4 168 Q14 172 24 166 Q50 156 80 156Z" fill="url(#g${id})"/>`+leg(96,144,30,dk)+leg(198,138,30,dk);front=leg(120,144,32,col)+leg(218,138,32,col)}
  A={top:[256,-2],mouth:[[264,26],[288,22]],back:[[96,104],[124,94],[154,88],[184,86],[210,94]],feet:[96,120,198,218],eye:[268,14],arm:[210,120],belly:'M86 152 Q146 180 216 152 Q200 170 136 172 Q96 170 86 152Z'};
  if(S.neck==='level'){A.top=[286,66];A.eye=[288,74];A.mouth=[[288,82],[299,80]]}
  if(S.neck==='short'){A.top=[252,50];A.eye=[254,58];A.mouth=[[254,66],[266,64]]}
  if(S.neck==='mid'){A.top=[262,26];A.eye=[266,34];A.mouth=[[266,44],[280,42]]}
  tex=[[110,110],[140,104],[170,100],[196,104],[130,130],[166,128],[200,124]];
 }
 const sp1=cu.spikes&&cu.spikes!=='none'?A.back.map(([x,y])=>{const h=cu.spikes==='big'?26:14;return `<path d="M${x-9} ${y+8} L${x} ${y-h} L${x+9} ${y+8}Z" fill="${cu.spikeCol||BONE}"/>`}).join(''):'';
 const texture=NAT?`<defs>${k==='quad'?`<pattern id="p${id}" width="8" height="7" patternUnits="userSpaceOnUse"><path d="M1 6 q1.5 -4 3 -5 M5 7 q1.5 -4 2.5 -5" fill="none" stroke="${dd}" stroke-width=".8" opacity=".4" stroke-linecap="round"/><path d="M3 4 q1 -3 2 -3.5" fill="none" stroke="${lt}" stroke-width=".7" opacity=".5" stroke-linecap="round"/></pattern>`:S.sea?`<pattern id="p${id}" width="9" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="${dd}" opacity=".35"/><circle cx="6.5" cy="5" r=".6" fill="${lt}" opacity=".5"/></pattern>`:`<pattern id="p${id}" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 Q3.5 1 7 5" fill="none" stroke="${dd}" stroke-width=".7" opacity=".45"/><path d="M-3.5 2.5 Q0 -1.5 3.5 2.5 M3.5 2.5 Q7 -1.5 10.5 2.5" fill="none" stroke="${dd}" stroke-width=".7" opacity=".45"/></pattern>`}</defs><g clip-path="url(#${id})"><rect x="-20" y="-60" width="360" height="300" fill="url(#p${id})"/></g>`:`<g clip-path="url(#${id})" fill="${dd}" opacity=".18">${tex.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4"/><circle cx="${x+9}" cy="${y+5}" r="2.6"/>`).join('')}</g>`;
 const pat=cu.pattern==='stripes'?`<g clip-path="url(#${id})" fill="${dd}" opacity=".45">${[50,78,106,134,162,190,218].map(x=>`<path d="M${x} 60 l12 0 l-8 120 l-12 0Z"/>`).join('')}</g>`:cu.pattern==='spots'?`<g clip-path="url(#${id})" fill="${dd}" opacity=".45">${[[80,100,9],[110,130,7],[140,95,10],[170,128,8],[195,104,7],[100,84,5],[150,150,6]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`:'';
 const [tx,ty]=A.top,hn=cu.horns==='one'?`<path d="M${tx-7} ${ty+6} L${tx+4} ${ty-34} L${tx+9} ${ty+6}Z" fill="${BONE}"/>`:cu.horns==='three'?[-16,0,16].map((d,i)=>`<path d="M${tx+d-6} ${ty+6} L${tx+d} ${ty-(i===1?30:20)} L${tx+d+6} ${ty+6}Z" fill="${BONE}"/>`).join(''):cu.horns==='lots'?[-22,-11,0,11,22].map(d=>`<path d="M${tx+d-5} ${ty+6} L${tx+d} ${ty-14} L${tx+d+5} ${ty+6}Z" fill="${BONE}"/>`).join(''):'';
 const [ex,ey]=A.eye,brow=A.brow?`<path d="M${ex-9} ${ey-9} Q${ex} ${ey-13} ${ex+9} ${ey-8}" stroke="${dd}" stroke-width="3" fill="none" stroke-linecap="round"/>`:'';
 const OL=shade(col,-.5),iris=S.sea?'#2a8ac8':S.robo?'#3ad0ff':'#c07a1a';
 const eye=NAT&&cu.eyes!=='scary'?`<path d="M${ex-8} ${ey-6} Q${ex} ${ey-12} ${ex+9} ${ey-6}" stroke="${dd}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/><ellipse cx="${ex}" cy="${ey}" rx="5.2" ry="4.6" fill="#20140a"/><ellipse cx="${ex}" cy="${ey}" rx="4.3" ry="3.8" fill="${S.sea?'#6ab0d8':'#d8a020'}"/><ellipse cx="${ex+.4}" cy="${ey}" rx="${k==='quad'?2.2:1.3}" ry="${k==='quad'?2.2:3.4}" fill="#120a04"/><circle cx="${ex+1.8}" cy="${ey-1.5}" r="1.1" fill="#fff"/>`:cu.eyes==='scary'?`<ellipse cx="${ex}" cy="${ey}" rx="8.5" ry="7" fill="#ffd34a" stroke="${OL}" stroke-width="1.6"/><rect x="${ex-1.8}" y="${ey-5.5}" width="3.6" height="11" rx="1.8" fill="#c0392b"/><circle cx="${ex+2.6}" cy="${ey-2.6}" r="1.5" fill="#fff"/><path d="M${ex-12} ${ey-13} L${ex+10} ${ey-5}" stroke="${shade(col,-.6)}" stroke-width="4.5" stroke-linecap="round"/>`:`<circle cx="${ex}" cy="${ey}" r="8.6" fill="#fff" stroke="${OL}" stroke-width="1.6"/><circle cx="${ex+1.6}" cy="${ey+.3}" r="5.4" fill="${iris}"/><circle cx="${ex+1.9}" cy="${ey+.4}" r="3.1" fill="#160c06"/><circle cx="${ex+3.6}" cy="${ey-2.2}" r="1.9" fill="#fff"/><circle cx="${ex-.4}" cy="${ey+2.6}" r=".95" fill="#fff"/><path d="M${ex-10} ${ey-10} Q${ex} ${ey-15} ${ex+10} ${ey-9}" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const big=cu.teeth==='big',[[m0x,m0y],[m1x,m1y]]=A.mouth,th=big?Array.from({length:6},(_,i)=>{const f=(i+.5)/6,x=m0x+(m1x-m0x)*f,y=m0y+(m1y-m0y)*f;return `<path d="M${x-4.5} ${y} L${x} ${y+13} L${x+4.5} ${y}Z" fill="#fff"/>`}).join(''):'';
 const xa=cu.arms==='four'&&A.arm?[0,16].map(d=>{const [ax,ay]=A.arm;return `<path d="M${ax-6} ${ay+d} q22 2 26 18" stroke="${d?dk:col}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M${ax+18} ${ay+d+16} l6 6 M${ax+16} ${ay+d+19} l3 8" stroke="${BONE}" stroke-width="2.5" stroke-linecap="round"/>`}).join(''):'';
 const cl=cu.claws?A.feet.map(x=>`<path d="M${x+8} 196 q12 0 14 9 l-11 -3Z M${x-4} 198 q9 0 11 8 l-9 -2Z" fill="#fff"/>`).join(''):'';
 const sc=(cu.size||1)*(S.size||1);
 const flying=k==='ptero'||S.sea,gsh=flying?'':`<ellipse cx="150" cy="207" rx="${k==='snake'?110:92}" ry="7" fill="#1a1a10" opacity=".14"/>`;
 const sheen=`<g clip-path="url(#${id})"><path d="${body}" fill="none" stroke="${lt}" stroke-width="7" opacity=".55" transform="translate(0 4)"/><path d="${body}" fill="none" stroke="${shade(col,-.35)}" stroke-width="9" opacity=".35" transform="translate(0 -6)"/></g>`;
 const OG=s=>NAT?s:`<g stroke="${OL}" stroke-width="2" stroke-linejoin="round">${s}</g>`;
 return `<g transform="translate(150 205) scale(${sc}) translate(-150 -205)"><defs>${grad}<clipPath id="${id}"><path d="${body}"/></clipPath></defs>${gsh}${OG(back)}${sp1}<path d="${body}" fill="url(#g${id})" ${NAT?'':`stroke="${OL}" stroke-width="2.2" stroke-linejoin="round"`}/><path d="${A.belly}" fill="${lt}" opacity=".55"/>${sheen}${texture}${pat}${OG(front)}${xa}${OG(head)}${hn}${eye}${th}${cl}</g>`;
}
document.querySelector('svg defs').insertAdjacentHTML('beforeend',`<symbol id="archieS" viewBox="0 70 300 140" style="overflow:visible"><image href="mm_bad4e0358a.webp" x="3.0" y="103.8" width="294.0" height="106.2"/></symbol><symbol id="eddieS" viewBox="40 60 260 150" style="overflow:visible"><image href="mm_cf856fb493.webp" x="42.6" y="123.7" width="254.8" height="86.3"/></symbol><symbol id="chunkyS" viewBox="0 60 300 150" style="overflow:visible"><image href="mm_f591665267.webp" x="3.0" y="99.8" width="294.0" height="110.2"/></symbol><symbol id="crunchS" viewBox="20 60 290 150" style="overflow:visible"><image href="mm_dcf7cd3aea.webp" x="22.9" y="78.9" width="284.2" height="131.1"/></symbol><symbol id="glowS" viewBox="40 0 240 200" style="overflow:visible"><image href="mm_a66da390b5.webp" x="42.4" y="26.8" width="235.2" height="146.5"/></symbol><symbol id="zipS" viewBox="0 70 300 120" style="overflow:visible"><image href="mm_1892e72f41.webp" x="3.0" y="93.6" width="294.0" height="72.8"/></symbol><symbol id="cookieS" viewBox="0 50 300 150" style="overflow:visible"><image href="mm_36e8a92575.webp" x="3.0" y="95.6" width="294.0" height="58.8"/></symbol><symbol id="gullyS" viewBox="0 90 320 110" style="overflow:visible"><image href="mm_18bb03ec43.webp" x="3.2" y="119.5" width="313.6" height="80.5"/></symbol><symbol id="pricklesS" viewBox="60 80 260 120" style="overflow:visible"><image href="mm_94fc36e507.webp" x="66.8" y="82.4" width="246.4" height="117.6"/></symbol><symbol id="pebbleS" viewBox="50 40 240 160" style="overflow:visible"><image href="mm_545b9679ab.webp" x="52.4" y="55.1" width="235.2" height="144.9"/></symbol><symbol id="tinyS" viewBox="40 20 280 190" style="overflow:visible"><image href="mm_a20756d757.webp" x="64.9" y="23.8" width="230.1" height="186.2"/></symbol><symbol id="sparkyS" viewBox="0 10 320 200" style="overflow:visible"><image href="mm_f961b62fed.webp" x="3.2" y="39.1" width="313.6" height="141.8"/></symbol><symbol id="skulkS" viewBox="40 20 240 190" style="overflow:visible"><image href="mm_425bc25cb4.webp" x="92.5" y="23.8" width="135.0" height="186.2"/></symbol><symbol id="wiggleS" viewBox="0 40 300 170" style="overflow:visible"><image href="mm_16732374d9.webp" x="3.0" y="60.3" width="294.0" height="149.7"/></symbol><symbol id="pipS" viewBox="10 20 290 180" style="overflow:visible"><image href="mm_2015383972.webp" x="12.9" y="40.2" width="284.2" height="139.5"/></symbol><symbol id="bumpyS" viewBox="0 70 300 140" style="overflow:visible"><image href="mm_7a4552ffe8.webp" x="3.0" y="113.1" width="294.0" height="96.9"/></symbol><symbol id="stretchS" viewBox="20 30 280 180" style="overflow:visible"><image href="mm_78ae48790d.webp" x="22.8" y="112.1" width="274.4" height="97.9"/></symbol>`);

