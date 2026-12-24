// Ett spørsmål per linje: spørsmål | riktig svar | feil svar | kategori
// Kategorier: dyr, mat, tall, verden, natur, ord og hverdag.
// Hold svarene korte og familievennlige, og sørg for at det riktige er utvetydig.
//
// [refleks] Så opplagt at fingeren går til det riktige svaret av seg selv.
// [vri]     Nektinger og svar som «Riktig», «Feil», «Ja» og «Nei», så hodet går i knute.
// [lur]     Det gale svaret virker riktig. Brukes mest når man skal svare riktig.
const TEXT = `
[refleks]
Hva sier kua?|Mø|Voff|dyr
Hvilken farge har snø?|Hvit|Svart|natur
Hvor bor fisken?|I vannet|I treet|dyr
Hva er 2 + 2?|4|5|tall
Hva er størst?|Elefant|Mus|dyr
Kan griser fly?|Nei|Ja|dyr
Hva heter hovedstaden i Norge?|Oslo|Bergen|verden
Hvilken farge har en moden banan?|Gul|Blå|mat
Når står sola opp?|Om morgenen|Om kvelden|natur
Hva bruker du på føttene?|Sko|Votter|hverdag
Hvor mange bein har en hund?|Fire|Seks|dyr
Hva er kaldest?|Is|Kaffe|mat
Hvilken dag kommer etter mandag?|Tirsdag|Søndag|tall
Hva er tyngst?|En bil|En fjær|hverdag
Hva legger høna?|Egg|Ull|dyr
Hvor mange hjul har en vanlig sykkel?|To|Fem|hverdag
Hva bruker du for å se?|Øynene|Knærne|hverdag
Hva er raskest?|Et fly|En snegle|hverdag
Hvilken årstid er kaldest?|Vinter|Sommer|natur
Hva gjør du i en seng?|Sover|Svømmer|hverdag
Hvor mange fingre er det på to hender?|Ti|Sju|tall
Hva sier katten?|Mjau|Bæ|dyr
Kan du puste under vann uten utstyr?|Nei|Ja|natur
Hva er høyest?|Et fjell|En stol|natur
Når er det julaften?|24. desember|17. mai|hverdag
Når er Norges nasjonaldag?|17. mai|1. april|hverdag
Hva spiser en kanin?|Gulrot|Biff|dyr
Hva bruker du når det regner?|Paraply|Solbriller|hverdag
Hvor mange minutter er en time?|60|100|tall
Hvilket dyr har snabel?|Elefant|Hest|dyr
Hva er 10 minus 1?|9|11|tall
Hva er hovedstaden i Sverige?|Stockholm|København|verden
Hva er hovedstaden i Danmark?|København|Helsinki|verden
Hvilken farge har gresset?|Grønt|Lilla|natur
Hva spiller en fotballspiller med?|Ball|Puck|hverdag
Hva er en fiolin?|Et instrument|En suppe|hverdag
Hvor tar du på deg en lue?|På hodet|På foten|hverdag
Hva kommer ut av springen?|Vann|Sand|hverdag
Hva lager bier?|Honning|Ketchup|dyr
Hva er tre ganger tre?|9|6|tall
Hvilken bokstav er først i alfabetet?|A|Å|ord
Hvilken bokstav er sist i det norske alfabetet?|Å|Z|ord
Hva er en laks?|En fisk|En fugl|dyr
Hvor mange dager har en uke?|7|8|tall
Hva er varmest?|Sola|Månen|natur
Går en skilpadde saktere enn en gepard?|Ja|Nei|dyr
Hva bruker du for å klippe papir?|Saks|Skje|hverdag
Hva bruker du for å spise suppe?|Skje|Kniv|mat
Har en slange bein?|Nei|Ja|dyr
Har en edderkopp åtte bein?|Ja|Nei|dyr
Hva har en fugl?|Vinger|Finner|dyr
Hvilken farge blir blått og gult?|Grønt|Rødt|hverdag
Hvilken farge blir rødt og hvitt?|Rosa|Brunt|hverdag
Hva er minst?|En maur|En ku|dyr
Hvor kjører et tog?|På skinner|På vann|hverdag
Hvor seiler en båt?|På vann|På skinner|hverdag
Er en stol levende?|Nei|Ja|hverdag
Hva gjør du med en bok?|Leser den|Drikker den|hverdag
Hvem reparerer tenner?|Tannlege|Rørlegger|hverdag
Hvem slukker branner?|Brannvesenet|Biblioteket|hverdag
Hvem baker brød?|Baker|Pilot|mat
Hvem flyr et fly?|Pilot|Frisør|hverdag
Hvem klipper hår?|Frisør|Baker|hverdag
Hva slags form har en ball?|Rund|Firkantet|tall
Hvor mange kanter har en trekant?|Tre|Fire|tall
Hva er halvparten av 10?|5|20|tall
Hva er det dobbelte av 4?|8|2|tall
Hva er det motsatte av stor?|Liten|Svær|ord
Hva er det motsatte av våt?|Tørr|Klissvåt|ord
Hva er det motsatte av venstre?|Høyre|Bak|ord
Hvilket kjøretøy har vinger?|Fly|Buss|hverdag
Hva vokser på epletrær?|Epler|Poteter|mat
Hvor vokser poteter?|I jorda|På trær|mat
Hva får du ull av?|Sau|Fisk|dyr
Hva får du melk fra?|Ku|Høne|dyr
Hva bruker du på ski?|Staver|Årer|hverdag
Hva bruker du for å ro?|Årer|Staver|hverdag
Hvilket land er formet som en støvel?|Italia|Sveits|verden
Hvor står Eiffeltårnet?|Paris|Trondheim|verden
Hva snakker de fleste i Spania?|Spansk|Finsk|verden
Hva er is laget av?|Vann|Glass|natur
Hva skjer med is i sola?|Den smelter|Den vokser|natur
Hva stopper du for i trafikken?|Rødt lys|Grønt lys|hverdag
Hva gjør du på grønt lys?|Kjører|Stopper|hverdag
Hva pusser du tennene med?|Tannbørste|Kost|hverdag
Hva henger du klær i?|Skap|Kjøleskap|hverdag
Hvor er melka kaldest?|I kjøleskapet|I ovnen|mat
Hvor steker du pizza?|I ovnen|I fryseren|mat
Hva kommer først, frokost eller middag?|Frokost|Middag|mat
Hvem er eldst, bestemor eller barnebarnet?|Bestemor|Barnebarnet|hverdag
Hvor mange øyne har en katt?|To|Tre|dyr
Kan en stein svømme?|Nei|Ja|natur
Har en giraff lang hals?|Ja|Nei|dyr
Hvilket dyr har striper?|Sebra|Isbjørn|dyr
Hvilken farge har en isbjørn?|Hvit|Grønn|dyr
Hva hopper lengst?|Kenguru|Skilpadde|dyr
Hva veier mest?|1 tonn|1 gram|hverdag
Må du svare nå?|Ja|Nei|ord
Hva sier hunden?|Voff|Mjau|dyr
Hva sier sauen?|Bæ|Mø|dyr
Hva sier grisen?|Nøff|Kvakk|dyr
Hva sier anda?|Kvakk|Nøff|dyr
Hvilken farge har en brannbil i Norge?|Rød|Rosa|hverdag
Hvilken farge har en appelsin?|Oransje|Blå|mat
Hvilken farge har en agurk?|Grønn|Rød|mat
Hvilke farger har det norske flagget?|Rødt, hvitt og blått|Gult, grønt og svart|verden
Hvilken farge har Pippis hår?|Rødt|Svart|hverdag
Hvor mange øyne har du?|To|Fire|hverdag
Hvor mange neser har du?|Én|To|hverdag
Hvor sitter tærne?|På føttene|På hendene|hverdag
Hva hører du med?|Ørene|Albuene|hverdag
Hva lukter du med?|Nesa|Knærne|hverdag
Hva kommer etter tre?|Fire|To|tall
Hva kommer før ti?|Ni|Elleve|tall
Hva er 5 + 5?|10|55|tall
Hva er 3 + 4?|7|34|tall
Hva er 20 minus 10?|10|30|tall
Hvilken måned er julaften i?|Desember|Juli|tall
Hvilken måned kommer etter januar?|Februar|Mars|tall
Hvilken dag kommer etter søndag?|Mandag|Lørdag|tall
Hvilken årstid kommer etter vinteren?|Våren|Høsten|natur
Når faller bladene av trærne?|Om høsten|Om våren|natur
Hva lager du av snø?|Snømann|Sandslott|natur
Hva lager du på stranda?|Sandslott|Snømann|natur
Hva spiser vi til frokost?|Brødskive|Tannkrem|mat
Hva har du på brødskiva?|Syltetøy|Såpe|mat
Hva vasker du hendene med?|Såpe|Syltetøy|hverdag
Hva blåser du ut på bursdagen?|Lys|Lamper|hverdag
Hva sparker du i fotball?|Ballen|Dommeren|hverdag
Hvor mange spillere har et fotballag på banen?|11|3|hverdag
Hva bruker keeperen på hendene?|Hansker|Sokker|hverdag
Hva har en snekker i verktøykassa?|Hammer|Badeand|hverdag
Hva bor en fugl i?|Reir|Akvarium|dyr
Hva bor en gullfisk i?|Akvarium|Reir|dyr
Hva heter babyen til en ku?|Kalv|Kylling|dyr
Hva heter babyen til en høne?|Kylling|Kalv|dyr
Hva heter babyen til en hund?|Valp|Føll|dyr
Hva heter babyen til en hest?|Føll|Valp|dyr
Hva heter babyen til en sau?|Lam|Kje|dyr
Hva bruker du i håret?|Sjampo|Ketchup|hverdag
Hva har du på pølsa?|Ketchup|Sjampo|mat
Hva åpner du en dør med?|Nøkkel|Agurk|hverdag
Hva tar bilder?|Kamera|Støvsuger|hverdag
Hva suger opp støv?|Støvsuger|Kamera|hverdag
Hvor låner du bøker?|Biblioteket|Bakeriet|hverdag
Hvor kjøper du boller?|Bakeriet|Biblioteket|mat
Hvor ser du film på stort lerret?|Kino|Tannlegen|hverdag
Hvem bor i ørkenen?|Kamel|Isbjørn|dyr
Hvilket dyr bærer ungen i pungen?|Kenguru|Krokodille|dyr
Hva spinner nett?|Edderkopp|Ekorn|dyr
Hva samler nøtter?|Ekorn|Edderkopp|dyr
Hva heter Mikke Mus' kjæreste?|Minni|Dolly|hverdag
Hva heter Donald Ducks onkel?|Skrue|Langbein|hverdag
Hva har Karius og Baktus gjort i tennene?|Laget hull|Pusset dem|hverdag
Hvor bor Kaptein Sabeltann?|Abra Havn|Kardemomme by|hverdag
Hvor bor Kasper, Jesper og Jonatan?|Kardemomme by|Abra Havn|hverdag
Hva er dagen før lørdag?|Fredag|Søndag|tall
Hva er sukker?|Søtt|Salt|mat

[vri]
Hva er IKKE en frukt?|Stol|Eple|mat
Hva er IKKE et dyr?|Buss|Hest|dyr
Hva er IKKE en farge?|Torsdag|Grønn|hverdag
Hva er IKKE en ukedag?|Juni|Onsdag|tall
Hva er IKKE en måned?|Tirsdag|August|tall
Hva er IKKE et tall?|Banan|Åtte|tall
Hva er IKKE en by i Norge?|Paris|Tromsø|verden
Hva er IKKE et land?|London|Frankrike|verden
Hva er IKKE et klesplagg?|Gaffel|Genser|hverdag
Hva er IKKE et instrument?|Pute|Gitar|hverdag
Hva er IKKE et kjøretøy?|Lampe|Traktor|hverdag
Hva er IKKE en fugl?|Hund|Måke|dyr
Hva er IKKE en fisk?|Rev|Torsk|dyr
Hva er IKKE en kroppsdel?|Dørmatte|Albue|hverdag
Hva er IKKE et møbel?|Pannekake|Sofa|hverdag
Hva er IKKE en grønnsak?|Sykkel|Brokkoli|mat
Hva er IKKE en idrett?|Lunsj|Håndball|hverdag
Hva er IKKE varmt?|Snøball|Bål|natur
Hva er IKKE kaldt?|Kokende vann|Iskrem|natur
Hva er IKKE søtt?|Salt|Sjokolade|mat
Hva er IKKE rundt?|Terning|Ball|hverdag
Hva er IKKE levende?|Mur|Katt|natur
Hva er IKKE gult?|Blåbær|Sitron|hverdag
Hva er IKKE rødt?|Agurk|Jordbær|hverdag
Hva er IKKE hvitt?|Kull|Melk|hverdag
Hva er IKKE vått?|Tørr sand|Regn|natur
Hva er IKKE mykt?|Murstein|Pute|hverdag
Hva er IKKE tungt?|Fjær|Lastebil|hverdag
Hva er IKKE raskt?|Snegle|Racerbil|hverdag
Hva kan IKKE fly?|Ku|Spurv|dyr
Hva kan IKKE svømme?|Sofa|Laks|dyr
Hva kan du IKKE spise?|Stein|Vaffel|mat
Hva kan du IKKE drikke?|Sand|Saft|mat
Hva har IKKE hjul?|Robåt|Bil|hverdag
Hva har IKKE bein?|Slange|Hest|dyr
Hva har IKKE vinger?|Gris|Ørn|dyr
Hva har IKKE pels?|Frosk|Bjørn|dyr
Hva bruker du IKKE om vinteren?|Badeshorts|Votter|hverdag
Hva bruker du IKKE på stranda?|Skistøvler|Badetøy|hverdag
Hvem er IKKE en av nevøene til Donald?|Langbein|Ole|hverdag
Hva hører IKKE hjemme på en pizza?|Tannkrem|Ost|mat
Hva er IKKE en bokstav?|7|B|ord
Hva er IKKE et partall?|3|4|tall
Hva er IKKE et oddetall?|8|5|tall
Hva er IKKE mer enn ti?|Ni|Tolv|tall
Hvilket tall er IKKE størst, 2 eller 20?|2|20|tall
Hvem er IKKE voksen?|Babyen|Bestefar|hverdag
Hvilken årstid er IKKE varm i Norge?|Vinter|Sommer|natur
Riktig eller feil: Snø er kaldt.|Riktig|Feil|natur
Riktig eller feil: Bål er kaldt.|Feil|Riktig|natur
Riktig eller feil: To pluss to er fire.|Riktig|Feil|tall
Riktig eller feil: To pluss to er fem.|Feil|Riktig|tall
Riktig eller feil: Hunder kan bjeffe.|Riktig|Feil|dyr
Riktig eller feil: Katter kan bjeffe.|Feil|Riktig|dyr
Riktig eller feil: Oslo ligger i Norge.|Riktig|Feil|verden
Riktig eller feil: Paris ligger i Norge.|Feil|Riktig|verden
Riktig eller feil: Sitroner er sure.|Riktig|Feil|mat
Riktig eller feil: Sitroner er blå.|Feil|Riktig|mat
Riktig eller feil: Fisk har finner.|Riktig|Feil|dyr
Riktig eller feil: Hester har finner.|Feil|Riktig|dyr
Riktig eller feil: En uke har sju dager.|Riktig|Feil|tall
Riktig eller feil: En uke har ni dager.|Feil|Riktig|tall
Riktig eller feil: Sola er varm.|Riktig|Feil|natur
Riktig eller feil: Sola er firkantet.|Feil|Riktig|natur
Riktig eller feil: Mandag er en ukedag.|Riktig|Feil|tall
Riktig eller feil: Mandag er en måned.|Feil|Riktig|tall
Riktig eller feil: Vann er vått.|Riktig|Feil|natur
Riktig eller feil: Vann er tørt.|Feil|Riktig|natur
Riktig eller feil: Epler er frukt.|Riktig|Feil|mat
Riktig eller feil: Epler er dyr med pels.|Feil|Riktig|mat
Riktig eller feil: Elefanter er store.|Riktig|Feil|dyr
Riktig eller feil: Elefanter kan fly.|Feil|Riktig|dyr
Riktig eller feil: Vi feirer 17. mai i mai.|Riktig|Feil|hverdag
Riktig eller feil: Vi feirer julaften i juni.|Feil|Riktig|hverdag
Riktig eller feil: Riktig er det motsatte av feil.|Riktig|Feil|ord
Riktig eller feil: Riktig betyr det samme som feil.|Feil|Riktig|ord
Riktig eller feil: Snø er IKKE varmt.|Riktig|Feil|natur
Riktig eller feil: En ku er IKKE et dyr.|Feil|Riktig|dyr
Riktig eller feil: En bil er IKKE en frukt.|Riktig|Feil|hverdag
Riktig eller feil: Gress er IKKE grønt om sommeren.|Feil|Riktig|natur
Riktig eller feil: Griser kan IKKE fly.|Riktig|Feil|dyr
Riktig eller feil: Fugler har IKKE vinger.|Feil|Riktig|dyr
Riktig eller feil: Tre er mer enn to.|Riktig|Feil|tall
Riktig eller feil: Tre er mer enn ti.|Feil|Riktig|tall
Riktig eller feil: En sirkel er rund.|Riktig|Feil|tall
Riktig eller feil: En sirkel har fire hjørner.|Feil|Riktig|tall
Riktig eller feil: Bestemor er eldre enn mamma.|Riktig|Feil|hverdag
Stemmer det at is er kaldt?|Ja|Nei|natur
Stemmer det at is er kokende varmt?|Nei|Ja|natur
Stemmer det at snø IKKE er svart?|Ja|Nei|natur
Stemmer det at en fisk IKKE kan svømme?|Nei|Ja|dyr
Stemmer det at en stein IKKE kan snakke?|Ja|Nei|natur
Stemmer det at sola IKKE er varm?|Nei|Ja|natur
Stemmer det at ja er det motsatte av nei?|Ja|Nei|ord
Stemmer det at ja og nei betyr det samme?|Nei|Ja|ord
Er det feil at 1 + 1 er 3?|Ja|Nei|tall
Er det feil at 1 + 1 er 2?|Nei|Ja|tall
Er det feil å si at en hund er en fugl?|Ja|Nei|dyr
Er det feil å si at en hund er et dyr?|Nei|Ja|dyr
Er det riktig at en banan er blå inni?|Nei|Ja|mat
Er det riktig at en banan er gul utenpå når den er moden?|Ja|Nei|mat
Er det mulig å spise suppe med skje?|Ja|Nei|mat
Er det umulig å spise suppe med skje?|Nei|Ja|mat
Er det motsatte av feil riktig?|Ja|Nei|ord
Hva er det motsatte av riktig?|Feil|Riktig|ord
Hva er det motsatte av feil?|Riktig|Feil|ord
Hva er det motsatte av nei?|Ja|Nei|ord
Hva er det motsatte av av?|På|Av|ord
Hva er det motsatte av inn?|Ut|Inn|ord
Hva er det motsatte av først?|Sist|Først|ord
Hva er det motsatte av svart?|Hvitt|Svart|ord
Hva er det motsatte av tung?|Lett|Tung|ord
Hva er det motsatte av åpen?|Lukket|Åpen|ord
Hva er det motsatte av høyt?|Lavt|Høyt|ord
Hva er det motsatte av gammel?|Ung|Gammel|ord
Hva er det motsatte av glad?|Trist|Glad|ord
Hva er det motsatte av natt?|Dag|Natt|ord
Hva er det motsatte av det motsatte av varm?|Varm|Kald|ord
Hvilken hånd er IKKE den venstre?|Høyre|Venstre|ord
Hvilken hånd er IKKE den høyre?|Venstre|Høyre|ord
Hva er minst varmt, is eller te?|Is|Te|mat
Hva er minst stort, mus eller hval?|Mus|Hval|dyr
Hva er minst raskt, fly eller sykkel?|Sykkel|Fly|hverdag

[lur]
Hva drikker en voksen ku?|Vann|Melk|dyr
Hva veier mest, ett kilo fjær eller ett kilo bly?|De veier like mye|Blyet|ord
Hvor mange måneder har 28 dager?|Alle|Én|tall
Hvilken farge har den svarte boksen i et fly?|Oransje|Svart|ord
Du løper forbi nummer to i et løp. Hvilken plass har du nå?|Andreplass|Førsteplass|ord
En bonde har 17 sauer. Alle unntatt 9 rømmer. Hvor mange er igjen?|9|8|ord
Lises mamma har tre barn: Ole, Dole og …? Hva heter den siste?|Lise|Doffen|ord
Karis pappa har tre døtre: Vår, Sommer og …? Hva heter den siste?|Kari|Høst|ord
Hvor mange dyr av hvert slag tok Moses med i arken?|Ingen|To|ord
En hane legger egg på mønet. Hvilken side ruller egget ned?|Haner legger ikke egg|Høyre side|ord
Et elektrisk tog kjører nordover. Hvilken vei går røyken?|Det er ingen røyk|Sørover|ord
Hvor mye jord er det i et hull på én kubikkmeter?|Ingenting|Én kubikkmeter|ord
Det ligger tre epler på bordet. Du tar to. Hvor mange har du tatt?|To|Ett|ord
Du kjører en buss med ti passasjerer. Hvem er sjåføren?|Du|En av passasjerene|ord
Du har én fyrstikk og skal tenne lampe, ovn og lys. Hva tenner du først?|Fyrstikken|Lampen|ord
Hvilket ord uttales feil av alle?|Feil|Riktig|ord
Hva blir større jo mer du tar bort av det?|Et hull|En kake|ord
Hva blir våtere jo mer det tørker?|Et håndkle|En hårføner|ord
Hva har tenner, men kan ikke bite?|En kam|En hai|ord
Hva har hals, men ikke hode?|En flaske|En giraff|ord
Hva har nål, men kan ikke sy?|Et kompass|En skredder|ord
Hva har fire bein, men kan ikke gå?|Et bord|En hund|ord
Hva har øyne, men kan ikke se?|En potet|En ugle|ord
Hva har blader, men er ikke et tre?|En bok|En eik|ord
Hva har ører, men kan ikke høre?|En gryte|En hare|ord
Hva har krone, men er ikke konge?|Et tre|Kong Harald|ord
Hva har tunge, men kan ikke snakke?|En sko|En lærer|ord
Hva har munning, men ikke munn?|En elv|En frosk|ord
Hva har rygg, men ikke mage?|En stol|En katt|ord
Hva har fingre, men er ikke levende?|En hanske|En ape|ord
Hva kan du få, men ikke kaste tilbake?|Forkjølelse|En ball|ord
Hva er fullt av hull, men holder på vann?|En svamp|En bøtte|ord
Hva går hele dagen uten å flytte seg?|Klokka|Postbudet|ord
Hvor mange bokstaver er det i ordet «fem»?|Tre|Fem|ord
Hvor mange bokstaver er det i ordet «ti»?|To|Ti|ord
Hvor mange bokstaver er det i ordet «seks»?|Fire|Seks|ord
Hvor mange bokstaver er det i ordet «sju»?|Tre|Sju|ord
Hvor mange bokstaver er det i ordet «åtte»?|Fire|Åtte|ord
Hvor mange bokstaver er det i ordet «hundre»?|Seks|Hundre|ord
Hvor mange bokstaver er det i ordet «tusen»?|Fem|Tusen|ord
Hvor mange bokstaver er det i ordet «ni»?|To|Ni|ord
Hvilken bokstav begynner ordet «slutt» med?|S|B|ord
Hvilken bokstav slutter ordet «start» med?|T|S|ord
Hvilken måned har færrest bokstaver?|Mai|Februar|ord
Hvilken måned har færrest dager?|Februar|Mai|tall
Hva blir «Anna» baklengs?|Anna|Nana|ord
Hva blir «Otto» baklengs?|Otto|Toto|ord
Hva blir «rør» baklengs?|Rør|Ørr|ord
Hva blir «lag» baklengs?|Gal|Lag|ord
Hva blir «nes» baklengs?|Sen|Nes|ord
Hva blir «sol» baklengs?|Los|Sol|ord
Hvilket ord er lengst, «maur» eller «elefant»?|Elefant|Maur|ord
Hvilket ord er lengst, «tog» eller «sykkel»?|Sykkel|Tog|ord
Hvilket ord er kortest, «hval» eller «sommerfugl»?|Hval|Sommerfugl|ord
Hva er 30 delt på en halv?|60|15|tall
Hva er 10 delt på en halv?|20|5|tall
Hva er 2 + 2 × 2?|6|8|tall
Hva er 10 − 2 × 3?|4|24|tall
Hva er 1 + 1 × 0?|1|0|tall
Hva er 5 × 0?|0|5|tall
Hva er 1000 × 0?|0|1000|tall
Hva er 1 × 1?|1|2|tall
Hva er 100 delt på 100?|1|0|tall
Hva er 0,5 + 0,5?|1|0,10|tall
Hva er størst, 0,5 eller 0,25?|0,5|0,25|tall
Hva er størst, en halv eller en tredel?|En halv|En tredel|tall
Hva er størst, en firedel eller en tredel?|En tredel|En firedel|tall
Hva er 11 × 11?|121|111|tall
Hva er 99 + 2?|101|100|tall
Hva er 50 prosent av 50?|25|50|tall
Hva er 7 × 8?|56|54|tall
Hva er 6 × 9?|54|56|tall
Hvor mange minutter er en halv time?|30|50|tall
Hvor mange minutter er et kvarter?|15|25|tall
Hvor mange minutter er halvannen time?|90|150|tall
Hvor mange minutter er to og en halv time?|150|250|tall
Hva viser en digital klokke når den er halv fire?|3:30|4:30|tall
Hva viser en digital klokke når den er halv ti?|9:30|10:30|tall
Hva viser en digital klokke når den er halv tolv?|11:30|12:30|tall
Hva viser en digital klokke når den er kvart på sju?|6:45|7:15|tall
Hvor mange sekunder er to minutter?|120|200|tall
Hvor mange timer er to døgn?|48|24|tall
Hvor mange er et dusin?|12|10|tall
Hvor mange er to dusin?|24|20|tall
Hvor mange er et snes?|20|10|tall
Hvor mange sideflater har en terning?|6|4|tall
Hvor mange hjørner har en terning?|8|6|tall
Hva blir summen av motsatte sider på en vanlig terning?|7|6|tall
Hvor mange dager har et skuddår?|366|365|tall
Hvor mange dager har april?|30|31|tall
Hvor mange dager har juli?|31|30|tall
Hvor mange dager har august?|31|30|tall
Hvor mange dager har november?|30|31|tall
Hvor mange år er et århundre?|100|1000|tall
Hvilket århundre er 1900-tallet?|Det 20.|Det 19.|tall
Hvor mange nuller har en million?|Seks|Ni|tall
Hvor mange meter er en kilometer?|1000|100|tall
Hvor mange gram er et halvt kilo?|500|50|tall
Hvor mange desiliter er en liter?|10|100|tall
Hvor mange centimeter er en halv meter?|50|500|tall
Hvor mange kilometer er en norsk mil?|10|1|tall
Hva er hovedstaden i Australia?|Canberra|Sydney|verden
Hva er hovedstaden i Tyrkia?|Ankara|Istanbul|verden
Hva er hovedstaden i Canada?|Ottawa|Toronto|verden
Hva er hovedstaden i Brasil?|Brasília|Rio de Janeiro|verden
Hva er hovedstaden i USA?|Washington|New York|verden
Hva er hovedstaden i New Zealand?|Wellington|Auckland|verden
Hva er hovedstaden i Marokko?|Rabat|Casablanca|verden
Hva er hovedstaden i India?|New Delhi|Mumbai|verden
Hva er hovedstaden i Kina?|Beijing|Shanghai|verden
Hva er hovedstaden i Vietnam?|Hanoi|Ho Chi Minh-byen|verden
Hva er hovedstaden i Skottland?|Edinburgh|Glasgow|verden
Hva er hovedstaden i Finland?|Helsinki|Stockholm|verden
Hva er hovedstaden i Island?|Reykjavik|Tórshavn|verden
Hvilket land er størst?|Russland|Kina|verden
Hvilket land er minst?|Vatikanstaten|Monaco|verden
Hvilket hav er størst?|Stillehavet|Atlanterhavet|verden
Hvilket land er størst, Sverige eller Norge?|Sverige|Norge|verden
Hva ligger lengst nord, Oslo eller Stockholm?|Oslo|Stockholm|verden
Hva ligger lengst nord, Bodø eller Tromsø?|Tromsø|Bodø|verden
Hvilket land hører Grønland til?|Danmark|Island|verden
Hvilken verdensdel ligger Egypt i?|Afrika|Europa|verden
Hvor lever ville tigre?|Asia|Afrika|dyr
Hvor ble pizza Hawaii funnet på?|Canada|Hawaii|mat
Hvilken by er wienerbrød oppkalt etter?|Wien|København|mat
Hvor kommer marsvin opprinnelig fra?|Sør-Amerika|Mars|dyr
Hvilket land er sushi mest kjent fra?|Japan|Kina|mat
Hvilket land ga Frihetsgudinnen til USA?|Frankrike|England|verden
Hvor bor det pingviner i naturen?|Antarktis|Arktis|dyr
Er en hval en fisk?|Nei|Ja|dyr
Er en delfin et pattedyr?|Ja|Nei|dyr
Er en hai en fisk?|Ja|Nei|dyr
Er en spekkhogger en slags delfin?|Ja|Nei|dyr
Er en edderkopp et insekt?|Nei|Ja|dyr
Er en flaggermus en fugl?|Nei|Ja|dyr
Er en pingvin en fugl?|Ja|Nei|dyr
Kan en struts fly?|Nei|Ja|dyr
Er et marsvin en gris?|Nei|Ja|dyr
Er et pinnsvin en gris?|Nei|Ja|dyr
Er en sjøhest en hest?|Nei|Ja|dyr
Er en sjøhest en fisk?|Ja|Nei|dyr
Er en sjøstjerne en fisk?|Nei|Ja|dyr
Er en flodhest en hest?|Nei|Ja|dyr
Er en koala en bjørn?|Nei|Ja|dyr
Er en kjempepanda en bjørn?|Ja|Nei|dyr
Er en stålorm en slange?|Nei|Ja|dyr
Er en meitemark en slange?|Nei|Ja|dyr
Er flaggermus helt blinde?|Nei|Ja|dyr
Er en tomat en frukt for en botaniker?|Ja|Nei|mat
Er en agurk en frukt for en botaniker?|Ja|Nei|mat
Er en banan et bær for en botaniker?|Ja|Nei|mat
Er et jordbær et ekte bær for en botaniker?|Nei|Ja|mat
Er en peanøtt en ekte nøtt for en botaniker?|Nei|Ja|mat
Hva er en ørekyt?|En fisk|En fugl|dyr
Hva er en skrubb?|En fisk|En fugl|dyr
Hvor mange bein har et insekt?|Seks|Åtte|dyr
Hvor mange bein har en edderkopp?|Åtte|Seks|dyr
Hvor mange hjerter har en blekksprut?|Tre|Ett|dyr
Hvor mange armer har en vanlig sjøstjerne?|Fem|Seks|dyr
Hvilket dyr er størst i verden?|Blåhval|Elefant|dyr
Hvilket landdyr er raskest?|Gepard|Løve|dyr
Hva har en kamel mest av i pukkelen?|Fett|Vann|dyr
Hvor mange pukler har en dromedar?|Én|To|dyr
Hvem ruger på egget hos keiserpingvinen?|Faren|Moren|dyr
Hvem føder ungene hos sjøhestene?|Hannen|Hunnen|dyr
Hva heter en hannsau?|Vær|Bukk|dyr
Hva heter en hanngeit?|Bukk|Vær|dyr
Hvilken planet er varmest?|Venus|Merkur|natur
Hvilken planet er nærmest sola?|Merkur|Venus|natur
Hvilken planet er størst?|Jupiter|Saturn|natur
Hvilken planet kalles den røde planeten?|Mars|Venus|natur
Går sola rundt jorda?|Nei|Ja|natur
Lager månen sitt eget lys?|Nei|Ja|natur
Hva er raskest, lys eller lyd?|Lys|Lyd|natur
Hva kommer først, lynet eller tordenlyden?|Lynet|Tordenlyden|natur
Flyter is i vann?|Ja|Nei|natur
Er isfjell laget av saltvann?|Nei|Ja|natur
Hvor er det meste av et isfjell?|Under vann|Over vann|natur
Ved hvor mange grader fryser vann?|0|10|natur
Ved hvor mange grader koker vann ved havet?|100|50|natur
Hvilken finger er lengst hos de fleste?|Langfingeren|Pekefingeren|hverdag
Hvor mange melketenner får et barn?|20|32|hverdag
Hvor mange strenger har en vanlig fiolin?|Fire|Seks|hverdag
Hvor mange strenger har en vanlig gitar?|Seks|Fire|hverdag
Hvor mange felter har et sjakkbrett?|64|100|hverdag
Hvor mange kort er det i en kortstokk uten jokere?|52|54|hverdag
Hvor mange ringer er det i OL-symbolet?|Fem|Seks|hverdag
Hvor mange spillere har et håndballag på banen?|Sju|Elleve|hverdag
Hvor mange spillere har et basketlag på banen?|Fem|Sju|hverdag
Hvor mange farger har det svenske flagget?|To|Tre|verden
Hvilken farge har korset i det danske flagget?|Hvitt|Rødt|verden
Hvilken farge har korset i det svenske flagget?|Gult|Blått|verden
Hvilken farge har korset i det finske flagget?|Blått|Hvitt|verden
Hvilken farge er ytterst i regnbuen?|Rød|Fiolett|natur
Hvilken farge blir rødt og gult?|Oransje|Grønn|hverdag
Hvilken farge blir rødt og blått?|Lilla|Grønn|hverdag
Hvilket år fikk Norge sin egen grunnlov?|1814|1905|verden
Hvilket år gikk Norge ut av unionen med Sverige?|1905|1814|verden
Hvem kom først til Sørpolen?|Roald Amundsen|Fridtjof Nansen|verden
Hvem malte «Skrik»?|Edvard Munch|Vincent van Gogh|hverdag
Hvem skrev «Peer Gynt»?|Henrik Ibsen|Edvard Grieg|hverdag
Hvem laget musikken til «Peer Gynt»?|Edvard Grieg|Henrik Ibsen|hverdag
Hvem skrev «Folk og røvere i Kardemomme by»?|Thorbjørn Egner|Astrid Lindgren|hverdag
Hvem skrev om Pippi Langstrømpe?|Astrid Lindgren|Thorbjørn Egner|hverdag
Hvilket land er LEGO fra?|Danmark|Tyskland|verden
Hvilket land er IKEA fra?|Sverige|Danmark|verden
Hva heter snømannen i «Frost»?|Olaf|Sven|hverdag
Hva heter reinsdyret i «Frost»?|Sven|Olaf|hverdag
Hvem av søstrene i «Frost» har isende krefter?|Elsa|Anna|hverdag
Hva lages rosiner av?|Druer|Plommer|mat
Hva lages svisker av?|Plommer|Druer|mat
Hva lages chips av?|Poteter|Mais|mat
Hva lages popkorn av?|Mais|Poteter|mat
Hva lages hummus av?|Kikerter|Linser|mat
Hva er lengst, en engelsk mil eller en norsk mil?|En norsk mil|En engelsk mil|verden
Si «gaffel» fem ganger. Hva spiser du suppe med?|Skje|Gaffel|mat
Si «topp» fem ganger. Hva gjør du på grønt lys?|Kjører|Stopper|ord
Si «hvit» fem ganger. Hvilken farge har kull?|Svart|Hvitt|ord
Si «ni» fem ganger. Hva kommer etter ni?|Ti|Ni|tall
`;

let type;
module.exports = TEXT.trim().split('\n').filter(Boolean).flatMap(line => {
  if (line.startsWith('[')) { type = line.slice(1, -1); return []; }
  const [q, right, wrong, cat] = line.split('|');
  return { q, right, wrong, cat, type };
});
