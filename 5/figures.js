// 과업지시서 두 경로를 설명하는 수업용 개념도. 배치와 축척은 실제 설계값이 아니다.
(() => {
 if(Number(new URLSearchParams(location.search).get('day'))!==5)return;
 const grid=(content,desc,height=350)=>`<svg class="hc5-drawing" viewBox="0 0 760 ${height}" role="img" aria-label="${desc}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
 const tx=(x,y,t,size=21,fill='#183e42',anchor='middle',w=670)=>`<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${w}" fill="${fill}">${t}</text>`;
 const rule=(x1,y1,x2,y2,s='#38635e',width=2)=>`<path d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="${s}" stroke-width="${width}"/>`;
 const turbine=(x,scale=1,base=194)=>`<g transform="translate(${x} ${base}) scale(${scale})">
 <path fill="#f8f7ec" stroke="#3d6971" stroke-width="1.5" d="M-6 0L-3 -114H3L6 0Z"/>
 <path fill="#77999d" d="M1 -111L3 -111L6 0H1Z"/>
 <path d="M-6 0V-15H6V0Z" fill="#cc7c3d"/>
 <g transform="translate(0 -111) rotate(19)">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M-1 0 Q-8 -30 0 -78 Q3 -69 3 -46 L3 -8Z" stroke="#426570" stroke-width="1" fill="#fffef6"/>`).join('')}<circle r="7" stroke="#436872" stroke-width="2" fill="#fff8e8"/><circle r="3" fill="#b95432"/></g>
 </g>`;
 const platform=(x)=>`<g transform="translate(${x} 0)">
 <g stroke="#345863" stroke-width="5"><path d="M-48 316L-38 172M42 172L54 316M-43 308L48 236L-38 176M48 308L-43 236L39 176" fill="none"/></g>
 <path d="M-63 169H65V181H-63Z" fill="#e78439"/><path d="M-63 177H65V183H-63Z" fill="#3a5d5c"/>
 <rect x="-51" y="123" width="102" height="45" fill="#ffe8bc" stroke="#345863" stroke-width="2"/>
 <rect x="-51" y="123" width="102" height="8" fill="#e88133"/>
 <path d="M-51 123L-37 111H51V123Z" fill="#ecb06c"/>
 ${[-39,-21,-3,15,33].map(j=>`<rect x="${j}" y="140" width="11" height="12" fill="#2f5357"/>`).join('')}
 <path d="M-29 111V82M-35 90H-20M26 111V91H36V112" fill="none" stroke="#315b62" stroke-width="3"/>
 <circle cx="-29" cy="80" r="3" fill="#bd4729"/></g>`;
 const pylon=(x,y)=>`<g transform="translate(${x} ${y})" fill="none" stroke="#3d635b" stroke-width="2.6"><path d="M-19 0L0 -91L19 0M-21 -66H21M-27 -45H27M-16 -4L10 -39L-6 -64M17 -5L-10 -39L6 -64"/></g>`;
 const water=(isSea)=>{
 const sea=isSea?760:530;
 return `<rect width="760" height="350" fill="#eaf2ef"/>
 <circle cx="${isSea?381:289}" cy="87" r="36" fill="#ffd694"/>
 <path fill="#cadfdb" d="M0 182L60 167L98 173L175 152L287 178L384 153L437 166L523 127L621 157L700 142L760 152V202H0Z"/>
 <path fill="#bad3d1" d="M0 189L122 179L195 189L353 162L411 168L525 160L647 155L760 177V194H0Z"/>
 ${turbine(45,.32,194)}${turbine(244,.4,194)}
 <rect y="194" width="${sea}" height="155" fill="#3c9299"/>
 <path d="M0 246Q150 213 320 244T760 238V350H0Z" fill="#277781"/>
 <path d="M0 285Q140 255 328 282T760 290V350H0Z" fill="#21636d"/>
 ${Array.from({length:34},(_,i)=>rule((i*47)%sea,201+(i*37)%34,(i*47)%sea+18+i%5*3,201+(i*37)%34,'#7dbcb9',1.5)).join('')}
 <path d="M0 304Q60 295 173 312T365 307T570 306T760 306V350H0Z" fill="#c9b996"/>
 <path d="M0 318Q83 309 184 324T365 320T570 319T760 318V350H0Z" fill="#907f62"/>`;
 };
 const wire=path=>`<path d="${path}" fill="none" stroke="#152c36" stroke-width="13" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#ffe36a" stroke-width="7" stroke-linecap="round"/>`;
 const sea=grid(water(true)+turbine(139,.92)+
 `<g stroke="#274e59" stroke-width="2.7" fill="none"><path d="M92 212Q75 288 22 303M175 214Q196 289 245 316"/></g>
 <path fill="#a04a36" d="M72 188H208L195 208H85Z"/>
 <path d="M76 180H204V191H76Z" fill="#fdad57"/><path d="M75 188H204V195H75Z" fill="#fff6d2"/>
 <rect x="81" y="194" width="19" height="28" fill="#334f5b"/><rect x="176" y="194" width="19" height="28" fill="#334f5b"/>`+
 platform(610)+wire('M140 203C150 282 225 307 308 255S427 298 480 304Q549 309 555 251L559 178')+
 tx(228,49,'부유식 6기',27,'#153c45','start',800)+tx(228,76,'확장용 2기 포함',19,'#3b5e5b','start')+
 tx(600,48,'고정식 GIS 플랫폼',25)+tx(360,210,'66kV 다이나믹 케이블',24,'#fffdf0')+
 rule(362,218,362,231,'#ffec99',2),'부유식 발전기와 고정식 GIS 플랫폼 사이에 연결되는 66kV 다이나믹 케이블');
 const land=grid(water(false)+turbine(108,.9)+
 `<rect x="100" y="185" width="16" height="128" fill="#ad8c5d"/><rect x="100" y="185" width="16" height="34" fill="#ffb54d"/>
 <path d="M389 309Q449 275 479 219L514 183L588 173L640 181L760 166V350H389Z" fill="#cfbc95"/>
 <path d="M411 324Q471 286 493 223L527 186L644 199L760 182V350H432Z" fill="#ad976e"/>
 <path d="M492 201L516 175L575 166L637 174L760 159V177L649 188L536 180Z" fill="#788f69"/>
 <rect x="521" y="128" width="76" height="49" fill="#fff9e7" stroke="#4a6665" stroke-width="2"/>
 <path d="M516 131L531 118H589L602 131Z" fill="#b44830"/>
 <rect x="549" y="147" width="18" height="29" fill="#365b60"/>
 <path d="M597 130Q624 145 657 98T760 92" stroke="#5d725a" stroke-width="2" fill="none"/>`+pylon(686,166)+
 wire('M100 200L100 288Q100 303 120 304Q212 320 374 304Q467 294 511 234L561 173')+
 tx(195,49,'고정식 3기',27,'#153c45','start',800)+tx(532,80,'육상변전소',22)+tx(653,37,'영덕 154kV',22)+tx(290,250,'66kV 스태틱 케이블',24,'#fffdf0')+rule(300,261,300,295,'#ffe36a',2),'고정식 발전기에서 육상변전소로 이어지는 스태틱 케이블과 이후 영덕 154kV 변전소 구간');
 const half=(art,label)=>`<figure class="hc5-sea">${art}<figcaption>${label}</figcaption></figure>`;
 const compare=`<div class="hc5-routes">${sea}${land}</div>`;
 const cable=grid(`<rect width="760" height="292" fill="#e8eee8"/><g transform="translate(12,100)">
 ${[[0,300,74,'#243d48','#182f3a'],[300,94,60,'#a39169','#705c49'],[394,82,52,'#abcaca','#729794'],[476,90,42,'#343a43','#111b28'],[566,100,26,'#bd642a','#773916']].map(([x,len,r,c,d])=>`<rect x="${x}" y="${-r}" width="${len}" height="${2*r}" fill="${c}"/><ellipse cx="${x+len}" cy="0" rx="${r*.36}" ry="${r}" fill="${d}"/><path d="M${x} ${-r*.64}h${len}" stroke="#ffffff" opacity=".16" stroke-width="${.23*r}"/>`).join('')}
 ${Array.from({length:12},(_,i)=>`<path d="M${326+i*5} -58l-25 113" stroke="#615438" stroke-width="2"/>`).join('')}
 ${Array.from({length:6},(_,i)=>rule(573,-20+i*8,661,-20+i*8,'#f4af63',3)).join('')}</g>`+tx(142,108,'해저케이블',27,'#f8f6ed')+rule(443,154,443,213)+tx(443,245,'피복·보호층',22)+rule(647,126,647,213)+tx(647,245,'도체',22)+tx(143,232,'설명용 단면',21),'케이블의 바깥 보호층과 내부 도체를 단순화한 교육용 그림',292);
 const sales=grid(`<rect width="760" height="344" fill="#f2f2e9"/>`+tx(36,41,'공개 매출액',24,'#355152','start')+
 [[137.2172,'2023','137억 2,172만 원'],[276.5364,'2024','276억 5,364만 원'],[804.8679,'2025','804억 8,679만 원']].map(([n,y,v],i)=>{
 const x=141+i*237,h=n*.229;
 return `<rect x="${x-61}" y="${282-h}" width="122" height="${h}" fill="${['#a1bcb6','#65928b','#145d51'][i]}"/>`+tx(x,266-h,v,21)+tx(x,317,y+'년',24,'#405850')}).join('')+rule(30,282,730,282),'2023년, 2024년, 2025년 회사 공개 매출 비교',344);
 window.HC5_ART={sea,land,half,compare,cable,sales};
})();

// 먼저 받아 둔 문서와 실습에서 만들 파일을 구분한다.
if (window.HC5_ART) {
 const paper=(y,fill,name,label)=>`<g transform="translate(32,${y})"><path d="M0 0H65L87 22V106H0Z" fill="white" stroke="#b0b9b0" stroke-width="2"/>
 <path d="M65 0L87 22H65Z" fill="#d0d4cc"/><path d="M14 30H57M14 43H71" stroke="#abb8ae" stroke-width="4"/><rect x="-5" y="56" width="77" height="36" rx="3" fill="${fill}"/><text x="33" y="81" font-size="22" fill="white" text-anchor="middle" font-weight="700">${name}</text><text x="107" y="62" font-size="24" fill="#25473e" font-weight="700">${label}</text></g>`;
 window.HC5_ART.documents=`<div class="hc5-plugin-art"><svg role="img" aria-label="공고문 PDF와 해천 실적 자료를 모아 편집할 수 있는 PPTX를 만드는 순서" viewBox="0 0 760 338">
 ${paper(39,'#ab472e','PDF','공고문')+paper(195,'#236859','문서','해천 실적')}
 <path d="M252 97H274V247H252M274 171H351M335 156L351 171L335 186" fill="none" stroke="#437763" stroke-width="4"/>
 <rect x="382" y="70" width="345" height="196" fill="#fffefa" stroke="#bdc3b8" stroke-width="2"/>
 <path d="M382 70H727V80H382Z" fill="#1c6051"/>
 <path d="M406 114H545M406 129H497" stroke="#21453e" stroke-width="7"/>
 <g fill="#98c2ad"><rect x="411" y="201" width="30" height="34"/><rect x="460" y="179" width="30" height="56"/><rect x="509" y="149" width="30" height="86" fill="#236859"/></g>
 <circle cx="636" cy="173" r="50" fill="none" stroke="#e3e2d6" stroke-width="22"/>
 <circle cx="636" cy="173" r="50" fill="none" stroke="#cf6642" stroke-width="22" stroke-dasharray="125.7 315" transform="rotate(-90 636 173)"/>
 <text x="636" y="181" text-anchor="middle" font-size="24" font-weight="740" fill="#25473e">40점</text>
 <text x="554" y="305" font-size="24" text-anchor="middle" fill="#224940" font-weight="760">편집 가능한 PPTX</text>
 </svg></div>`;
}

// 실습 2에서 제작할 자료의 순서와 확인할 항목만 짚는 목차 그림.
if (window.HC5_ART) {
 const green='#14614f',rust='#b5502a',dark='#264340',sky='#5495a0',mint='#a8cec1',buff='#e9c184';
 const path=(d,c=green,w=4)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const box=(x,y,w,h,c=green)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
 const dot=(x,y,r,c=green)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
 const paper=(x=12,y=5)=>box(x,y,46,49,'#fff')+path(`M${x} ${y}h46v49h-46z`,mint,2)+[12,21,30].map(d=>path(`M${x+8} ${y+d}h28`,green,3)).join('');
 const turbine=(x,y)=>path(`M${x} ${y}v29m-12 -35l12 6 2 -14m-2 14l11 9`,dark,2.8)+dot(x,y,3,rust);
 const check=(x,y)=>path(`M${x} ${y}l6 6 12 -15`,green,4);
 const person=(x,col)=>dot(x,20,8,col)+box(x-9,31,18,16,col);
 const mark=[
   box(2,44,66,13,sky)+turbine(18,17)+turbine(49,21)+path('M3 48q8 -6 16 0t16 0t16 0t15 0','white',2),
   [13,29,45].map((y,i)=>dot(8,y,4,rust)+box(18,y-2,[34,42,26][i],5,green)).join(''),
   path('M0 42h69',sky,3)+path('M4 42q13 21 31 4T66 36',rust,5)+box(3,10,39,24,dark)+dot(42,22,12,mint)+dot(42,22,6,rust),
   box(6,37,14,16,mint)+box(28,26,14,27,sky)+box(50,8,14,45,green),
   path('M7 46C12 1 54 60 61 12',sky,4)+dot(7,46,6,green)+dot(61,12,6,rust),
   path('M1 29h18m33 0h17m-42 -6h8m-8 12h8',rust)+box(12,15,16,28,green)+box(42,15,16,28,green),
   path('M3 30h15l13 -16h33m-46 16l13 16h33',dark,3)+dot(7,30,6,sky)+dot(61,14,7,green)+dot(61,46,7,rust),
   box(0,40,69,16,sky)+turbine(15,17)+box(3,39,24,5,rust)+box(44,28,20,16,buff)+path('M53 30V14M11 43q20 22 43 -1',dark,3),
   box(0,37,42,20,sky)+box(42,33,27,24,buff)+turbine(15,17)+box(47,18,17,17,rust)+path('M15 41q0 16 25 8l16 -17',dark,3),
   paper(4,4)+box(22,23,45,33,mint)+check(35,41),
   dot(23,27,21,dark)+dot(23,27,15,mint)+dot(23,27,9,rust)+dot(54,36,14,green)+dot(54,36,8,buff),
   path('M2 31h16m0 0l24 -20m10 20h16',dark,4)+[18,52].map(x=>dot(x,31,6,rust)).join('')+path('M18 42v10m34 -10v10',green,3),
   box(0,28,42,29,sky)+box(42,16,27,41,buff)+path('M0 45h28q10 0 17 -12L64 10',dark,4),
   path('M5 52L23 7l18 45m-28 -25h20m-26 -10h32m-26 32l18 -21m2 21l-18 -21M39 17q9 14 25 3',dark,3)+box(47,31,20,21,rust),
   paper(6,4)+dot(49,40,17,'#cfe5d8')+check(40,41),
   person(13,green)+person(36,rust)+person(59,sky),
   box(3,9,64,43,mint)+box(3,9,64,9,green)+path('M17 4v8m35 -8v8',dark)+[15,32,49].map((x,i)=>box(x,27,9,14,i===2?rust:'white')).join(''),
   path('M5 51L34 7l30 44Z',rust,4)+path('M34 24v11',dark)+dot(34,43,2.5,dark),
   paper(2,4)+paper(21,8)+dot(42,41,15,'#d9eadd')+check(32,43),
   path('M11 53V8',dark,4)+box(14,8,41,23,green)+path('M25 20l6 5 10 -12','white',3)+path('M3 53h21',dark,3)
 ];
 const labels=['표지에 정식 과업명','목차와 쪽수','회사 사업 분야','3년 매출과 재무 증빙','제주·서고창에서 한 일','연결과 분리가 쉬워야 할 이유','두 가지 연결 경로','부유식 6기와 플랫폼','고정식 3기와 육상 구간','받을 자료와 빠진 조건','케이블 후보 비교','플랫폼 접속과 차단기','해저 경로와 시추 회선','육상 154kV 연계','검증 결과와 보완 기록','역할과 기술자 증빙','3개월 일정과 보고','지연·설계 오류 대응','국문·영문 대조와 검수','인계 후 지원과 결론'];
 window.HC5_ART.outline=(start,end)=>`<ol class="hc5-story" start="${start+1}">${labels.slice(start,end).map((label,i)=>`<li><svg viewBox="0 0 70 60" aria-hidden="true">${mark[i+start]}</svg><div><b>${start+i+1}장</b>${label}</div></li>`).join('')}</ol>`;
}
