/** Video sources are explicit: a missing clip remains an honest photographic storyboard. */
export const filmShots = {
 invitation:{poster:'venue',duration:8,video:null},
 couple:{poster:'welcome',duration:8,video:null},
 families:{poster:'mandva',duration:8,video:null},
 'first-meeting':{poster:'meetup',duration:10,video:null},
 journeys:{poster:'journey',duration:8,video:null},
 memories:{poster:'memories',duration:8,video:null},
 forever:{poster:'forever',duration:8,video:null},
 celebrations:{poster:'venue',duration:8,video:null},
 mandva:{poster:'mandva',duration:10,video:null,mobileFocus:[42,88],transition:'object-zoom',origin:'86% 65%'},
 sangeet:{poster:'sangeet',duration:10,video:null},
 carnival:{poster:'haldi',duration:10,video:null,transition:'haldi-splash'},
 wedding:{poster:'wedding',duration:10,video:null,mobileFocus:[58,96]},
 venues:{poster:'venue',duration:8,video:null},
 gallery:{poster:'memories',duration:8,video:null},
 blessings:{poster:'forever',duration:8,video:null},
 closing:{poster:'welcome',duration:8,video:null}
};
const aliases={'opening':'venue','first-meeting':'meetup','couple':'welcome','carnival':'haldi','closing':'welcome'};
export const posterFor=name=>`assets/film/${aliases[name]||name}.webp`;
export const filmOrder=Object.keys(filmShots);
