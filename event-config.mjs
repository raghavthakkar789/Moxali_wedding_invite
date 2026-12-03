/** Fill only with confirmed wedding details. Venue searches work until exact pins are supplied. */
export const weddingConfig={year:2027,countdownTarget:'2027-01-26T00:00:00+05:30',timeZone:'Asia/Kolkata',maps:{'SRK Resort':'https://maps.app.goo.gl/qE7Zah4aeAvM6wj66',Fern:'https://maps.app.goo.gl/nwezNiYcrc28zr8K8'}};
export const mapsUrl=venue=>weddingConfig.maps[venue]||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
const escape=value=>String(value).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/,/g,'\\,').replace(/;/g,'\\;');
const fold=line=>{let out='',part='',size=0;for(const char of line){const bytes=new TextEncoder().encode(char).length;if(size+bytes>75){out+=part+'\r\n';part=' ';size=1;}part+=char;size+=bytes;}return out+part;};
export function calendarFile(event,year){
 if(!Number.isInteger(year)||year<2026||year>2100)throw new Error('Choose a valid wedding year');
 const day=event.date.startsWith('25')?25:26,stamp=`${year}01${day}`,end=`${year}01${day+1}`;
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Moxali and Meet//Wedding Invitation//GU','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:${event.id}-${year}@moxali-meet.invitation`,'DTSTAMP:20261203T000000Z',`DTSTART;VALUE=DATE:${stamp}`,`DTEND;VALUE=DATE:${end}`,`SUMMARY:${escape(event.title+' · Moxali & Meet')}`,`LOCATION:${escape(event.venue)}`,`DESCRIPTION:${escape(event.period+' · '+event.subtitle+'\n'+mapsUrl(event.venue))}`,'END:VEVENT','END:VCALENDAR',''].map(fold).join('\r\n');
}
export function remainingTime(target,now=Date.now()){const t=Date.parse(target);if(!Number.isFinite(t))return null;const total=Math.max(0,Math.floor((t-now)/1000));return{days:Math.floor(total/86400),hours:Math.floor(total%86400/3600),minutes:Math.floor(total%3600/60),seconds:total%60};}
