const clamp=n=>Math.max(0,Math.min(1,n));
export const walkthroughDuration=29.95;
// Inspected positions in the approved pastel master; native loops share these exact first frames.
export const livingEvents=[
 {id:'mandva',from:.12,to:.25,start:6.2,duration:6,title:'A sacred<br><em>beginning.</em>',description:'Mandvo & Grah Shanti · 25 January 2027 · SRK Resort'},
 {id:'sangeet',from:.37,to:.50,start:14,duration:6,title:'An evening<br><em>of music.</em>',description:'Sangeet · 25 January 2027 · SRK Resort'},
 {id:'carnival',from:.62,to:.75,start:21,duration:6,title:'A room full<br><em>of joy.</em>',description:'Haldi & Carnival · 26 January 2027 · Fern'},
 {id:'wedding',from:.87,to:.96,start:27.7,duration:6,title:'Seven steps.<br><em>A lifetime.</em>',description:'The wedding · 26 January 2027 · SRK Resort'}
];
export const livingHomes=[
{id:'home-chai',from:.04,to:.10,start:3.7,end:4.6,kind:'master',title:'First, a little<br><em>chai.</em>',description:'Warm cups, familiar corners, and a home waiting to welcome you.'},
{id:'home-memories',from:.29,to:.35,start:10,end:10.5,kind:'master',title:'Every wall holds<br><em>a memory.</em>',description:'Our families. Our story. Our beautiful beginning.'},
{id:'home-flowers',from:.54,to:.60,start:17.2,end:18.5,kind:'master',title:'A home dressed<br><em>in flowers.</em>',description:'Marigolds, jasmine, and the loveliest kind of anticipation.'},
{id:'home-quiet',from:.79,to:.85,start:23.1,end:25,kind:'master',title:'A little stillness.<br><em>A little home.</em>',description:'One quiet moment before a lifetime of togetherness.'}];
const points=[[0,0],[.04,3.7],[.10,4.6],[.12,6.2],[.25,6.2],[.29,10],[.35,10.5],[.37,14],[.50,14],[.54,17.2],[.60,18.5],[.62,21],[.75,21],[.79,23.1],[.85,25],[.87,27.7],[.96,27.7],[1,29.95]];
export function livingJourneyFrame(progress){const p=clamp(progress),event=livingEvents.find(e=>p>=e.from&&p<=e.to)||null,home=livingHomes.find(e=>p>=e.from&&p<=e.to)||null;if(event||(home&&home.kind!=='master'))return{progress:p,event,home,time:(event||home).start,rest:true};for(let i=1;i<points.length;i++){const[a,ta]=points[i-1],[b,tb]=points[i];if(p<=b)return{progress:p,event:null,home,time:ta+(tb-ta)*clamp((p-a)/(b-a)),rest:false};}return{progress:p,event:null,home:null,time:29.95,rest:false};}
