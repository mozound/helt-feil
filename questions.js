// Ett spørsmål per linje: spørsmål | riktig svar | feil svar
// Hold svarene korte og familievennlige, og sørg for at det riktige er utvetydig.
//
// [refleks] Så opplagt at fingeren går til det riktige svaret av seg selv.
// [vri]     Nektinger og svar som «Riktig», «Feil», «Ja» og «Nei», så hodet går i knute.
// [lur]     Det gale svaret virker riktig. Brukes mest når man skal svare riktig.
const TEXT = `
[refleks]
Hva sier kua?|Mø|Voff
Hvilken farge har snø?|Hvit|Svart
Hvor bor fisken?|I vannet|I treet
Hva er 2 + 2?|4|5
Hva er størst?|Elefant|Mus
Kan griser fly?|Nei|Ja
Hva heter hovedstaden i Norge?|Oslo|Bergen
Hvilken farge har en moden banan?|Gul|Blå
Når står sola opp?|Om morgenen|Om kvelden
Hva bruker du på føttene?|Sko|Votter
Hvor mange bein har en hund?|Fire|Seks
Hva er kaldest?|Is|Kaffe
Hvilken dag kommer etter mandag?|Tirsdag|Søndag
Hva er tyngst?|En bil|En fjær
Hva legger høna?|Egg|Ull
Hvor mange hjul har en vanlig sykkel?|To|Fem
Hva bruker du for å se?|Øynene|Knærne
Hva er raskest?|Et fly|En snegle
Hvilken årstid er kaldest?|Vinter|Sommer
Hva gjør du i en seng?|Sover|Svømmer
Hvor mange fingre er det på to hender?|Ti|Sju
Hva sier katten?|Mjau|Bæ
Kan du puste under vann uten utstyr?|Nei|Ja
Hva er høyest?|Et fjell|En stol
Når er det julaften?|24. desember|17. mai
Når er Norges nasjonaldag?|17. mai|1. april
Hva spiser en kanin?|Gulrot|Biff
Hva bruker du når det regner?|Paraply|Solbriller
Hvor mange minutter er en time?|60|100
Hvilket dyr har snabel?|Elefant|Hest
Hva er 10 minus 1?|9|11
Hva er hovedstaden i Sverige?|Stockholm|København
Hva er hovedstaden i Danmark?|København|Helsinki
Hvilken farge har gresset?|Grønt|Lilla
Hva spiller en fotballspiller med?|Ball|Puck
Hva er en fiolin?|Et instrument|En suppe
Hvor tar du på deg en lue?|På hodet|På foten
Hva kommer ut av springen?|Vann|Sand
Hva lager bier?|Honning|Ketchup
Hva er tre ganger tre?|9|6
Hvilken bokstav er først i alfabetet?|A|Å
Hvilken bokstav er sist i det norske alfabetet?|Å|Z
Hva er en laks?|En fisk|En fugl
Hvor mange dager har en uke?|7|8
Hva er varmest?|Sola|Månen
Går en skilpadde saktere enn en gepard?|Ja|Nei
Hva bruker du for å klippe papir?|Saks|Skje
Hva bruker du for å spise suppe?|Skje|Kniv
Har en slange bein?|Nei|Ja
Har en edderkopp åtte bein?|Ja|Nei
Hva har en fugl?|Vinger|Finner
Hvilken farge blir blått og gult?|Grønt|Rødt
Hvilken farge blir rødt og hvitt?|Rosa|Brunt
Hva er minst?|En maur|En ku
Hvor kjører et tog?|På skinner|På vann
Hvor seiler en båt?|På vann|På skinner
Er en stol levende?|Nei|Ja
Hva gjør du med en bok?|Leser den|Drikker den
Hvem reparerer tenner?|Tannlege|Rørlegger
Hvem slukker branner?|Brannvesenet|Biblioteket
Hvem baker brød?|Baker|Pilot
Hvem flyr et fly?|Pilot|Frisør
Hvem klipper hår?|Frisør|Baker
Hva slags form har en ball?|Rund|Firkantet
Hvor mange kanter har en trekant?|Tre|Fire
Hva er halvparten av 10?|5|20
Hva er det dobbelte av 4?|8|2
Hva er det motsatte av stor?|Liten|Svær
Hva er det motsatte av våt?|Tørr|Klissvåt
Hva er det motsatte av venstre?|Høyre|Bak
Hvilket kjøretøy har vinger?|Fly|Buss
Hva vokser på epletrær?|Epler|Poteter
Hvor vokser poteter?|I jorda|På trær
Hva får du ull av?|Sau|Fisk
Hva får du melk fra?|Ku|Høne
Hva bruker du på ski?|Staver|Årer
Hva bruker du for å ro?|Årer|Staver
Hvilket land er formet som en støvel?|Italia|Sveits
Hvor står Eiffeltårnet?|Paris|Trondheim
Hva snakker de fleste i Spania?|Spansk|Finsk
Hva er is laget av?|Vann|Glass
Hva skjer med is i sola?|Den smelter|Den vokser
Hva stopper du for i trafikken?|Rødt lys|Grønt lys
Hva gjør du på grønt lys?|Kjører|Stopper
Hva pusser du tennene med?|Tannbørste|Kost
Hva henger du klær i?|Skap|Kjøleskap
Hvor er melka kaldest?|I kjøleskapet|I ovnen
Hvor steker du pizza?|I ovnen|I fryseren
Hva kommer først, frokost eller middag?|Frokost|Middag
Hvem er eldst, bestemor eller barnebarnet?|Bestemor|Barnebarnet
Hvor mange øyne har en katt?|To|Tre
Kan en stein svømme?|Nei|Ja
Har en giraff lang hals?|Ja|Nei
Hvilket dyr har striper?|Sebra|Isbjørn
Hvilken farge har en isbjørn?|Hvit|Grønn
Hva hopper lengst?|Kenguru|Skilpadde
Hva veier mest?|1 tonn|1 gram
Må du svare nå?|Ja|Nei
Hva sier hunden?|Voff|Mjau
Hva sier sauen?|Bæ|Mø
Hva sier grisen?|Nøff|Kvakk
Hva sier anda?|Kvakk|Nøff
Hvilken farge har en brannbil i Norge?|Rød|Rosa
Hvilken farge har en appelsin?|Oransje|Blå
Hvilken farge har en agurk?|Grønn|Rød
Hvilke farger har det norske flagget?|Rødt, hvitt og blått|Gult, grønt og svart
Hvilken farge har Pippis hår?|Rødt|Svart
Hvor mange øyne har du?|To|Fire
Hvor mange neser har du?|Én|To
Hvor sitter tærne?|På føttene|På hendene
Hva hører du med?|Ørene|Albuene
Hva lukter du med?|Nesa|Knærne
Hva kommer etter tre?|Fire|To
Hva kommer før ti?|Ni|Elleve
Hva er 5 + 5?|10|55
Hva er 3 + 4?|7|34
Hva er 20 minus 10?|10|30
Hvilken måned er julaften i?|Desember|Juli
Hvilken måned kommer etter januar?|Februar|Mars
Hvilken dag kommer etter søndag?|Mandag|Lørdag
Hvilken årstid kommer etter vinteren?|Våren|Høsten
Når faller bladene av trærne?|Om høsten|Om våren
Hva lager du av snø?|Snømann|Sandslott
Hva lager du på stranda?|Sandslott|Snømann
Hva spiser vi til frokost?|Brødskive|Tannkrem
Hva har du på brødskiva?|Syltetøy|Såpe
Hva vasker du hendene med?|Såpe|Syltetøy
Hva blåser du ut på bursdagen?|Lys|Lamper
Hva sparker du i fotball?|Ballen|Dommeren
Hvor mange spillere har et fotballag på banen?|11|3
Hva bruker keeperen på hendene?|Hansker|Sokker
Hva har en snekker i verktøykassa?|Hammer|Badeand
Hva bor en fugl i?|Reir|Akvarium
Hva bor en gullfisk i?|Akvarium|Reir
Hva heter babyen til en ku?|Kalv|Kylling
Hva heter babyen til en høne?|Kylling|Kalv
Hva heter babyen til en hund?|Valp|Føll
Hva heter babyen til en hest?|Føll|Valp
Hva heter babyen til en sau?|Lam|Kje
Hva bruker du i håret?|Sjampo|Ketchup
Hva har du på pølsa?|Ketchup|Sjampo
Hva åpner du en dør med?|Nøkkel|Agurk
Hva tar bilder?|Kamera|Støvsuger
Hva suger opp støv?|Støvsuger|Kamera
Hvor låner du bøker?|Biblioteket|Bakeriet
Hvor kjøper du boller?|Bakeriet|Biblioteket
Hvor ser du film på stort lerret?|Kino|Tannlegen
Hvem bor i ørkenen?|Kamel|Isbjørn
Hvilket dyr bærer ungen i pungen?|Kenguru|Krokodille
Hva spinner nett?|Edderkopp|Ekorn
Hva samler nøtter?|Ekorn|Edderkopp
Hva heter Mikke Mus' kjæreste?|Minni|Dolly
Hva heter Donald Ducks onkel?|Skrue|Langbein
Hva har Karius og Baktus gjort i tennene?|Laget hull|Pusset dem
Hvor bor Kaptein Sabeltann?|Abra Havn|Kardemomme by
Hvor bor Kasper, Jesper og Jonatan?|Kardemomme by|Abra Havn
Hva er dagen før lørdag?|Fredag|Søndag
Hva er sukker?|Søtt|Salt

[vri]
Hva er IKKE en frukt?|Stol|Eple
Hva er IKKE et dyr?|Buss|Hest
Hva er IKKE en farge?|Torsdag|Grønn
Hva er IKKE en ukedag?|Juni|Onsdag
Hva er IKKE en måned?|Tirsdag|August
Hva er IKKE et tall?|Banan|Åtte
Hva er IKKE en by i Norge?|Paris|Tromsø
Hva er IKKE et land?|London|Frankrike
Hva er IKKE et klesplagg?|Gaffel|Genser
Hva er IKKE et instrument?|Pute|Gitar
Hva er IKKE et kjøretøy?|Lampe|Traktor
Hva er IKKE en fugl?|Hund|Måke
Hva er IKKE en fisk?|Rev|Torsk
Hva er IKKE en kroppsdel?|Dørmatte|Albue
Hva er IKKE et møbel?|Pannekake|Sofa
Hva er IKKE en grønnsak?|Sykkel|Brokkoli
Hva er IKKE en idrett?|Lunsj|Håndball
Hva er IKKE varmt?|Snøball|Bål
Hva er IKKE kaldt?|Kokende vann|Iskrem
Hva er IKKE søtt?|Salt|Sjokolade
Hva er IKKE rundt?|Terning|Ball
Hva er IKKE levende?|Mur|Katt
Hva er IKKE gult?|Blåbær|Sitron
Hva er IKKE rødt?|Agurk|Jordbær
Hva er IKKE hvitt?|Kull|Melk
Hva er IKKE vått?|Tørr sand|Regn
Hva er IKKE mykt?|Murstein|Pute
Hva er IKKE tungt?|Fjær|Lastebil
Hva er IKKE raskt?|Snegle|Racerbil
Hva kan IKKE fly?|Ku|Spurv
Hva kan IKKE svømme?|Sofa|Laks
Hva kan du IKKE spise?|Stein|Vaffel
Hva kan du IKKE drikke?|Sand|Saft
Hva har IKKE hjul?|Robåt|Bil
Hva har IKKE bein?|Slange|Hest
Hva har IKKE vinger?|Gris|Ørn
Hva har IKKE pels?|Frosk|Bjørn
Hva bruker du IKKE om vinteren?|Badeshorts|Votter
Hva bruker du IKKE på stranda?|Skistøvler|Badetøy
Hvem er IKKE en av nevøene til Donald?|Langbein|Ole
Hva hører IKKE hjemme på en pizza?|Tannkrem|Ost
Hva er IKKE en bokstav?|7|B
Hva er IKKE et partall?|3|4
Hva er IKKE et oddetall?|8|5
Hva er IKKE mer enn ti?|Ni|Tolv
Hvilket tall er IKKE størst, 2 eller 20?|2|20
Hvem er IKKE voksen?|Babyen|Bestefar
Hvilken årstid er IKKE varm i Norge?|Vinter|Sommer
Riktig eller feil: Snø er kaldt.|Riktig|Feil
Riktig eller feil: Bål er kaldt.|Feil|Riktig
Riktig eller feil: To pluss to er fire.|Riktig|Feil
Riktig eller feil: To pluss to er fem.|Feil|Riktig
Riktig eller feil: Hunder kan bjeffe.|Riktig|Feil
Riktig eller feil: Katter kan bjeffe.|Feil|Riktig
Riktig eller feil: Oslo ligger i Norge.|Riktig|Feil
Riktig eller feil: Paris ligger i Norge.|Feil|Riktig
Riktig eller feil: Sitroner er sure.|Riktig|Feil
Riktig eller feil: Sitroner er blå.|Feil|Riktig
Riktig eller feil: Fisk har finner.|Riktig|Feil
Riktig eller feil: Hester har finner.|Feil|Riktig
Riktig eller feil: En uke har sju dager.|Riktig|Feil
Riktig eller feil: En uke har ni dager.|Feil|Riktig
Riktig eller feil: Sola er varm.|Riktig|Feil
Riktig eller feil: Sola er firkantet.|Feil|Riktig
Riktig eller feil: Mandag er en ukedag.|Riktig|Feil
Riktig eller feil: Mandag er en måned.|Feil|Riktig
Riktig eller feil: Vann er vått.|Riktig|Feil
Riktig eller feil: Vann er tørt.|Feil|Riktig
Riktig eller feil: Epler er frukt.|Riktig|Feil
Riktig eller feil: Epler er dyr med pels.|Feil|Riktig
Riktig eller feil: Elefanter er store.|Riktig|Feil
Riktig eller feil: Elefanter kan fly.|Feil|Riktig
Riktig eller feil: Vi feirer 17. mai i mai.|Riktig|Feil
Riktig eller feil: Vi feirer julaften i juni.|Feil|Riktig
Riktig eller feil: Riktig er det motsatte av feil.|Riktig|Feil
Riktig eller feil: Riktig betyr det samme som feil.|Feil|Riktig
Riktig eller feil: Snø er IKKE varmt.|Riktig|Feil
Riktig eller feil: En ku er IKKE et dyr.|Feil|Riktig
Riktig eller feil: En bil er IKKE en frukt.|Riktig|Feil
Riktig eller feil: Gress er IKKE grønt om sommeren.|Feil|Riktig
Riktig eller feil: Griser kan IKKE fly.|Riktig|Feil
Riktig eller feil: Fugler har IKKE vinger.|Feil|Riktig
Riktig eller feil: Tre er mer enn to.|Riktig|Feil
Riktig eller feil: Tre er mer enn ti.|Feil|Riktig
Riktig eller feil: En sirkel er rund.|Riktig|Feil
Riktig eller feil: En sirkel har fire hjørner.|Feil|Riktig
Riktig eller feil: Bestemor er eldre enn mamma.|Riktig|Feil
Stemmer det at is er kaldt?|Ja|Nei
Stemmer det at is er kokende varmt?|Nei|Ja
Stemmer det at snø IKKE er svart?|Ja|Nei
Stemmer det at en fisk IKKE kan svømme?|Nei|Ja
Stemmer det at en stein IKKE kan snakke?|Ja|Nei
Stemmer det at sola IKKE er varm?|Nei|Ja
Stemmer det at ja er det motsatte av nei?|Ja|Nei
Stemmer det at ja og nei betyr det samme?|Nei|Ja
Er det feil at 1 + 1 er 3?|Ja|Nei
Er det feil at 1 + 1 er 2?|Nei|Ja
Er det feil å si at en hund er en fugl?|Ja|Nei
Er det feil å si at en hund er et dyr?|Nei|Ja
Er det riktig at en banan er blå inni?|Nei|Ja
Er det riktig at en banan er gul utenpå når den er moden?|Ja|Nei
Er det mulig å spise suppe med skje?|Ja|Nei
Er det umulig å spise suppe med skje?|Nei|Ja
Er det motsatte av feil riktig?|Ja|Nei
Hva er det motsatte av riktig?|Feil|Riktig
Hva er det motsatte av feil?|Riktig|Feil
Hva er det motsatte av nei?|Ja|Nei
Hva er det motsatte av av?|På|Av
Hva er det motsatte av inn?|Ut|Inn
Hva er det motsatte av først?|Sist|Først
Hva er det motsatte av svart?|Hvitt|Svart
Hva er det motsatte av tung?|Lett|Tung
Hva er det motsatte av åpen?|Lukket|Åpen
Hva er det motsatte av høyt?|Lavt|Høyt
Hva er det motsatte av gammel?|Ung|Gammel
Hva er det motsatte av glad?|Trist|Glad
Hva er det motsatte av natt?|Dag|Natt
Hva er det motsatte av det motsatte av varm?|Varm|Kald
Hvilken hånd er IKKE den venstre?|Høyre|Venstre
Hvilken hånd er IKKE den høyre?|Venstre|Høyre
Hva er minst varmt, is eller te?|Is|Te
Hva er minst stort, mus eller hval?|Mus|Hval
Hva er minst raskt, fly eller sykkel?|Sykkel|Fly

[lur]
Hva drikker en voksen ku?|Vann|Melk
Hva veier mest, ett kilo fjær eller ett kilo bly?|De veier like mye|Blyet
Hvor mange måneder har 28 dager?|Alle|Én
Hvilken farge har den svarte boksen i et fly?|Oransje|Svart
Du løper forbi nummer to i et løp. Hvilken plass har du nå?|Andreplass|Førsteplass
En bonde har 17 sauer. Alle unntatt 9 rømmer. Hvor mange er igjen?|9|8
Lises mamma har tre barn: Ole, Dole og …? Hva heter den siste?|Lise|Doffen
Karis pappa har tre døtre: Vår, Sommer og …? Hva heter den siste?|Kari|Høst
Hvor mange dyr av hvert slag tok Moses med i arken?|Ingen|To
En hane legger egg på mønet. Hvilken side ruller egget ned?|Haner legger ikke egg|Høyre side
Et elektrisk tog kjører nordover. Hvilken vei går røyken?|Det er ingen røyk|Sørover
Hvor mye jord er det i et hull på én kubikkmeter?|Ingenting|Én kubikkmeter
Det ligger tre epler på bordet. Du tar to. Hvor mange har du tatt?|To|Ett
Du kjører en buss med ti passasjerer. Hvem er sjåføren?|Du|En av passasjerene
Du har én fyrstikk og skal tenne lampe, ovn og lys. Hva tenner du først?|Fyrstikken|Lampen
Hvilket ord uttales feil av alle?|Feil|Riktig
Hva blir større jo mer du tar bort av det?|Et hull|En kake
Hva blir våtere jo mer det tørker?|Et håndkle|En hårføner
Hva har tenner, men kan ikke bite?|En kam|En hai
Hva har hals, men ikke hode?|En flaske|En giraff
Hva har nål, men kan ikke sy?|Et kompass|En skredder
Hva har fire bein, men kan ikke gå?|Et bord|En hund
Hva har øyne, men kan ikke se?|En potet|En ugle
Hva har blader, men er ikke et tre?|En bok|En eik
Hva har ører, men kan ikke høre?|En gryte|En hare
Hva har krone, men er ikke konge?|Et tre|Kong Harald
Hva har tunge, men kan ikke snakke?|En sko|En lærer
Hva har munning, men ikke munn?|En elv|En frosk
Hva har rygg, men ikke mage?|En stol|En katt
Hva har fingre, men er ikke levende?|En hanske|En ape
Hva kan du få, men ikke kaste tilbake?|Forkjølelse|En ball
Hva er fullt av hull, men holder på vann?|En svamp|En bøtte
Hva går hele dagen uten å flytte seg?|Klokka|Postbudet
Hvor mange bokstaver er det i ordet «fem»?|Tre|Fem
Hvor mange bokstaver er det i ordet «ti»?|To|Ti
Hvor mange bokstaver er det i ordet «seks»?|Fire|Seks
Hvor mange bokstaver er det i ordet «sju»?|Tre|Sju
Hvor mange bokstaver er det i ordet «åtte»?|Fire|Åtte
Hvor mange bokstaver er det i ordet «hundre»?|Seks|Hundre
Hvor mange bokstaver er det i ordet «tusen»?|Fem|Tusen
Hvor mange bokstaver er det i ordet «ni»?|To|Ni
Hvilken bokstav begynner ordet «slutt» med?|S|B
Hvilken bokstav slutter ordet «start» med?|T|S
Hvilken måned har færrest bokstaver?|Mai|Februar
Hvilken måned har færrest dager?|Februar|Mai
Hva blir «Anna» baklengs?|Anna|Nana
Hva blir «Otto» baklengs?|Otto|Toto
Hva blir «rør» baklengs?|Rør|Ørr
Hva blir «lag» baklengs?|Gal|Lag
Hva blir «nes» baklengs?|Sen|Nes
Hva blir «sol» baklengs?|Los|Sol
Hvilket ord er lengst, «maur» eller «elefant»?|Elefant|Maur
Hvilket ord er lengst, «tog» eller «sykkel»?|Sykkel|Tog
Hvilket ord er kortest, «hval» eller «sommerfugl»?|Hval|Sommerfugl
Hva er 30 delt på en halv?|60|15
Hva er 10 delt på en halv?|20|5
Hva er 2 + 2 × 2?|6|8
Hva er 10 − 2 × 3?|4|24
Hva er 1 + 1 × 0?|1|0
Hva er 5 × 0?|0|5
Hva er 1000 × 0?|0|1000
Hva er 1 × 1?|1|2
Hva er 100 delt på 100?|1|0
Hva er 0,5 + 0,5?|1|0,10
Hva er størst, 0,5 eller 0,25?|0,5|0,25
Hva er størst, en halv eller en tredel?|En halv|En tredel
Hva er størst, en firedel eller en tredel?|En tredel|En firedel
Hva er 11 × 11?|121|111
Hva er 99 + 2?|101|100
Hva er 50 prosent av 50?|25|50
Hva er 7 × 8?|56|54
Hva er 6 × 9?|54|56
Hvor mange minutter er en halv time?|30|50
Hvor mange minutter er et kvarter?|15|25
Hvor mange minutter er halvannen time?|90|150
Hvor mange minutter er to og en halv time?|150|250
Hva viser en digital klokke når den er halv fire?|3:30|4:30
Hva viser en digital klokke når den er halv ti?|9:30|10:30
Hva viser en digital klokke når den er halv tolv?|11:30|12:30
Hva viser en digital klokke når den er kvart på sju?|6:45|7:15
Hvor mange sekunder er to minutter?|120|200
Hvor mange timer er to døgn?|48|24
Hvor mange er et dusin?|12|10
Hvor mange er to dusin?|24|20
Hvor mange er et snes?|20|10
Hvor mange sideflater har en terning?|6|4
Hvor mange hjørner har en terning?|8|6
Hva blir summen av motsatte sider på en vanlig terning?|7|6
Hvor mange dager har et skuddår?|366|365
Hvor mange dager har april?|30|31
Hvor mange dager har juli?|31|30
Hvor mange dager har august?|31|30
Hvor mange dager har november?|30|31
Hvor mange år er et århundre?|100|1000
Hvilket århundre er 1900-tallet?|Det 20.|Det 19.
Hvor mange nuller har en million?|Seks|Ni
Hvor mange meter er en kilometer?|1000|100
Hvor mange gram er et halvt kilo?|500|50
Hvor mange desiliter er en liter?|10|100
Hvor mange centimeter er en halv meter?|50|500
Hvor mange kilometer er en norsk mil?|10|1
Hva er hovedstaden i Australia?|Canberra|Sydney
Hva er hovedstaden i Tyrkia?|Ankara|Istanbul
Hva er hovedstaden i Canada?|Ottawa|Toronto
Hva er hovedstaden i Brasil?|Brasília|Rio de Janeiro
Hva er hovedstaden i USA?|Washington|New York
Hva er hovedstaden i New Zealand?|Wellington|Auckland
Hva er hovedstaden i Marokko?|Rabat|Casablanca
Hva er hovedstaden i India?|New Delhi|Mumbai
Hva er hovedstaden i Kina?|Beijing|Shanghai
Hva er hovedstaden i Vietnam?|Hanoi|Ho Chi Minh-byen
Hva er hovedstaden i Skottland?|Edinburgh|Glasgow
Hva er hovedstaden i Finland?|Helsinki|Stockholm
Hva er hovedstaden i Island?|Reykjavik|Tórshavn
Hvilket land er størst?|Russland|Kina
Hvilket land er minst?|Vatikanstaten|Monaco
Hvilket hav er størst?|Stillehavet|Atlanterhavet
Hvilket land er størst, Sverige eller Norge?|Sverige|Norge
Hva ligger lengst nord, Oslo eller Stockholm?|Oslo|Stockholm
Hva ligger lengst nord, Bodø eller Tromsø?|Tromsø|Bodø
Hvilket land hører Grønland til?|Danmark|Island
Hvilken verdensdel ligger Egypt i?|Afrika|Europa
Hvor lever ville tigre?|Asia|Afrika
Hvor ble pizza Hawaii funnet på?|Canada|Hawaii
Hvilken by er wienerbrød oppkalt etter?|Wien|København
Hvor kommer marsvin opprinnelig fra?|Sør-Amerika|Mars
Hvilket land er sushi mest kjent fra?|Japan|Kina
Hvilket land ga Frihetsgudinnen til USA?|Frankrike|England
Hvor bor det pingviner i naturen?|Antarktis|Arktis
Er en hval en fisk?|Nei|Ja
Er en delfin et pattedyr?|Ja|Nei
Er en hai en fisk?|Ja|Nei
Er en spekkhogger en slags delfin?|Ja|Nei
Er en edderkopp et insekt?|Nei|Ja
Er en flaggermus en fugl?|Nei|Ja
Er en pingvin en fugl?|Ja|Nei
Kan en struts fly?|Nei|Ja
Er et marsvin en gris?|Nei|Ja
Er et pinnsvin en gris?|Nei|Ja
Er en sjøhest en hest?|Nei|Ja
Er en sjøhest en fisk?|Ja|Nei
Er en sjøstjerne en fisk?|Nei|Ja
Er en flodhest en hest?|Nei|Ja
Er en koala en bjørn?|Nei|Ja
Er en kjempepanda en bjørn?|Ja|Nei
Er en stålorm en slange?|Nei|Ja
Er en meitemark en slange?|Nei|Ja
Er flaggermus helt blinde?|Nei|Ja
Er en tomat en frukt for en botaniker?|Ja|Nei
Er en agurk en frukt for en botaniker?|Ja|Nei
Er en banan et bær for en botaniker?|Ja|Nei
Er et jordbær et ekte bær for en botaniker?|Nei|Ja
Er en peanøtt en ekte nøtt for en botaniker?|Nei|Ja
Hva er en ørekyt?|En fisk|En fugl
Hva er en skrubb?|En fisk|En fugl
Hvor mange bein har et insekt?|Seks|Åtte
Hvor mange bein har en edderkopp?|Åtte|Seks
Hvor mange hjerter har en blekksprut?|Tre|Ett
Hvor mange armer har en vanlig sjøstjerne?|Fem|Seks
Hvilket dyr er størst i verden?|Blåhval|Elefant
Hvilket landdyr er raskest?|Gepard|Løve
Hva har en kamel mest av i pukkelen?|Fett|Vann
Hvor mange pukler har en dromedar?|Én|To
Hvem ruger på egget hos keiserpingvinen?|Faren|Moren
Hvem føder ungene hos sjøhestene?|Hannen|Hunnen
Hva heter en hannsau?|Vær|Bukk
Hva heter en hanngeit?|Bukk|Vær
Hvilken planet er varmest?|Venus|Merkur
Hvilken planet er nærmest sola?|Merkur|Venus
Hvilken planet er størst?|Jupiter|Saturn
Hvilken planet kalles den røde planeten?|Mars|Venus
Går sola rundt jorda?|Nei|Ja
Lager månen sitt eget lys?|Nei|Ja
Hva er raskest, lys eller lyd?|Lys|Lyd
Hva kommer først, lynet eller tordenlyden?|Lynet|Tordenlyden
Flyter is i vann?|Ja|Nei
Er isfjell laget av saltvann?|Nei|Ja
Hvor er det meste av et isfjell?|Under vann|Over vann
Ved hvor mange grader fryser vann?|0|10
Ved hvor mange grader koker vann ved havet?|100|50
Hvilken finger er lengst hos de fleste?|Langfingeren|Pekefingeren
Hvor mange melketenner får et barn?|20|32
Hvor mange strenger har en vanlig fiolin?|Fire|Seks
Hvor mange strenger har en vanlig gitar?|Seks|Fire
Hvor mange felter har et sjakkbrett?|64|100
Hvor mange kort er det i en kortstokk uten jokere?|52|54
Hvor mange ringer er det i OL-symbolet?|Fem|Seks
Hvor mange spillere har et håndballag på banen?|Sju|Elleve
Hvor mange spillere har et basketlag på banen?|Fem|Sju
Hvor mange farger har det svenske flagget?|To|Tre
Hvilken farge har korset i det danske flagget?|Hvitt|Rødt
Hvilken farge har korset i det svenske flagget?|Gult|Blått
Hvilken farge har korset i det finske flagget?|Blått|Hvitt
Hvilken farge er ytterst i regnbuen?|Rød|Fiolett
Hvilken farge blir rødt og gult?|Oransje|Grønn
Hvilken farge blir rødt og blått?|Lilla|Grønn
Hvilket år fikk Norge sin egen grunnlov?|1814|1905
Hvilket år gikk Norge ut av unionen med Sverige?|1905|1814
Hvem kom først til Sørpolen?|Roald Amundsen|Fridtjof Nansen
Hvem malte «Skrik»?|Edvard Munch|Vincent van Gogh
Hvem skrev «Peer Gynt»?|Henrik Ibsen|Edvard Grieg
Hvem laget musikken til «Peer Gynt»?|Edvard Grieg|Henrik Ibsen
Hvem skrev «Folk og røvere i Kardemomme by»?|Thorbjørn Egner|Astrid Lindgren
Hvem skrev om Pippi Langstrømpe?|Astrid Lindgren|Thorbjørn Egner
Hvilket land er LEGO fra?|Danmark|Tyskland
Hvilket land er IKEA fra?|Sverige|Danmark
Hva heter snømannen i «Frost»?|Olaf|Sven
Hva heter reinsdyret i «Frost»?|Sven|Olaf
Hvem av søstrene i «Frost» har isende krefter?|Elsa|Anna
Hva lages rosiner av?|Druer|Plommer
Hva lages svisker av?|Plommer|Druer
Hva lages chips av?|Poteter|Mais
Hva lages popkorn av?|Mais|Poteter
Hva lages hummus av?|Kikerter|Linser
Hva er lengst, en engelsk mil eller en norsk mil?|En norsk mil|En engelsk mil
Si «gaffel» fem ganger. Hva spiser du suppe med?|Skje|Gaffel
Si «topp» fem ganger. Hva gjør du på grønt lys?|Kjører|Stopper
Si «hvit» fem ganger. Hvilken farge har kull?|Svart|Hvitt
Si «ni» fem ganger. Hva kommer etter ni?|Ti|Ni
`;

let type;
module.exports = TEXT.trim().split('\n').filter(Boolean).flatMap(line => {
  if (line.startsWith('[')) { type = line.slice(1, -1); return []; }
  const [q, right, wrong] = line.split('|');
  return { q, right, wrong, type };
});
