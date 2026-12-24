/** Fill only with confirmed wedding details. Venue searches work until exact pins are supplied. */
export const weddingConfig={year:2027,timeZone:'Asia/Kolkata',maps:{'SRK Resort':'https://maps.app.goo.gl/qE7Zah4aeAvM6wj66',Fern:'https://maps.app.goo.gl/nwezNiYcrc28zr8K8'}};
export const mapsUrl=venue=>weddingConfig.maps[venue]||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}`;
