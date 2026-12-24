/* Musik und Sounds für „Splash – a Color Clash Game“. Alles wird im Browser erzeugt und ist selbst komponiert, keine übernommenen Melodien oder Aufnahmen.
   KLANG.musik(name) wechselt die Schleife, KLANG.spiel(name) spielt einen Sound, KLANG.stell({m,s,ml,sl}) setzt Musik/Sounds an und ihre Lautstärke (0 bis 100). */
const KLANG=(()=>{
const HT={c:0,'c#':1,d:2,'d#':3,e:4,f:5,'f#':6,g:7,'g#':8,a:9,'a#':10,b:11};
const hz=s=>{const m=/^([a-g]#?)(\d)$/.exec(s);return 440*2**((HT[m[1]]-9)/12+(+m[2]-4))};
/* Melodie: Note:Länge in Sechzehnteln, r ist Pause, | trennt Takte. Akkorde: je Takt einer oder zwei. */
/* 'Region-Ort': jeder der 24 Orte hat sein eigenes Stück */
const LIED={
'0-0':{bpm:132,art:'hell',ak:'C F G C Am F Dm/G C F C Dm G F Em/Am Dm/G C',m:`g5:3 e5:1 c5:2 e5:2 g5:4 c6:4|a5:3 g5:1 f5:2 a5:2 c6:6 r:2|b5:3 a5:1 g5:2 b5:2 d6:4 b5:4|c6:6 g5:2 e5:4 r:4|a5:2 c6:2 e6:4 d6:2 c6:2 b5:2 a5:2|a5:3 g5:1 f5:4 a5:4 c6:4|d5:2 f5:2 a5:4 g5:2 b5:2 d6:4|c6:8 r:8|f5:4 a5:2 c6:2 a5:4 f5:4|e5:4 g5:2 c6:2 g5:4 e5:4|d5:2 e5:2 f5:2 a5:2 d6:6 c6:2|b5:4 a5:2 b5:2 g5:6 r:2|c6:3 a5:1 f5:2 a5:2 c6:4 d6:4|e6:4 b5:4 c6:4 a5:4|f5:2 a5:2 d6:4 b5:2 g5:2 a5:2 b5:2|c6:6 g5:2 c6:4 r:4`},
'1-0':{bpm:112,art:'sanft',ak:'G D Em C G D C D Em Bm C G Am G D G',m:`d5:4 g5:4 b5:6 a5:2|a5:4 f#5:4 d5:6 r:2|e5:4 g5:4 b5:4 d6:4|c6:6 b5:2 g5:4 e5:4|b5:4 d6:4 b5:4 g5:4|a5:6 b5:2 a5:4 f#5:4|g5:4 e5:4 g5:4 c6:4|a5:4 f#5:4 a5:4 r:4|b5:6 a5:2 g5:4 e5:4|f#5:6 g5:2 f#5:4 d5:4|e5:4 g5:4 c6:6 b5:2|b5:4 a5:2 g5:2 d5:8|c6:6 b5:2 a5:4 e5:4|b5:6 a5:2 g5:4 d5:4|f#5:4 a5:4 d6:4 c6:4|b5:4 g5:8 r:4`},
'2-0':{bpm:140,art:'hell',ak:'F A# C F Dm A# C C A# C Am Dm Gm C F F',m:`f5:3 a5:3 c6:2 r:2 c6:2 a5:2 f5:2|a#5:3 d6:3 f6:2 r:2 d6:2 a#5:4|c6:3 g5:3 e5:2 r:2 g5:2 c6:4|a5:6 g5:2 f5:4 r:4|d5:3 f5:3 a5:2 r:2 a5:2 d6:4|d6:3 c6:3 a#5:2 r:2 f5:2 a#5:4|c6:3 d6:3 e6:2 r:2 d6:2 c6:4|g5:6 r:2 c6:2 d6:2 e6:4|f6:4 d6:4 a#5:4 d6:4|e6:4 c6:4 g5:4 c6:4|c6:3 a5:3 e5:2 a5:4 c6:4|d6:6 a5:2 f5:4 a5:4|a#5:3 a5:3 g5:2 d5:4 g5:4|c6:3 a#5:3 g5:2 e5:4 g5:4|a5:3 c6:3 f6:2 r:2 c6:2 a5:4|f5:6 r:2 f5:2 r:2 f5:2 r:2`},
'3-0':{bpm:108,art:'sanft',ak:'Am F C G Am F G E F G Em Am Dm Am E Am',m:`a5:4 e5:4 a5:2 b5:2 c6:4|c6:6 a5:2 f5:8|e5:4 g5:4 c6:4 b5:4|b5:6 a5:2 g5:4 d5:4|a5:4 c6:4 e6:6 d6:2|c6:4 a5:4 f5:4 a5:4|b5:4 d6:4 b5:4 g5:4|g#5:6 a5:2 b5:8|c6:4 a5:2 c6:2 f6:8|d6:4 b5:2 d6:2 g5:8|b5:4 g5:4 e5:4 g5:4|a5:6 b5:2 c6:8|d6:4 a5:4 f5:4 a5:4|c6:4 a5:4 e5:8|e5:4 g#5:4 b5:4 d6:4|c6:4 a5:8 r:4`},
'0-1':{bpm:104,art:'wald',ak:'Em Em C B Em Am B Em Am Em C B Em Am B Em',m:`e5:4 g5 f#5 e5:4 b4:4|e5:4 g5 a5 b5:8|c6:4 b5 g5 e5:4 g5:4|f#5:6 d#5 b4:8|g5:4 e5 g5 b5:4 e6:4|c6:4 a5 c6 e6:6 c6|b5:4 f#5:4 a5 g5 f#5:4|e5:12 r:4|c6:4 e6:4 a5:4 c6:4|b5:4 g5:4 e5:8|g5 a5 b5 c6 e6:4 c6:4|b5:6 a5 f#5:4 d#5:4|g5:4 e5 g5 b5:4 e6:4|c6:4 a5 c6 e6:6 c6|b5:4 f#5:4 a5 g5 f#5:4|e5:12 r:4`},
'0-2':{bpm:120,art:'marsch',ak:'Dm A# C Dm Dm Gm A Dm F C A# A Dm Gm A Dm',m:`d5:3 d5:1 f5 a5 d6:4 a5:4|a#5:3 a5:1 f5 a#5 d6:8|c6:4 g5 c6 e6:4 c6:4|a5:6 f5 d5:4 r:4|f5:3 e5:1 d5 f5 a5:4 d6:4|d6:4 a#5 g5 a#5:4 d6:4|c#6:4 a5:4 e5 g5 a5 c#6|d6:8 d5:4 r:4|c6:4 a5 c6 f6:6 c6|e6:4 c6 g5 c6:8|d6:4 a#5 d6 f6:4 d6:4|e6:4 c#6:4 a5:8|f5:3 e5:1 d5 f5 a5:4 d6:4|d6:4 a#5 g5 a#5:4 d6:4|c#6:4 a5:4 e5 g5 a5 c#6|d6:8 d5:4 r:4`},
'0-3':{bpm:126,art:'hafen',ak:'G Em C D G Em Am/D G C G Am D G Em Am/D G',m:`b5:3 g5:3 d5 g5:4 b5:4|b5:3 g5:3 e5 g5:4 b5:4|c6:3 g5:3 e5 g5:4 c6:4|a5:6 f#5 d5:4 r:4|d6:3 b5:3 g5 b5:4 d6:4|e6:3 b5:3 g5 b5:4 g5:4|a5 c6 e6:4 d6 a5 f#5 a5|g5:10 r:6|e6:3 c6:3 g5 c6:4 e6:4|d6:3 b5:3 g5 b5:8|c6:3 a5:3 e5 a5:4 c6:4|d6:4 a5:4 f#5 a5 d6:4|d6:3 b5:3 g5 b5:4 d6:4|e6:3 b5:3 g5 b5:4 g5:4|a5 c6 e6:4 d6 a5 f#5 a5|g5:10 r:6`},
'0-4':{bpm:138,art:'stadt',ak:'F Dm Gm C F Dm Gm/C F A# F Gm C F Dm Gm/C F',m:`a5 r a5 c6 r c6 a5 f5|a5 r a5 d6:4 a5 f5:4|a#5 r a#5 d6 r d6 a#5 g5|g5:4 c6 e6:4 c6 g5:4|c6 r a5 c6 f6:4 c6:4|d6 r a5 d6 f6:4 d6:4|a#5 d6 g5 a#5 e5 g5 c6 e6|f6:6 c6 a5:4 r:4|d6:4 f6:4 d6 a#5 f5:4|c6:4 a5:4 f5:8|a#5 a5 g5 a#5 d6:4 g6:4|e6 r e6 r c6:4 g5:4|c6 r a5 c6 f6:4 c6:4|d6 r a5 d6 f6:4 d6:4|a#5 d6 g5 a#5 e5 g5 c6 e6|f6:6 c6 a5:4 r:4`},
'0-5':{bpm:116,art:'liga',ak:'C G Am F C G F/G C F G Em Am C G F/G C',m:`c5:3 g5:1 g5:4 c6:3 g5:1 c6:4|d6:6 b5 g5:8|e6:3 c6:1 c6:4 a5:4 c6:4|a5:6 c6 f6:8|e6:3 g6:1 g6:4 e6:4 c6:4|d6:3 b5:1 d6:4 g6:8|f6:4 a5 c6 b5:4 d6:4|c6:12 r:4|a5:4 c6:4 f6:6 e6|d6:4 b5:4 g5:8|g5:4 b5:4 e6:6 d6|c6:4 e6:4 a5:8|e6:3 g6:1 g6:4 e6:4 c6:4|d6:3 b5:1 d6:4 g6:8|f6:4 a5 c6 b5:4 d6:4|c6:12 r:4`},
'1-1':{bpm:96,art:'wald',ak:'Am F Dm E Am F E Am Dm Am F E Am F E Am',m:`a5:6 b5 c6:4 a5:4|f5:6 g5 a5:8|d5:4 f5:4 a5:4 d6:4|b5:6 g#5 e5:8|c6:4 e6 c6 a5:8|a5:4 c6 a5 f5:8|g#5:4 b5:4 e6 d6 b5 g#5|a5:12 r:4|d6:6 c6 a5:4 f5:4|e5:6 a5 c6:8|c6:4 a5 f5 c5:4 f5:4|e5:4 g#5:4 b5:8|c6:4 e6 c6 a5:8|a5:4 c6 a5 f5:8|g#5:4 b5:4 e6 d6 b5 g#5|a5:12 r:4`},
'1-2':{bpm:100,art:'liga',ak:'Gm D# F Gm Gm D# D Gm Cm Gm D# D Gm D# D Gm',m:`g5:4 d5 g5 a#5:6 a5|g5:4 d#5 g5 a#5:8|a5:4 c6:4 f6:4 c6:4|d6:6 a#5 g5:8|a#5:4 d6 a#5 g6:6 d6|d#6:4 a#5:4 g5:8|a5:4 f#5 a5 d6:4 f#5:4|g5:12 r:4|d#6:4 c6 d#6 g6:4 d#6:4|d6:4 a#5:4 g5:8|a#5 c6 d#6 c6 a#5:4 g5:4|f#5:4 a5:4 d6:8|a#5:4 d6 a#5 g6:6 d6|d#6:4 a#5:4 g5:8|a5:4 f#5 a5 d6:4 f#5:4|g5:12 r:4`},
'1-3':{bpm:108,art:'hafen',ak:'D A Bm G D A G/A D G D Em A D A G/A D',m:`f#5:3 a5:3 d6 d6:4 a5:4|e5:3 a5:3 c#6 c#6:8|d6:3 b5:3 f#5 b5:4 d6:4|b5:6 a5 g5:4 d5:4|f#5:3 a5:3 d6 f#6:4 d6:4|e6:3 c#6:3 a5 c#6:4 e6:4|d6:4 b5 g5 a5:4 c#6:4|d6:10 r:6|b5:3 d6:3 g6 d6:4 b5:4|a5:3 d6:3 f#6 d6:8|g5:3 b5:3 e6 b5:4 g5:4|a5:4 c#6:4 e6:8|f#5:3 a5:3 d6 f#6:4 d6:4|e6:3 c#6:3 a5 c#6:4 e6:4|d6:4 b5 g5 a5:4 c#6:4|d6:10 r:6`},
'1-4':{bpm:144,art:'stadt',ak:'A# Gm Cm F A# Gm Cm/F A# D# A# Cm F A# Gm Cm/F A#',m:`d6 r a#5 r f5 a#5 d6:4|d6 r a#5 r g5 a#5 d6:4|d#6 r c6 r g5 c6 d#6:4|c6 a5 f5 a5 c6:8|f6 r d6 r a#5 d6 f6:4|g6 r d6 r a#5 g5 a#5:4|c6 d#6 g5 c6 a5 c6 f6 a5|a#5:6 f5 a#5:4 r:4|g5:4 a#5:4 d#6 r d#6 r|d6:4 a#5:4 f5:8|g5 c6 d#6 g6 d#6:4 c6:4|a5 c6 f6 c6 a5:8|f6 r d6 r a#5 d6 f6:4|g6 r d6 r a#5 g5 a#5:4|c6 d#6 g5 c6 a5 c6 f6 a5|a#5:6 f5 a#5:4 r:4`},
'1-5':{bpm:92,art:'wald',ak:'Cm G# D# G Cm Fm G Cm G# D# Fm G Cm Fm G Cm',m:`c5:4 g5:4 d#6:6 d6|c6:6 g#5 d#5:8|g5:4 a#5:4 d#6:8|d6:6 b5 g5:8|g5:4 c6:4 g6:6 d#6|c6:4 g#5:4 f5:8|b5:4 d6:4 f6 d#6 d6 b5|c6:12 r:4|d#6:4 c6 g#5 c6:8|a#5:4 g5 d#5 g5:8|g#5:4 c6:4 f6:4 c6:4|b5:4 g5:4 d6:8|g5:4 c6:4 g6:6 d#6|c6:4 g#5:4 f5:8|b5:4 d6:4 f6 d#6 d6 b5|c6:12 r:4`},
'2-1':{bpm:112,art:'wald',ak:'D Bm G A D Bm Em/A D G F#m Em A D Bm Em/A D',m:`a5:4 f#5 a5 d6:4 f#5:4|f#5:4 b5 d6 b5:8|b5:4 g5 b5 d6:4 b5:4|c#6:6 b5 a5:8|d6:4 f#6 d6 a5:4 d6:4|d6:4 b5 f#5 b5:8|g5 b5 e6 b5 c#6:4 e6:4|d6:12 r:4|b5 r d6 r g6:4 d6:4|a5 r c#6 r f#6:8|g5 r b5 r e6:4 b5:4|a5:4 e5 a5 c#6:8|d6:4 f#6 d6 a5:4 d6:4|d6:4 b5 f#5 b5:8|g5 b5 e6 b5 c#6:4 e6:4|d6:12 r:4`},
'2-2':{bpm:128,art:'marsch',ak:'C A# F G C Am F/G C Am Em F G C Am F/G C',m:`g5:3 g5:1 c6 g5 e5:4 g5:4|f5:3 f5:1 a#5 f5 d6:8|c6:3 c6:1 a5 f5 a5:4 c6:4|b5:4 d6:4 g5:8|e6:3 d6:1 c6 e6 g6:4 e6:4|c6:3 b5:1 a5 c6 e6:8|f6:4 c6 a5 b5 d6 g6 d6|c6:8 c5:4 r:4|a5:4 c6 e6 a6:4 e6:4|g5:4 b5 e6 g6:8|a5:3 c6:1 f6 c6 a5:4 f5:4|g5 a5 b5 d6 g6:8|e6:3 d6:1 c6 e6 g6:4 e6:4|c6:3 b5:1 a5 c6 e6:8|f6:4 c6 a5 b5 d6 g6 d6|c6:8 c5:4 r:4`},
'2-3':{bpm:118,art:'hafen',ak:'D# Cm Fm A# D# Cm G#/A# D# G# D# Fm A# D# Cm G#/A# D#',m:`g5:3 a#5:3 d#6 d#6:4 a#5:4|c6:3 g5:3 d#5 g5:8|g#5:3 c6:3 f6 f6:4 c6:4|d6:6 c6 a#5:8|d#6:3 a#5:3 g5 a#5:4 d#6:4|g6:3 d#6:3 c6 d#6:8|c6:4 g#5 c6 d6:4 a#5:4|d#6:10 r:6|c6:3 d#6:3 g#5 c6:4 d#6:4|a#5:3 g5:3 d#5 g5:8|f5:3 g#5:3 c6 g#5:4 f5:4|a#5:4 d6:4 f6:8|d#6:3 a#5:3 g5 a#5:4 d#6:4|g6:3 d#6:3 c6 d#6:8|c6:4 g#5 c6 d6:4 a#5:4|d#6:10 r:6`},
'2-4':{bpm:152,art:'stadt',ak:'A F#m D E A F#m D/E A D A Bm E A F#m D/E A',m:`e5 a5 r a5 c#6 r e6 c#6|f#5 a5 r a5 c#6:4 f#6:4|d6 a5 r a5 f#6 r d6 a5|b5 g#5 e5 g#5 b5:8|a5 c#6 r e6 a6 r e6 c#6|f#6 c#6 r a5 c#6:8|f#5 a5 d6 a5 g#5 b5 e6 b5|a5 r a5 r a5:4 r:4|f#6:4 d6:4 a5 d6 f#6 d6|e6:4 c#6:4 a5:8|d6 r b5 r f#5 b5 d6:4|e6 d6 b5 g#5 e5:8|a5 c#6 r e6 a6 r e6 c#6|f#6 c#6 r a5 c#6:8|f#5 a5 d6 a5 g#5 b5 e6 b5|a5 r a5 r a5:4 r:4`},
'2-5':{bpm:110,art:'liga',ak:'Dm A# C F Dm Gm A Dm A# F Gm A Dm Gm A Dm',m:`d5:3 a5:1 a5:4 d6:3 a5:1 d6:4|f6:6 d6 a#5:8|e6:3 c6:1 c6:4 g5:4 c6:4|c6:4 a5 c6 f6:8|a5:3 d6:1 d6:4 f6:3 d6:1 a6:4|g6:6 d6 a#5:8|e6:4 c#6:4 a5 c#6 e6 g6|d6:12 r:4|d6:4 f6:4 a#6:6 f6|a6:4 f6:4 c6:8|a#5:4 d6:4 g6:6 d6|e6:4 a5:4 c#6:8|a5:3 d6:1 d6:4 f6:3 d6:1 a6:4|g6:6 d6 a#5:8|e6:4 c#6:4 a5 c#6 e6 g6|d6:12 r:4`},
'3-1':{bpm:88,art:'wald',ak:'Bm G Em F# Bm G F# Bm Em Bm G F# Bm G F# Bm',m:`f#5:6 g5 f#5:4 d5:4|b4:6 d5 g5:8|e5:4 g5:4 b5:4 g5:4|a#5:6 g#5 f#5:8|b5:4 d6 b5 f#5:8|g5:4 b5 g5 d5:8|f#5:4 a#5:4 c#6 b5 a#5 f#5|b5:12 r:4|e6:6 d6 b5:4 g5:4|d6:6 c#6 b5:8|g5:4 b5:4 d6:4 b5:4|a#5:4 c#6:4 f#5:8|b5:4 d6 b5 f#5:8|g5:4 b5 g5 d5:8|f#5:4 a#5:4 c#6 b5 a#5 f#5|b5:12 r:4`},
'3-2':{bpm:122,art:'marsch',ak:'Em D C D Em C Am/B Em G D C B Em C Am/B Em',m:`e5:3 e5:1 b5 g5 e5:4 g5:4|f#5:3 f#5:1 a5 d6 a5:8|g5:3 g5:1 c6 g5 e6:4 c6:4|d6:4 a5:4 f#5:8|g5:3 b5:1 e6 b5 g5:4 b5:4|c6:3 e6:1 g6 e6 c6:8|a5:4 c6 e6 d#6:4 b5:4|e6:8 e5:4 r:4|d6:4 b5 d6 g6:4 d6:4|f#6:4 d6:4 a5:8|e6:4 c6 g5 c6:4 e6:4|d#6:4 b5:4 f#5:8|g5:3 b5:1 e6 b5 g5:4 b5:4|c6:3 e6:1 g6 e6 c6:8|a5:4 c6 e6 d#6:4 b5:4|e6:8 e5:4 r:4`},
'3-3':{bpm:102,art:'hafen',ak:'C Em F G C Em F/G C F C Dm G C Em F/G C',m:`e5:3 g5:3 c6 c6:4 g5:4|b5:3 g5:3 e5 g5:8|a5:3 c6:3 f6 c6:4 a5:4|b5:6 a5 g5:8|g5:3 c6:3 e6 e6:4 c6:4|e6:3 b5:3 g5 b5:8|c6:4 a5 f5 g5:4 b5:4|c6:10 r:6|f6:3 c6:3 a5 c6:4 f6:4|e6:3 c6:3 g5 c6:8|d6:3 a5:3 f5 a5:4 d6:4|d6:4 b5:4 g5:8|g5:3 c6:3 e6 e6:4 c6:4|e6:3 b5:3 g5 b5:8|c6:4 a5 f5 g5:4 b5:4|c6:10 r:6`},
'3-4':{bpm:134,art:'stadt',ak:'G Bm Em C G Bm C/D G C G Am D G Bm C/D G',m:`d6 r b5 d6 r b5 g5:4|d6 r b5 f#5 r b5 d6:4|b5 r g5 b5 r e6 b5:4|c6 g5 e5 g5 c6:8|g5 b5 r d6 g6 r d6 b5|f#6 d6 r b5 d6:8|e6 c6 g5 c6 a5 d6 f#6 d6|g6:6 d6 g5:4 r:4|e6:4 g6 e6 c6:4 g5:4|d6:4 b5 d6 g5:8|c6 a5 e5 a5 c6:4 e6:4|d6 r a5 r f#5:8|g5 b5 r d6 g6 r d6 b5|f#6 d6 r b5 d6:8|e6 c6 g5 c6 a5 d6 f#6 d6|g6:6 d6 g5:4 r:4`},
'3-5':{bpm:118,art:'liga',ak:'Em C D G Em Am B Em C G Am B Em Am B Em',m:`b5:3 e5:1 e5:4 b5:3 g5:1 e6:4|e6:6 d6 c6:8|d6:3 a5:1 a5:4 f#6:4 d6:4|b5:4 d6:4 g6:8|g6:3 e6:1 e6:4 b5:3 e6:1 g6:4|e6:6 c6 a5:8|d#6:4 f#6:4 b5 d#6 f#6 a6|e6:12 r:4|g6:4 e6:4 c6:6 g5|d6:4 g6:4 b5:8|a5:4 c6:4 e6:6 c6|b5:4 d#6:4 f#6:8|g6:3 e6:1 e6:4 b5:3 e6:1 g6:4|e6:6 c6 a5:8|d#6:4 f#6:4 b5 d#6 f#6 a6|e6:12 r:4`},
kampf:{bpm:172,art:'kampf',vor:2,ak:'Dm Dm Dm Dm A# C Dm Dm Gm A A# C Dm Dm Gm A# A A',m:`d6:1 a5:1 c#6:1 a5:1 c6:1 a5:1 b5:1 a5:1 a#5:1 a5:1 g#5:1 a5:1 g5:1 a5:1 f#5:1 a5:1|f5:1 a5:1 e5:1 a5:1 d#5:1 a5:1 d5:1 a5:1 d5:1 r:1 d5:1 r:1 d5:2 r:2|d5:2 d5:2 f5:2 d5:2 a5:4 g5:2 f5:2|e5:2 f5:2 d5:4 r:2 a5:2 d6:4|d6:2 c6:2 a#5:2 f5:2 a#5:4 d6:4|e6:2 d6:2 c6:2 g5:2 c6:8|d6:2 d6:2 a5:2 d6:2 f6:4 e6:2 d6:2|a5:2 f5:2 a5:4 d5:4 r:4|a#5:3 a5:1 g5:4 d6:4 a#5:4|a5:4 c#6:4 e6:8|f6:4 d6:2 f6:2 a#5:8|e6:4 c6:2 e6:2 g5:8|f5:2 g5:2 a5:2 d6:2 c6:4 a5:4|d6:12 r:4|g5:2 a5:2 a#5:2 d6:2 g6:4 f6:4|f6:4 d6:4 a#5:4 d6:4|c#6:4 e6:4 a5:4 c#6:4|e6:2 r:2 e6:2 r:2 e6:2 r:2 c#6:2 r:2`},
rocket:{bpm:126,art:'schleich',ak:'Cm Cm Fm G Cm G# G G',m:`c5:1 r:1 d#5:2 r:2 g5:2 f#5:4 g5:2 r:2|c5:1 r:1 d#5:2 r:2 c6:2 a#5:4 g5:4|f5:2 r:2 g#5:2 r:2 c6:4 g#5:4|g5:2 f#5:2 g5:2 g#5:2 b5:4 g5:4|c6:2 r:2 g5:2 r:2 d#5:4 c5:4|g#5:4 d#5:2 g#5:2 c6:4 d#6:4|d6:2 r:2 b5:2 r:2 g5:4 f5:4|d5:2 f5:2 b4:2 d5:2 g4:8`},
rad:{bpm:150,art:'show',ak:'C Am F G C Am Dm G',m:`e5:2 r:2 g5:2 r:2 c6:2 r:2 g5:4|e5:2 r:2 a5:2 r:2 c6:4 b5:2 a5:2|f5:2 r:2 a5:2 r:2 c6:2 r:2 a5:4|g5:2 a5:2 b5:2 c6:2 d6:4 r:4|e6:2 r:2 c6:2 r:2 g5:2 r:2 c6:4|e6:2 d6:2 c6:4 a5:4 r:4|d6:2 r:2 a5:2 r:2 f5:4 a5:4|b5:2 r:2 b5:2 r:2 d6:2 r:2 g5:2 r:2`}};
/* Kurze Fanfaren, einmal gespielt: [bpm, Oberstimme, Zweitstimme, Bass] */
const FAN={
ziel:[150,'g5:1 g5:1 g5:2 c6:4 g5:2 c6:2 e6:4|f6:2 e6:2 d6:2 f6:2 e6:8 c6:1 e6:1 g6:6','e5:1 e5:1 e5:2 g5:4 e5:2 g5:2 c6:4|a5:2 a5:2 b5:2 b5:2 g5:8 g5:1 c6:1 e6:6','c3:4 c3:4 g3:4 c3:4|f3:4 g3:4 c3:8 c3:8'],
chase:[160,'r:10 c6:1 c6:1 c6:1 r:1 e6:2 c6:2 g6:8|g#6:3 g6:1 f6:2 d#6:2 a#6:3 g#6:1 f6:2 a#6:2|g6:1 c7:1 g6:1 c7:9','r:10 g5:1 g5:1 g5:1 r:1 c6:2 g5:2 e6:8|d#6:3 d#6:1 c6:2 c6:2 f6:3 f6:1 d6:2 f6:2|c6:1 e6:1 c6:1 e6:9','r:10 c3:4 g2:2 g2:2 c3:8|g#2:8 a#2:8|c3:4 g2:4 c3:4'],
sub:[170,'c6:1 e6:1 g6:2 e6:1 g6:1 c7:6','g5:1 c6:1 e6:2 c6:1 e6:1 g6:6','c3:4 g2:2 c3:6'],
sieg:[160,'c6:1 c6:1 c6:1 r:1 c6:3 a#5:1 c6:2 d6:2 c6:1 d6:1 e6:8','g5:1 g5:1 g5:1 r:1 g5:3 f5:1 g5:2 a#5:2 g5:1 b5:1 c6:8','c3:4 a#2:4 a#2:2 g3:2 c3:8'],
fang:[150,'d6:2 b5:2 g5:2 b5:2 d6:3 e6:1 d6:2 r:2 g6:8','b5:2 g5:2 d5:2 g5:2 b5:3 c6:1 b5:2 r:2 b5:8','g3:4 g3:4 d3:4 d3:4 g3:8'],
ort:[126,'g5:2 c6:2 e6:4 d6:2 e6:2 c6:8','e5:2 g5:2 c6:4 b5:2 b5:2 g5:8','c3:4 a3:4 g3:4 c3:8'],
land:[120,'g5:3 a5:1 b5:4 d6:3 c6:1 b5:4 a5:4 b5:4 g5:12','d5:3 f#5:1 g5:4 b5:3 a5:1 g5:4 f#5:4 f#5:4 d5:12','g3:8 e3:8 d3:8 g3:12'],
schade:[120,'g5:2 f#5:2 f5:2 e5:2 d#5:8','d#5:2 d5:2 c#5:2 c5:2 b4:8','c3:4 b2:4 g#2:8']};
const noten=s=>{const l=[];let p=0;for(const w of s.replace(/\|/g,' ').trim().split(/\s+/)){const[n,k=2]=w.split(':');if(n!='r')l.push([p,+k,hz(n)]);p+=+k}return[l,p]};
const akkord=a=>{const m=/^([A-G]#?)(m?)$/.exec(a),g=HT[m[1].toLowerCase()];return[0,m[2]?3:4,7].map(x=>g+x)};
/* Klangerzeuger: Pulswellen, Dreieck und Rauschen wie bei alten Handhelds */
let wellen=new WeakMap();
const satz=c=>{let w=wellen.get(c);if(w)return w;const puls=d=>{const N=32,re=new Float32Array(N),im=new Float32Array(N);for(let n=1;n<N;n++)im[n]=2/(n*Math.PI)*Math.sin(n*Math.PI*d);return c.createPeriodicWave(re,im)};
  const b=c.createBuffer(1,c.sampleRate,c.sampleRate),x=b.getChannelData(0);let r=1;for(let i=0,h=0;i<x.length;i++){if(i%3==0){r=(r>>1)^(-(r&1)&0xB400);h=r&1?.8:-.8}x[i]=h}
  w={bass:c.createPeriodicWave(new Float32Array(7),new Float32Array([0,1,.42,.3,.12,.1,.05])),p1:puls(.25),p2:puls(.5),rausch:b};wellen.set(c,w);return w};
function note(c,aus,art,f,t,d,v,o={}){const s=c.createOscillator(),g=c.createGain();if(art=='tri')s.type='triangle';else s.setPeriodicWave(satz(c)[art]);s.frequency.setValueAtTime(f,t);if(o.zu)s.frequency.exponentialRampToValueAtTime(o.zu,t+d);
  if(o.vib&&d>.25)for(let i=0;i*.05<d-.2;i++)s.frequency.setValueAtTime(f*(1+(i%2?.004:-.004)),t+.2+i*.05);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.linearRampToValueAtTime(v*(o.halt??.6),t+Math.max(.005,d*.7));g.gain.linearRampToValueAtTime(0,t+d);s.connect(g).connect(aus);s.start(t);s.stop(t+d+.01)}
function rausch(c,aus,t,d,v,f=6000,zu,q){const s=c.createBufferSource(),g=c.createGain(),b=c.createBiquadFilter();s.buffer=satz(c).rausch;s.loop=true;b.type=q?'bandpass':'lowpass';b.Q.value=q||.5;b.frequency.setValueAtTime(f,t);if(zu)b.frequency.exponentialRampToValueAtTime(zu,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(aus);s.start(t,(t*7.3)%.9);s.stop(t+d+.01)}
/* Begleitung je Stil: w Wellenform der Melodie, kurz Tonlänge, bass [Schritt, Ton, Länge], arp Akkordtöne, tr Schlagzeug je halbem Takt */
const BD=p=>[p,.08,.3,420],SN=(p,v=.2)=>[p,.09,v,3600],HH=(p,v=.1)=>[p,.03,v,9000];
const STIL={
hell:{w:'p1',kurz:.94,laut:.46,bass:[[0,'w',1.8],[4,'q',1.8],[6,'o',1.8]],arp:[-1,1,-1,2],al:.16,tr:[[BD(0),SN(4),HH(2),HH(6)]]},
sanft:{w:'p2',kurz:.94,laut:.5,bass:[[0,'w',5.5],[6,'q',2]],arp:[0,1,2,1],al:.16,tr:[[BD(0),SN(4,.1)]]},
schleich:{w:'p1',kurz:.75,laut:.46,bass:[[0,'w',1.4],[4,'q',1.4]],arp:[-1,1,-1,2],al:.16,tr:[[[0,.09,.3,400],HH(4,.14),HH(6,.09)]]},
show:{w:'p1',kurz:.94,laut:.46,bass:[[0,'w',1.8],[4,'q',1.8],[6,'o',1.8]],arp:[-1,1,-1,2],al:.16,tr:[[BD(0),SN(4),HH(2),HH(6)]]},
wald:{w:'p2',kurz:.98,laut:.46,bass:[[0,'w',7.4]],arp:[0,2,1,2,0,2,1,2],al:.1,tr:[[HH(4,.05)],[HH(0,.04),HH(6,.05)]]},
marsch:{w:'p1',kurz:.85,laut:.46,bass:[[0,'w',1.5],[2,'w',1.2],[4,'q',1.5],[6,'w',1.2]],arp:[-1,1,-1,2],al:.17,tr:[[BD(0),SN(2,.12),SN(4),SN(6,.12),SN(7,.1)]]},
hafen:{w:'p2',kurz:.95,laut:.48,bass:[[0,'w',2.7],[3,'q',2.7],[6,'o',1.7]],arp:[0,1,2,1,0,1,2,1],al:.11,tr:[[BD(0),HH(3),SN(6,.12)]]},
stadt:{w:'p1',kurz:.8,laut:.44,bass:[[0,'w',1.4],[2,'o',1],[3,'w',1],[4,'q',1.4],[6,'o',1.4]],arp:[-1,2,-1,1,-1,2,1,2],al:.13,tr:[[BD(0),HH(2),SN(4),HH(6),HH(7,.07)],[BD(0),HH(2),BD(3),SN(4),HH(6)]]},
liga:{w:'p1',kurz:.97,laut:.48,bass:[[0,'w',3.6],[4,'w',1.7],[6,'q',1.7]],arp:[0,1,2,1],al:.17,tr:[[BD(0),SN(4,.22)],[BD(0),SN(4,.22),SN(6,.12),SN(7,.14)]]},
kampf:{w:'p1',kurz:.94,laut:.46,bass:[[0,'w',1.8],[2,'o',1.8],[4,'h',1.8],[6,'H',1.8]],arp:[0,1,2,1,0,1,2,1],al:.13,tr:[Array.from({length:8},(_,p)=>[p,p==4?.12:p%2?.025:.04,p==4?.34:p%2?.08:.14,p==4?3200:9000])]}};
/* Lied in Schritte (Sechzehntel) zerlegen */
const plan={};
function bau(n){if(plan[n])return plan[n];const L=LIED[n],[mel,len]=noten(L.m),st=Array.from({length:len},()=>[]),ak=L.ak.split(' ').flatMap(x=>{const y=x.split('/');return y.length==2?y:[y[0],y[0]]});
  const f=h=>440*2**((h-69)/12),A=L.art,setz=(p,...e)=>st[p].push(e);
  const X=STIL[A];
  for(const[p,k,h]of mel)setz(p,'n',X.w,h,k*X.kurz,X.laut,{vib:true,halt:.7});
  ak.forEach((a,i)=>{const t=akkord(a),b=i*8,w=36+t[0],q=w+7;/* Bass ab C2, Tonhöhen: w Grundton, q Quinte */
    X.bass.forEach(([p,o,d])=>setz(b+p,'n','bass',f(o=='q'?q:o=='o'?w+12:o=='h'&&i%4==3?w+1:o=='H'&&i%4==3?w+13:o=='H'?w+12:w),d,.5,{halt:.8}));
    const s=8/X.arp.length;X.arp.forEach((x,j)=>x>=0&&setz(b+j*s,'n','p2',f(60+t[x]-(t[x]>9?12:0)),s*.8,X.al));
    for(const[p,d,v,h]of X.tr[i%X.tr.length])setz(b+p,'r',d,v,h)});
  return plan[n]={st,ab:(L.vor||0)*16,s16:60/L.bpm/4}}
const schritt=(c,aus,e,t,s)=>e[0]=='n'?note(c,aus,e[1],e[2],t,e[3]*s,e[4],e[5]):rausch(c,aus,t,e[1],e[2],e[3]);
function fan(c,aus,n,t){const[bpm,...z]=FAN[n],s=60/bpm/4;let e=0;z.forEach((x,i)=>{const[l,k]=noten(x);e=Math.max(e,k*s);for(const[p,d,f]of l)note(c,aus,['p1','p2','tri'][i],f,t+p*s,d*s*.92,[.5,.3,.6][i],{vib:!i,halt:.75})});return e}
const lauf=(c,a,l,t,s,v,art='p1',d=1.2)=>l.forEach((n,i)=>note(c,a,art,hz(n),t+i*s,s*d,v));
/* Sounds. o.n = Stärke, zum Beispiel wie viele KP */
const TON={
tipp:(c,a,t)=>note(c,a,'p2',880,t,.022,.09),
kp:(c,a,t,o)=>lauf(c,a,['e5','g5','c6','e6','g6','c7'].slice(0,Math.min(6,3+Math.floor((o.n||0)/1000))),t,.055,.42),
minus:(c,a,t)=>lauf(c,a,['e5','c5','g#4','e4'],t,.09,.4),
splash:(c,a,t)=>{rausch(c,a,t,.3,.5,5200,500);note(c,a,'tri',620,t,.16,.5,{zu:150})},
boom:(c,a,t)=>{rausch(c,a,t,1.5,.9,2600,90);note(c,a,'tri',190,t,.9,.8,{zu:34});for(let i=0;i<5;i++)rausch(c,a,t+.2+i*.16,.28,.35,6000,700);lauf(c,a,['c5','e5','g5','c6','e6','g6','c7'],t+.35,.07,.32)},
flug:(c,a,t)=>{for(let i=0;i<13;i++){const s=Math.sin((i+1)/14*Math.PI);rausch(c,a,t+i*.19,.34,.1+.4*s,500+3800*s,300+1500*s)}for(let i=0;i<5;i++)note(c,a,'tri',150,t+.1+i*.5,.2,.6,{zu:55});note(c,a,'p1',520,t+.5,.28,.34,{zu:1250});note(c,a,'p1',1250,t+.78,.7,.34,{zu:390});note(c,a,'p2',780,t+.5,.98,.16,{zu:500});lauf(c,a,['c5','d5','e5','g5','a5','c6','d6','e6','g6'],t+.8,.19,.16,'p2')},
folge:(c,a,t)=>lauf(c,a,['g5','c6','e6'],t,.1,.36),
bits:(c,a,t)=>{lauf(c,a,['e6','g6','b6','e7','b6','e7'],t,.06,.3);lauf(c,a,['c6','g6','c7'],t+.42,.09,.34,'p2')},
karte:(c,a,t)=>{rausch(c,a,t,.25,.25,1200,7000);lauf(c,a,['g5','b5','d6','g6'],t+1.15,.06,.38)},
flacker:(c,a,t)=>{for(let i=0;i<3;i++){note(c,a,'p1',260,t+i*.36,.17,.4,{zu:900});note(c,a,'p1',900,t+i*.36+.17,.17,.4,{zu:260})}},
wisch:(c,a,t)=>{rausch(c,a,t,.6,.4,500,8000);note(c,a,'p1',180,t,.6,.3,{zu:1500})},
blende:(c,a,t)=>{rausch(c,a,t,.35,.28,7000,500);lauf(c,a,['c5','g4','c5','g5'],t,.05,.3)},
da:(c,a,t)=>{note(c,a,'p1',330,t,.14,.42,{zu:180});note(c,a,'p1',520,t+.15,.3,.42,{zu:140});note(c,a,'p2',260,t+.15,.3,.3,{zu:120})},
ruf:(c,a,t)=>lauf(c,a,['b5','e6'],t,.07,.4),
wurf:(c,a,t)=>note(c,a,'p2',300,t,.6,.3,{zu:1300}),
rein:(c,a,t)=>{note(c,a,'p1',1500,t,.32,.36,{zu:220});rausch(c,a,t,.15,.25,7000)},
wackel:(c,a,t)=>{note(c,a,'p2',220,t,.06,.42);note(c,a,'p2',165,t+.13,.07,.42)},
klick:(c,a,t)=>{rausch(c,a,t,.03,.5,8000);note(c,a,'p1',1320,t,.05,.4)},
raus:(c,a,t)=>{rausch(c,a,t,.3,.5,6000,800);note(c,a,'p1',240,t,.28,.4,{zu:1100})},
ladung:(c,a,t,o)=>{const D=o.d||2.2;for(let i=0;i<D/.08;i++)note(c,a,'p2',220*2**(i*.08/D*1.6),t+i*.08,.05,.22)},
schlag:(c,a,t)=>{rausch(c,a,t,.25,.6,2500,200);note(c,a,'tri',240,t,.2,.7,{zu:50})},
schritte:(c,a,t,o)=>{for(let i=0;i<(o.d||2.4)/.26;i++)rausch(c,a,t+i*.26,.05,.16,i%2?1400:1000,0,2)},
wellen:(c,a,t)=>{for(let i=0;i<3;i++){rausch(c,a,t+i*1.1,.55,.05,500,1500);rausch(c,a,t+.45+i*1.1,.8,.16,1700,350)}note(c,a,'p2',131,t+.2,.7,.4,{halt:1});note(c,a,'p2',165,t+.2,.7,.25,{halt:1})},
lachen:(c,a,t)=>[0,.13,.26,.45,.58].forEach((x,i)=>note(c,a,'p1',[392,370,349,370,330][i],t+x,.09,.4,{zu:[300,280,265,280,220][i]})),
tick:(c,a,t)=>note(c,a,'p2',1250,t,.018,.3),
treffer:(c,a,t)=>{note(c,a,'p1',hz('c6'),t,.1,.42);note(c,a,'p1',hz('g6'),t+.1,.35,.42,{halt:.4})},
misch:(c,a,t)=>{for(let i=0;i<12;i++)note(c,a,'p2',500+(i*37%7)*110,t+i*.11,.05,.2)},
frage:(c,a,t)=>lauf(c,a,['c6','r','c6','e6'].filter(x=>x!='r'),t,.11,.38),
aus:(c,a,t)=>note(c,a,'p1',600,t,.6,.35,{zu:70})};
/* ---------- Ausgabe ---------- */
let C=null,AM=null,AS=null,jetzt=null,akt=null,E={m:true,s:true,ml:45,sl:70},erlaubt=true,duckBis=0,letzt={};
const lautM=()=>erlaubt&&E.m?(E.ml/100)**1.6*.42:0,lautS=()=>erlaubt&&E.s?(E.sl/100)**1.6*.8:0;
function pegel(){if(!C)return;const t=C.currentTime;AS.gain.setTargetAtTime(lautS(),t,.02);AM.gain.setTargetAtTime(lautM()*(t<duckBis?.22:1),t,t<duckBis?.03:.25)}
function start(){if(C)return;const K=window.AudioContext||window.webkitAudioContext;if(!K)return;try{C=new K()}catch(e){return}
  const k=C.createDynamicsCompressor();k.threshold.value=-10;k.ratio.value=8;k.connect(C.destination);AM=C.createGain();AS=C.createGain();AM.gain.value=0;AS.gain.value=0;AM.connect(k);AS.connect(k);pegel();setInterval(takt,60)}
const wach=()=>{start();if(C&&C.state!='running')C.resume().catch(()=>{})};
/* Vorausplanen, damit die Musik auch bei kurzen Rucklern im Takt bleibt */
function takt(){if(C.state!='running')return;const t=C.currentTime;if(duckBis&&t>=duckBis){duckBis=0;pegel()}
  if(jetzt!==(akt&&akt.n)){if(akt){akt.g.gain.setTargetAtTime(0,t,.05);const g=akt.g;setTimeout(()=>g.disconnect(),1500)}akt=null;if(jetzt!=null){const g=C.createGain();g.connect(AM);akt={n:jetzt,p:0,t:t+.12,g,...bau(jetzt)}}}
  if(!akt||!lautM())return;if(akt.t<t-.3)akt.t=t+.05;const vor=document.hidden?1.4:.22;while(akt.t<t+vor){for(const e of akt.st[akt.p])schritt(C,akt.g,e,akt.t,akt.s16);if(++akt.p>=akt.st.length)akt.p=akt.ab;akt.t+=akt.s16}}
function spiel(n,o={}){if(!C||C.state!='running'||!lautS())return;const t=C.currentTime+.01,ab={tick:.045,tipp:.06,splash:.12,kp:.15}[n]||.05;if(t-(letzt[n]??-9)<ab)return;letzt[n]=t;
  if(FAN[n]){const d=fan(C,AS,n,t);duckBis=t+d;pegel()}else if(TON[n])TON[n](C,AS,t,o);if(n=='flug'){duckBis=t+2.7;pegel()}if(n=='boom'){duckBis=Math.max(duckBis,t+1.4);pegel()}}
return{LIED,FAN,TON,bau,schritt,fan,wach,spiel,musik:n=>{jetzt=n},stell:o=>{Object.assign(E,o);pegel()},darf:x=>{if(x!=erlaubt){erlaubt=x;pegel()}},stand:()=>({ctx:C?C.state:'aus',lied:akt?akt.n:null,erlaubt,...E,letzt:{...letzt}})}})();
