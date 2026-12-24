const clamp=n=>Math.max(0,Math.min(1,n));
export const walkthroughDuration=24;
// Inspected camera positions in the single MAGI-2 source, not independently mounted scenes.
export const livingEvents=[
 {id:'mandva',from:.26,to:.37,start:7.44,end:8.20,duration:1.52,title:'A sacred<br><em>beginning.</em>',description:'Mandvo & Grah Shanti · 25 January 2027 · SRK Resort'},
 {id:'sangeet',from:.49,to:.60,start:11.84,end:12.56,duration:1.44,title:'An evening<br><em>of music.</em>',description:'Sangeet · 25 January 2027 · SRK Resort'},
 {id:'carnival',from:.70,to:.80,start:15.32,end:16.08,duration:1.52,title:'A room full<br><em>of joy.</em>',description:'Haldi & Carnival · 26 January 2027 · Fern'},
 {id:'wedding',from:.89,to:.96,start:19.44,end:20.20,duration:1.52,title:'Seven steps.<br><em>A lifetime.</em>',description:'The wedding · 26 January 2027 · SRK Resort'}
];
export const livingHomes=[
 {id:'home-chai',from:.12,to:.23,title:'A little chai.<br><em>A warm welcome.</em>',description:'The familiar little things that make a house our home.'},
 {id:'home-memories',from:.40,to:.47,title:'A home full<br><em>of memories.</em>',description:'Every corner carries a little of our story.'},
 {id:'home-flowers',from:.62,to:.68,title:'Flowers for<br><em>our forever.</em>',description:'A little fragrance, on the way to our next celebration.'},
 {id:'home-quiet',from:.82,to:.87,title:'A light for<br><em>new beginnings.</em>',description:'A quiet corner, before our most beautiful promise.'}
];
const cameraStops=[[0,0],[.12,2.6],[.23,5.6],[.26,7.44],[.37,7.44],[.40,8.9],[.47,10.8],[.49,11.84],[.60,11.84],[.62,12.9],[.68,14.1],[.70,15.32],[.80,15.32],[.82,16.7],[.87,18.4],[.89,19.44],[.96,19.44],[1,24]];
export function livingJourneyFrame(progress){
 const p=clamp(progress),event=livingEvents.find(e=>p>=e.from&&p<=e.to)||null,home=livingHomes.find(e=>p>=e.from&&p<=e.to)||null;
 let time=walkthroughDuration;
 for(let i=1;i<cameraStops.length;i++){const[a,ta]=cameraStops[i-1],[b,tb]=cameraStops[i];if(p<=b){time=ta+(tb-ta)*clamp((p-a)/(b-a));break;}}
 return{progress:p,event,home,time,rest:!!event};
}
export function walkthroughFrame(progress){const frame=livingJourneyFrame(progress);return{...frame,entrance:frame.progress<.12,garden:frame.time>=21,arrivalOpacity:1-clamp((frame.progress-.005)/.045)};}
