const clamp=n=>Math.max(0,Math.min(1,n));
export const walkthroughDuration=29.95;
// Inspected camera positions in the single MAGI-2 source, not independently mounted scenes.
export const livingEvents=[
 {id:'mandva',from:.12,to:.25,start:3,duration:6,title:'A sacred<br><em>beginning.</em>',description:'Mandvo & Grah Shanti · 25 January 2027 · SRK Resort'},
 {id:'sangeet',from:.37,to:.50,start:9,duration:6,title:'An evening<br><em>of music.</em>',description:'Sangeet · 25 January 2027 · SRK Resort'},
 {id:'carnival',from:.62,to:.75,start:15,duration:6,title:'A room full<br><em>of joy.</em>',description:'Haldi & Carnival · 26 January 2027 · Fern'},
 {id:'wedding',from:.87,to:.96,start:22,duration:6,title:'Seven steps.<br><em>A lifetime.</em>',description:'The wedding · 26 January 2027 · SRK Resort'}
];
export const livingHomes=[
{id:'home-chai',from:.04,to:.10,start:1.5,asset:'home-chai',title:'First, a little<br><em>chai.</em>',description:'Warm cups, familiar corners, and a home waiting to welcome you.'},
{id:'home-memories',from:.29,to:.35,start:7,asset:'home-memories',title:'Every wall holds<br><em>a memory.</em>',description:'A few family moments, before the music begins.'},
{id:'home-flowers',from:.54,to:.60,start:13,kind:'image',image:'assets/story-film/portraits.webp',position:'50% 12%',title:'A home dressed<br><em>in flowers.</em>',description:'Marigolds, jasmine, and the loveliest kind of anticipation.'},
{id:'home-quiet',from:.79,to:.85,start:19,kind:'image',image:'assets/story-film/entry.webp',title:'A little stillness.<br><em>A little home.</em>',description:'One quiet moment before a lifetime of togetherness.'}];
export function livingJourneyFrame(progress){const p=clamp(progress),event=livingEvents.find(e=>p>=e.from&&p<=e.to)||null,home=livingHomes.find(e=>p>=e.from&&p<=e.to)||null;if(event||home)return{progress:p,event,home,time:(event||home).start,rest:true};const points=[[0,0],[.04,1.5],[.10,1.5],[.12,3],[.25,3],[.29,7],[.35,7],[.37,9],[.50,9],[.54,13],[.60,13],[.62,15],[.75,15],[.79,19],[.85,19],[.87,22],[.96,22],[1,29.95]];for(let i=1;i<points.length;i++){const[a,ta]=points[i-1],[b,tb]=points[i];if(p<=b)return{progress:p,event:null,home:null,time:ta+(tb-ta)*clamp((p-a)/(b-a)),rest:false};}return{progress:p,event:null,home:null,time:29.95,rest:false};}
