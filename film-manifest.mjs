/** Still artwork is used by gallery / reading mode; cinematic scenes are coded SVG. */
export const filmShots = {
 invitation:{poster:'venue'},
 couple:{poster:'welcome'},
 families:{poster:'mandva'},
 'first-meeting':{poster:'meetup'},
 journeys:{poster:'journey'},
 memories:{poster:'memories'},
 forever:{poster:'forever'},
 celebrations:{poster:'venue'},
 mandva:{poster:'mandva',mobileFocus:[42,88],transition:'object-zoom',origin:'86% 65%'},
 sangeet:{poster:'sangeet'},
 carnival:{poster:'haldi',transition:'haldi-splash'},
 wedding:{poster:'wedding',mobileFocus:[58,96]},
 venues:{poster:'venue'},
 gallery:{poster:'memories'},
 blessings:{poster:'forever'},
 closing:{poster:'welcome'}
};
const aliases={'opening':'venue','first-meeting':'meetup','couple':'welcome','carnival':'haldi','closing':'welcome'};
export const posterFor=name=>`assets/film/${aliases[name]||name}.webp`;
export const filmOrder=Object.keys(filmShots);
