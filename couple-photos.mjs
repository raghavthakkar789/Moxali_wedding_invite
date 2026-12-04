/** The original user files are unchanged; SVG viewports show only the photograph area. */
export const couplePhotos=[
 {file:'assets/couple/photo-1.jpg',width:589,height:1280,left:0,right:520,top:249,bottom:970,title:'આપણી શરૂઆત',caption:'એકબીજામાં મળેલું આપણું ઘર.'},
 {file:'assets/couple/photo-2.jpg',width:589,height:1280,left:0,right:500,top:390,bottom:1034,title:'સાથે ખીલતી પળો',caption:'તારો હાથ હોય, તો દરેક પળ ઉજવણી.'},
 {file:'assets/couple/photo-3.jpg',width:589,height:1280,left:0,right:500,top:580,bottom:1034,title:'માત્ર આપણે બે',caption:'વાતો ઘણી, ને સાથે ચાલવાનો રસ્તો લાંબો.'},
 {file:'assets/couple/photo-4.jpg',width:1206,height:2622,left:0,right:1040,top:800,bottom:2090,title:'જીવનભરનો સાથ',caption:'જ્યાં તું, ત્યાં મારી મંઝિલ.'},
 {file:'assets/couple/photo-5.jpg',width:1206,height:2622,left:0,right:1040,top:628,bottom:2150,title:'મનથી મન સુધી',caption:'કેટલીક લાગણીઓને શબ્દોની જરૂર નથી.'},
 {file:'assets/couple/photo-6.jpg',width:1206,height:2622,left:0,right:1040,top:628,bottom:2150,title:'આપણું નાનકડું સુખ',caption:'તારી સાથેનું દરેક સ્મિત મને વહાલું છે.'}
];
export const photoMarkup=(p,{fit='slice'}={})=>`<svg class="couple-photo" viewBox="${p.left||0} ${p.top} ${(p.right||p.width)-(p.left||0)} ${p.bottom-p.top}" preserveAspectRatio="xMidYMin ${fit==='meet'?'meet':'slice'}" role="img" aria-label="Moxali and Meet"><image href="${p.file}" width="${p.width}" height="${p.height}"/></svg>`;
