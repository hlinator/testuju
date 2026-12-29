import type { ActivityText } from "./types";

/** A translation: same as ActivityText, but itinerary is texts only (times come from English). */
export type ActivityTr = Omit<ActivityText, "itinerary"> & { itinerary: string[] };

/**
 * FI / DE translations keyed by slug. Missing entries fall back to English.
 * Written by the developer — have a native speaker review before launch (see README).
 */
export const activityTranslations: { fi: Record<string, ActivityTr>; de: Record<string, ActivityTr> } = {
  fi: {
    "snowshoe-forest-trail": {
      title: "Lumikenkäretki metsään",
      short: "Vaella hiljaisessa, lumen raskauttamassa kuusikossa Aavasaksan rinteillä — kokemusta ei tarvita.",
      long: [
        "Lumikengillä polvisyvä puuterilumi muuttuu leppoisaksi kävelyksi. Jätämme merkityt polut ja teemme omat jälkemme vanhan kuusikon läpi ylöspäin, missä ainoat äänet ovat oma hengitys ja lumen pehmeä narskunta.",
        "Opas lukee metsää kanssasi: jäniksen ja ketun jäljet, kuopan jossa metso nukkui, jäätyneet lähteet jotka eivät koskaan lakkaa kokonaan virtaamasta. Puolivälissä pysähdymme nuotiolle kuuman marjamehun ja Ylitorniolla leivottujen korvapuustien äärelle.",
        "Vauhti on tarkoituksella rauhallinen. Useimmat vieraamme eivät ole ennen käyttäneet lumikenkiä — kymmenen minuutin päästä kukaan ei enää muista sitä.",
      ],
      includes: ["Lumikengät ja sauvat", "Lämmin haalari ja kengät tarvittaessa", "Nuotioeväät ja kuumat juomat", "Paikallinen opas (EN/FI/DE)"],
      bring: ["Lämpimät kerrokset (villa on paras)", "Pipo ja lapaset", "Aurinkolasit kirkkaina päivinä"],
      itinerary: ["Tapaaminen Aavasaksan parkkipaikalla, varusteiden sovitus", "Metsään — ensimmäiset askeleet lumikengillä", "Nuotiotauko: kuumaa mehua ja pullaa", "Näköalapaikka Tornionlaakson ylle", "Takaisin lähtöpaikalla, lämpimänä ja mukavan väsyneenä"],
    },
    "northern-lights-hunt": {
      title: "Revontulijahti",
      short: "Seuraamme ennustetta pimeisiin, avariin paikkoihin Tornionjoen varrella ja odotamme taivaan liikahtavan.",
      long: [
        "Tarkkailemme revontuli- ja pilviennusteita koko iltapäivän ja ajamme sinne, missä taivas on kirkkain — jäätyneelle lahdelle, avoimelle suolle tai vaaran laelle joen yllä. Kauas valoista, oikeaan pimeyteen.",
        "Odotellessa opas neuvoo, miten revontulet saa kuvattua omalla puhelimella tai kameralla, ja kertoo vanhan tarinan tulikettusta, jonka häntä lennättää kipinöitä hangen yli.",
        "Revontulet ovat luontoa, eivät esitys, joten niitä emme voi luvata. Sen voimme luvata: lämmin nuotio, kuumat juomat, tähtitaivas ja opas, joka pysyy ulkona niin kauan kuin taivas on sen arvoinen.",
      ],
      includes: ["Kuljetus pienellä pakettiautolla", "Lämpöhaalari ja kengät", "Kuumat juomat ja grillimakkarat", "Kuvausvinkit ja lainajalusta"],
      bring: ["Lämpimät kerrokset", "Täyteen ladattu puhelin tai kamera", "Vara-akut (pakkanen tyhjentää ne)"],
      itinerary: ["Nouto ja ennusteen läpikäynti", "Ajo illan parhaalle katselupaikalle", "Nuotio, kuumat juomat, kameran säätö", "Katselua ja odottelua — itse pääasia", "Paluukyyti"],
    },
    "ice-fishing-tornio": {
      title: "Pilkkiminen Tornionjoella",
      short: "Kairaa oma reikä puolen metrin jään läpi ja opi lappilaisen kalastajan kärsivällisyys.",
      long: [
        "Pilkkiminen on enimmäkseen paikallaan istumista kauniissa paikassa — ja sitten yhtäkkiä ei ollenkaan. Kävelemme jäätyneelle Tornionjoelle, kairaamme reiät käsikairalla ja lasketaan pieni pilkki ahvenille ja harjuksille.",
        "Tärppien välissä opas paistaa saaliin (tai rehellisesti sanottuna varalohen) nuotiolla jään päällä ja kertoo, miten Suomen ja Ruotsin välinen rajajoki jäätyy ja liikkuu joka talvi.",
      ],
      includes: ["Kaira, pilkit, vavat ja porontaljaistuimet", "Kalastuslupa", "Nuotiolla paistettu lounas jäällä", "Lämmin haalari ja kengät"],
      bring: ["Lämpimät kerrokset", "Termospullo, jos haluat omaa kahvia"],
      itinerary: ["Tapaaminen jokilaiturilla", "Kävely jäälle, turvallisuusohjeet", "Reikien kairaus ja pilkkiminen", "Lounas nuotiolla jäällä", "Takaisin rannalla"],
    },
    "kicksled-reindeer": {
      title: "Potkukelkkailu ja porotila",
      short: "Liu'u potkukelkalla naapurin porotilalle ja syötä tokalle jäkälää kädestä.",
      long: [
        "Potkukelkalla lappilaiset kyläläiset ovat hoitaneet asioitaan sata vuotta. Liu'umme lumisia kyläteitä pitkin naapuriemme tilalle — perheen, joka on paimentanut poroja täällä viidessä sukupolvessa.",
        "Pääset syöttämään poroja, kuulet miten poromies tunnistaa jokaisen eläimen korvamerkistä, ja lämmittelet kodan tulilla kahvin ja jonkin makean kanssa.",
      ],
      includes: ["Potkukelkat", "Porotilavierailu ja ruokinta", "Kahvi, mehu ja leivonnainen kodassa"],
      bring: ["Lämpimät kerrokset", "Mieluummin lapaset kuin sormikkaat"],
      itinerary: ["Potkukelkkakoulu pihalla", "Liuku porotilalle", "Tokan ruokinta poromiehen kanssa", "Kahvit kodan tulilla", "Liuku takaisin"],
    },
    "campfire-evening": {
      title: "Talvinen nuotioilta",
      short: "Makkaraa, nokipannukahvia ja Lapin tarinoita rätisevän tulen ääressä sinisessä talvihämärässä.",
      long: [
        "Lyhyt lyhtykävely lumessa vie metsän nuotiopaikallemme. Opas sytyttää tulen vanhaan tapaan, nostaa nokisen pannun tulille, ja ilta hidastuu.",
        "Paista makkaraa ja rieskaa, maista nokipannukahvia niin kuin tukkilaiset sen joivat, ja kuuntele tarinoita Aavasaksasta — 1700-luvun tiedemiehistä, jotka mittasivat maapallon muotoa, aina vanhan kirkkotien kummituksiin.",
      ],
      includes: ["Lyhtykävely", "Makkarat, rieska ja vaahtokarkit", "Nokipannukahvi, tee ja kuuma mehu", "Porontaljaistuimet"],
      bring: ["Lämpimät kerrokset", "Nälkä tarinoille"],
      itinerary: ["Lyhtykävely metsään", "Tulen sytytys", "Paistamista, nokipannukahvia ja tarinoita", "Paluu tähtien alla"],
    },
    "sauna-ice-hole": {
      title: "Erämaasauna ja avanto",
      short: "Lämpiä puulämmitteisessä rantasaunassa ja pulahda — jos uskallat — jäähän sahattuun avantoon.",
      long: [
        "Sauna on suomalaisinta mitä on, ja talvi on sen parasta aikaa. Puulämmitteinen hirsisaunamme on pienen metsälammen rannalla, ja avanto pidetään auki vain muutaman askeleen päässä.",
        "Isäntä kertoo kirjoittamattomat säännöt: ei kiirettä, ei häpeää, niin monta kierrosta kuin haluat. Kierrosten välissä istutaan nuotiolla kylpytakissa kuumaa mustikkamehua juoden, kun lunta sataa.",
        "Avantouinti on täysin vapaaehtoista. Useimmat kokeilijat sanovat sen olleen lomansa parhaat kymmenen sekuntia.",
      ],
      includes: ["Yksityinen saunavuoro", "Pyyhkeet, kylpytakit ja avantotossut", "Kuumat juomat ja kevyt lohikeitto"],
      bring: ["Uima-asu", "Lämmin pipo kierrosten väliin"],
      itinerary: ["Saapuminen rantamökille", "Saunan säännöt ja ensimmäinen kierros", "Avantopulahdus (vapaaehtoinen) ja lepo nuotiolla", "Lohikeitto tulen ääressä", "Viimeinen kierros ja hyvästit"],
    },
    "midnight-sun-hike": {
      title: "Yöttömän yön vaellus Aavasaksalle",
      short: "Kiipeä kansallismaisema Aavasaksalle keskiyöllä ja katso, kun aurinko kieltäytyy laskemasta.",
      long: [
        "Aavasaksa on houkutellut matkailijoita 1600-luvulta asti — tiedemiehet, kuninkaat ja runoilijat tulivat katsomaan aurinkoa, joka ei laske. Vaara on osa Unescon Struven ketjua ja yksi Suomen kansallismaisemista.",
        "Nousemme vanhoja metsäpolkuja huipulle, kun valo muuttuu kultaiseksi ja sitten vaaleanpunaiseksi, ohi Keisarinmajan ja Struven ketjun mittauspisteen. Huipulla, Tornionjoki alapuolella ja Ruotsi vastarannalla, odotamme keskiyötä.",
        "Ota takki mukaan: heinäkuussakin keskiyö Lapin vaaralla voi olla raikas.",
      ],
      includes: ["Opastettu vaellus", "Keskiyön eväät: paikallista juustoa ja marjoja", "Hyttyskarkote"],
      bring: ["Mukavat kävelykengät", "Kevyt takki", "Kamera"],
      itinerary: ["Tapaaminen vaaran juurella", "Nousu metsäpolkua, tarinoita Struven ketjusta", "Eväät huipulla keskiyön lähestyessä", "Rauhallinen lasku kultaisessa valossa", "Takaisin parkkipaikalla"],
    },
    "tornio-river-canoeing": {
      title: "Melonta Tornionjoella",
      short: "Melo Euroopan pisintä vapaana virtaavaa jokea, Suomi toisella ja Ruotsi toisella rannalla.",
      long: [
        "Tornionjoki on villi, leveä ja täysin padoton. Melomme kanootilla alavirtaan leppoisia osuuksia, pienillä leikkisillä koskilla niille jotka haluavat ja tyynellä vedellä niille jotka eivät.",
        "Pysähdymme hiekkasaarelle nuotiolounaalle — teknisesti olet silloin jo ylittänyt rajan — ja uidaan, jos sää sallii.",
      ],
      includes: ["Kanootti, melat ja pelastusliivit", "Vedenpitävät pussit", "Nuotiolounas jokisaarella", "Kuljetus takaisin ylävirtaan"],
      bring: ["Vaatteet, jotka saavat kastua", "Hattu ja aurinkovoide", "Vaihtovaatteet"],
      itinerary: ["Turvallisuusohjeet ja melonnan perusteet laiturilla", "Melonta alavirtaan", "Lounas ja uinti saarella", "Toinen osuus pienine koskineen", "Nouto ja paluu"],
    },
    "river-fishing": {
      title: "Jokikalastus: lohta ja harjusta",
      short: "Heitä harjukselle ja villille Itämeren lohelle Tornionjoella oppaan kanssa, joka tuntee jokaisen suvannon.",
      long: [
        "Tornionjoki on yksi Euroopan suurista villin lohen joista. Alkukesästä lohi nousee ylävirtaan, ja koko kauden kirkkaissa virtapaikoissa on harjuksia, jotka nousevat perholle illan hämärässä.",
        "Opas varustaa sinut perho- tai heittovälineillä, opettaa lukemaan virtaa ja vie paikkoihin, joita paikalliset käyttävät. Aloittelijat tervetulleita — kärsivällisyyttä suositellaan.",
      ],
      includes: ["Vavat, kelat ja vieheet", "Kahluuhousut ja kengät", "Kalastuslupa ja jokimaksu", "Nuotiolla paistettu välipala joen rannalla"],
      bring: ["Lämmin kerros iltaa varten", "Polarisoivat aurinkolasit, jos sinulla on"],
      itinerary: ["Varusteet ja lupa laiturilla", "Heittoharjoitukset", "Kalastus päivän parhailla paikoilla", "Nuotio ja välipala rannalla", "Paluu"],
    },
    "campfire-bbq": {
      title: "Nuotio ja lappilainen grilli-ilta",
      short: "Pitkä, verkkainen illallinen tulen ääressä: loimulohta, grillattuja kasviksia ja tikkupullaa.",
      long: [
        "Loimulohi — laudalle naulattu lohi, jota kypsennetään hitaasti tulen vieressä — on lappilainen klassikko, ja se vie juuri yhtä kauan kuin hyvä keskustelu.",
        "Sillä välin paistat tikkupullaa, grillaat paikallisia kasviksia ja makkaraa ja keität kahvit vanhassa mustassa pannussa. Kasvis- ja vegaaniversiot pyynnöstä.",
      ],
      includes: ["Koko nuotioillallinen", "Nokipannukahvi ja mehut", "Reseptit kotiin viemisiksi"],
      bring: ["Pitkähihainen hyttysiä vastaan", "Kiireetön aikataulu"],
      itinerary: ["Lyhyt kävely joenrannan nuotiopaikalle", "Lohilautojen valmistelu", "Tikkupullaa ja grillausta", "Illallinen tulen ääressä", "Kahvit ja hyvästit"],
    },
    "berry-mushroom-foraging": {
      title: "Marjastus ja sienestys",
      short: "Opi jokamiehenoikeudet ja täytä ämpäri mustikoilla, puolukoilla ja kanttarelleilla.",
      long: [
        "Suomessa metsä kuuluu kaikille. Jokamiehenoikeus antaa poimia marjoja ja sieniä lähes kaikkialla — kunhan tietää, mitä katsoo.",
        "Opas neuvoo, mitkä sienet poimitaan ja mitä ihaillaan kauempaa, miten marjapoimuria käytetään ja mistä suolta löytyvät hillat. Lopuksi paistetaan tuoreita lettuja omien löytöjen kera.",
      ],
      includes: ["Ämpärit, korit ja marjapoimurit", "Sienten tunnistusopas", "Nuotiolettuja omilla marjoilla"],
      bring: ["Kumisaappaat tai tukevat kengät", "Pitkät hihat"],
      itinerary: ["Johdatus jokamiehenoikeuksiin", "Mustikka- ja puolukkarinteet", "Sienikävely kuusikossa", "Lettuja nuotiolla", "Saalis mukaan kotiin"],
    },
    "lakeside-sauna-evening": {
      title: "Saunailta järven rannalla",
      short: "Puulämmitteinen sauna, uinti lämpimässä metsäjärvessä ja tuore koivuvihta valoisassa yössä.",
      long: [
        "Kesällä saunassa on kyse järvestä. Lämpiä, kävele laituria pitkin ja astu pehmeään, tummaan veteen, kun aurinko roikkuu matalalla puiden yllä.",
        "Sidomme yhdessä vihdat tuoreista koivunoksista, ja ilta päättyy kuistilla savukalaan ja uusiin perunoihin.",
      ],
      includes: ["Yksityinen saunavuoro", "Pyyhkeet ja kylpytakit", "Oman vihdan sitominen", "Savukalaillallinen"],
      bring: ["Uima-asu"],
      itinerary: ["Saapuminen ja vihdan sitominen", "Saunakierroksia ja järviuintia", "Illallinen kuistilla", "Hyvästit"],
    },
    "dog-friendly-walk": {
      title: "Opastettu kävely koiran kanssa",
      short: "Ota oma koirasi mukaan leppoisalle metsäkävelylle — lumessa tai kesällä polut ovat myös niiden.",
      long: [
        "Matkustatko koiran kanssa? Tämä retki on teille molemmille. Valitsemme rauhallisia metsäpolkuja poroalueiden ulkopuolelta, ja matkalla on paikkoja nuuskia, loiskia ja levätä.",
        "Oppaasi Lauri on koiraihminen — hänen huskynsa Usva tulee yleensä mukaan. Meiltä löytyy vesikupit, herkut ja pyyhkeet; talvella tassuvahaa lumeen.",
      ],
      includes: ["Opastettu metsäkävely", "Vettä, herkkuja ja pyyhkeitä koirille", "Kuumat juomat ihmisille"],
      bring: ["Koira kytkettynä", "Kakkapussit", "Koiran takki kovilla pakkasilla"],
      itinerary: ["Tervehdykset (koirat ensin)", "Kävely metsäpolulla", "Tauko juomien ja herkkujen kera", "Takaisin lähtöpaikalla"],
    },
  },
  de: {
    "snowshoe-forest-trail": {
      title: "Schneeschuh-Waldpfad",
      short: "Wandern Sie durch stillen, tief verschneiten Fichtenwald an den Hängen des Aavasaksa — keine Vorkenntnisse nötig.",
      long: [
        "Mit Schneeschuhen wird knietiefer Pulverschnee zum entspannten Spaziergang. Wir verlassen die markierten Wege und ziehen unsere eigene Spur hinauf durch alten Fichtenwald, wo nur Ihr Atem und das leise Knirschen unter den Füßen zu hören sind.",
        "Ihr Guide liest mit Ihnen den Wald: Hasen- und Fuchsspuren, die Mulde, in der ein Auerhahn geschlafen hat, gefrorene Quellen, die nie ganz aufhören zu fließen. Auf halber Höhe rasten wir am Feuer mit heißem Beerensaft und Zimtschnecken aus Ylitornio.",
        "Das Tempo ist bewusst langsam. Die meisten unserer Gäste standen noch nie auf Schneeschuhen — nach zehn Minuten erinnert sich niemand mehr daran.",
      ],
      includes: ["Schneeschuhe und Stöcke", "Warmer Overall und Stiefel bei Bedarf", "Snack am Feuer und heiße Getränke", "Einheimischer Guide (EN/FI/DE)"],
      bring: ["Warme Schichten (Wolle ist am besten)", "Mütze und Fäustlinge", "Sonnenbrille an hellen Tagen"],
      itinerary: ["Treffpunkt Parkplatz Aavasaksa, Ausrüstung anpassen", "Hinein in den Wald — erste Schritte auf Schneeschuhen", "Pause am Feuer mit heißem Saft und Gebäck", "Aussichtspunkt über dem Tornio-Tal", "Zurück am Start, warm und angenehm müde"],
    },
    "northern-lights-hunt": {
      title: "Polarlicht-Jagd",
      short: "Wir folgen der Vorhersage zu dunklen, offenen Orten am Tornio und warten, bis sich der Himmel bewegt.",
      long: [
        "Den ganzen Nachmittag beobachten wir Polarlicht- und Wolkenvorhersagen und fahren dann dorthin, wo der Himmel am klarsten ist — an eine zugefrorene Bucht, ein offenes Moor oder auf einen Hügel über dem Fluss. Weit weg vom Licht, in echter Dunkelheit.",
        "Während wir warten, zeigt Ihnen Ihr Guide, wie Sie das Polarlicht mit dem eigenen Handy oder der Kamera fotografieren, und erzählt die alte finnische Geschichte vom Feuerfuchs, dessen Schweif Funken über den Schnee fegt.",
        "Das Polarlicht ist Natur, keine Show — versprechen können wir es nicht. Versprechen können wir: ein warmes Feuer, heiße Getränke, einen Himmel voller Sterne und einen Guide, der so lange draußen bleibt, wie es sich lohnt.",
      ],
      includes: ["Transport im Kleinbus", "Thermo-Overall und Stiefel", "Heiße Getränke und gegrillte Würstchen", "Fototipps und ein Leihstativ"],
      bring: ["Warme Schichten", "Voll geladenes Handy oder Kamera", "Ersatzakkus (Kälte leert sie)"],
      itinerary: ["Abholung, Besprechung der Vorhersage", "Fahrt zum besten Beobachtungsplatz der Nacht", "Feuer, heiße Getränke, Kamera einrichten", "Beobachten und warten — der Hauptteil", "Rückfahrt"],
    },
    "ice-fishing-tornio": {
      title: "Eisangeln auf dem Tornio",
      short: "Bohren Sie Ihr eigenes Loch durch einen halben Meter Eis und lernen Sie die Geduld eines lappländischen Fischers.",
      long: [
        "Eisangeln heißt vor allem: still sitzen an einem wunderschönen Ort — und dann, ganz plötzlich, gar nicht mehr still sitzen. Wir gehen hinaus auf den zugefrorenen Tornio, bohren Löcher mit dem Handbohrer und lassen einen kleinen Köder für Barsch und Äsche hinab.",
        "Zwischen den Bissen grillt Ihr Guide den Fang (oder, ehrlich gesagt, den Reservelachs) über dem Feuer auf dem Eis und erzählt, wie der Grenzfluss zwischen Finnland und Schweden jeden Winter gefriert und sich bewegt.",
      ],
      includes: ["Eisbohrer, Ruten, Köder und Rentierfell-Sitze", "Angelschein", "Am Feuer gegrilltes Mittagessen auf dem Eis", "Warmer Overall und Stiefel"],
      bring: ["Warme Schichten", "Thermoskanne, falls Sie Ihren eigenen Kaffee mögen"],
      itinerary: ["Treffpunkt am Flusssteg", "Gang aufs Eis, Sicherheitseinweisung", "Löcher bohren und angeln", "Mittagessen am Feuer auf dem Eis", "Zurück am Ufer"],
    },
    "kicksled-reindeer": {
      title: "Tretschlitten & Rentierbesuch",
      short: "Gleiten Sie mit dem finnischen Tretschlitten zur benachbarten Rentierfarm und füttern Sie die Herde mit Flechten aus der Hand.",
      long: [
        "Mit dem Tretschlitten — potkukelkka — erledigen die Menschen in Lapplands Dörfern seit hundert Jahren ihre Wege. Wir gleiten über verschneite Dorfstraßen zur Farm unserer Nachbarn, einer Familie, die hier seit fünf Generationen Rentiere hütet.",
        "Sie füttern die Rentiere, erfahren, wie Hirten jedes Tier an den Schnitten im Ohr erkennen, und wärmen sich in der Kota am Feuer mit Kaffee und etwas Süßem.",
      ],
      includes: ["Tretschlitten", "Besuch und Fütterung auf der Rentierfarm", "Kaffee, Saft und Gebäck in der Kota"],
      bring: ["Warme Schichten", "Lieber Fäustlinge als Fingerhandschuhe"],
      itinerary: ["Tretschlitten-Einweisung im Hof", "Fahrt zur Rentierfarm", "Füttern der Herde mit dem Hirten", "Kaffee am Kota-Feuer", "Zurückgleiten"],
    },
    "campfire-evening": {
      title: "Winterabend am Lagerfeuer",
      short: "Würstchen, Kesselkaffee und lappländische Geschichten am knisternden Feuer in der blauen Winterdämmerung.",
      long: [
        "Ein kurzer Laternenspaziergang durch den Schnee führt zu unserer Feuerstelle im Wald. Ihr Guide entzündet das Feuer auf die alte Art, hängt den rußigen Kessel darüber, und der Abend wird langsamer.",
        "Grillen Sie Würstchen und Fladenbrot, probieren Sie Kesselkaffee, wie ihn die Holzfäller tranken, und hören Sie Geschichten vom Aavasaksa — von Wissenschaftlern des 18. Jahrhunderts, die die Form der Erde vermaßen, bis zu den Geistern, die am alten Kirchweg umgehen sollen.",
      ],
      includes: ["Laternenspaziergang", "Würstchen, Fladenbrot, Marshmallows", "Kesselkaffee, Tee und heißer Saft", "Rentierfell-Sitze"],
      bring: ["Warme Schichten", "Lust auf Geschichten"],
      itinerary: ["Laternenspaziergang in den Wald", "Das Feuer entzünden", "Grillen, Kesselkaffee und Geschichten", "Rückweg unter den Sternen"],
    },
    "sauna-ice-hole": {
      title: "Wildnissauna & Eisloch",
      short: "Wärmen Sie sich in der holzbeheizten Seesauna auf und tauchen Sie — wenn Sie sich trauen — in ein Loch im Eis.",
      long: [
        "Sauna ist das Finnischste, was es gibt, und der Winter ist ihre schönste Zeit. Unsere holzbeheizte Blocksauna steht am Ufer eines kleinen Waldsees, das Eisloch — avanto — wird nur wenige Schritte entfernt offen gehalten.",
        "Ihr Gastgeber erklärt die ungeschriebenen Regeln: keine Eile, keine Scham, so viele Runden, wie Sie möchten. Zwischendurch sitzen Sie im Bademantel am Feuer und trinken heißen Blaubeersaft, während der Schnee fällt.",
        "Das Eisbad ist völlig freiwillig. Die meisten, die es wagen, nennen es die besten zehn Sekunden ihres Urlaubs.",
      ],
      includes: ["Private Saunanutzung", "Handtücher, Bademäntel und Eisloch-Schuhe", "Heiße Getränke und eine leichte Lachssuppe"],
      bring: ["Badesachen", "Warme Mütze für die Pausen"],
      itinerary: ["Ankunft an der Seehütte", "Saunaregeln und erste Runde", "Eisbad (freiwillig) und Ruhe am Feuer", "Lachssuppe am Feuer", "Letzte Runde und Abschied"],
    },
    "midnight-sun-hike": {
      title: "Mitternachtssonnen-Wanderung auf den Aavasaksa",
      short: "Besteigen Sie die Nationallandschaft Aavasaksa um Mitternacht und sehen Sie zu, wie die Sonne sich weigert unterzugehen.",
      long: [
        "Der Aavasaksa zieht seit dem 17. Jahrhundert Reisende an — Wissenschaftler, Könige und Dichter kamen, um die Sonne zu sehen, die nicht untergeht. Er ist Teil des UNESCO-Struve-Bogens und eine der Nationallandschaften Finnlands.",
        "Wir wandern auf alten Waldpfaden zum Gipfel, während das Licht golden und dann rosa wird, vorbei an der kaiserlichen Jagdhütte und dem Messpunkt des Bogens. Oben, mit dem Tornio unter uns und Schweden am anderen Ufer, warten wir auf Mitternacht.",
        "Nehmen Sie eine Jacke mit: Selbst im Juli kann Mitternacht auf einem Hügel in Lappland frisch sein.",
      ],
      includes: ["Geführte Wanderung", "Mitternachtspicknick mit regionalem Käse und Beeren", "Mückenschutz"],
      bring: ["Bequeme Wanderschuhe", "Leichte Jacke", "Kamera"],
      itinerary: ["Treffpunkt am Fuß des Hügels", "Aufstieg auf dem Waldpfad mit Geschichten zum Struve-Bogen", "Gipfelpicknick, während Mitternacht naht", "Gemächlicher Abstieg im goldenen Licht", "Zurück am Parkplatz"],
    },
    "tornio-river-canoeing": {
      title: "Kanutour auf dem Tornio",
      short: "Paddeln Sie auf einem der letzten großen frei fließenden Flüsse Europas — Finnland an einem Ufer, Schweden am anderen.",
      long: [
        "Der Tornio ist wild, breit und völlig ungestaut. Wir paddeln im Kanadier flussabwärts über ruhige Abschnitte, mit kurzen, verspielten Stromschnellen für alle, die sie möchten, und ruhigem Wasser für alle anderen.",
        "Auf einer Sandinsel machen wir Halt zum Mittagessen am Feuer — genau genommen haben Sie dann schon die Grenze überquert — und baden, wenn das Wetter es erlaubt.",
      ],
      includes: ["Kanu, Paddel und Schwimmwesten", "Packsäcke", "Mittagessen am Feuer auf einer Flussinsel", "Rücktransport flussaufwärts"],
      bring: ["Kleidung, die nass werden darf", "Sonnenhut und Sonnencreme", "Wechselkleidung"],
      itinerary: ["Sicherheitseinweisung und Paddelgrundlagen am Steg", "Paddeln flussabwärts", "Mittagessen und Baden auf der Insel", "Zweiter Abschnitt mit kleinen Stromschnellen", "Abholung und Rückfahrt"],
    },
    "river-fishing": {
      title: "Flussangeln: Lachs & Äsche",
      short: "Werfen Sie am Tornio nach Äsche und wildem Ostseelachs aus — mit einem Guide, der jeden Gumpen kennt.",
      long: [
        "Der Tornio ist einer der großen Wildlachsflüsse Europas. Im Frühsommer zieht der Lachs flussaufwärts, und die ganze Saison über stehen in den klaren Rauschen Äschen, die in der Dämmerung nach der Fliege steigen.",
        "Ihr Guide stattet Sie mit Fliegen- oder Spinnausrüstung aus, bringt Ihnen bei, die Strömung zu lesen, und führt Sie zu den Stellen der Einheimischen. Anfänger willkommen — Geduld empfohlen.",
      ],
      includes: ["Ruten, Rollen und Köder", "Wathose und Watschuhe", "Angelschein und Flussgebühr", "Am Feuer gegrillter Snack am Ufer"],
      bring: ["Warme Schicht für den Abend", "Polarisierte Sonnenbrille, falls vorhanden"],
      itinerary: ["Ausrüstung und Angelschein am Steg", "Wurfübungen", "Angeln an den besten Stellen des Tages", "Feuer und Snack am Ufer", "Rückfahrt"],
    },
    "campfire-bbq": {
      title: "Lagerfeuer & Lappland-Grillabend",
      short: "Ein langes, gemütliches Abendessen am Feuer: Flammlachs, gegrilltes Gemüse und Stockbrot.",
      long: [
        "Loimulohi — Lachs, auf ein Brett genagelt und langsam neben dem Feuer gegart — ist ein Klassiker Lapplands und dauert genau so lange wie ein gutes Gespräch.",
        "Währenddessen backen Sie Stockbrot, grillen regionales Gemüse und Würstchen und kochen Kaffee im alten schwarzen Kessel. Vegetarische und vegane Varianten auf Anfrage.",
      ],
      includes: ["Komplettes Abendessen am Feuer", "Kesselkaffee und Säfte", "Rezepte zum Mitnehmen"],
      bring: ["Lange Ärmel gegen Mücken", "Einen entspannten Zeitplan"],
      itinerary: ["Kurzer Weg zur Feuerstelle am Fluss", "Lachsbretter vorbereiten", "Stockbrot und Grillen", "Abendessen am Feuer", "Kaffee und Abschied"],
    },
    "berry-mushroom-foraging": {
      title: "Beeren & Pilze sammeln",
      short: "Lernen Sie das finnische Jedermannsrecht kennen und füllen Sie einen Eimer mit Blaubeeren, Preiselbeeren und Pfifferlingen.",
      long: [
        "In Finnland gehört der Wald allen. Das Jedermannsrecht erlaubt es, fast überall Beeren und Pilze zu sammeln — wenn man weiß, was man vor sich hat.",
        "Ihr Guide zeigt Ihnen, welche Pilze in den Korb gehören und welche man besser aus der Ferne bewundert, wie der Beerenkamm funktioniert und wo sich Moltebeeren im Moor verstecken. Zum Schluss gibt es frische Pfannkuchen mit Ihren Funden.",
      ],
      includes: ["Eimer, Körbe und Beerenkämme", "Pilzbestimmungshilfe", "Pfannkuchen vom Feuer mit Ihren Beeren"],
      bring: ["Gummistiefel oder feste Schuhe", "Lange Ärmel"],
      itinerary: ["Einführung ins Jedermannsrecht", "Blaubeer- und Preiselbeerhänge", "Pilzwanderung durch den Fichtenwald", "Pfannkuchen am Feuer", "Die Ernte mit nach Hause nehmen"],
    },
    "lakeside-sauna-evening": {
      title: "Saunaabend am See",
      short: "Holzbeheizte Sauna, ein Bad im warmen Waldsee und ein frischer Birkenquast in der hellen Nacht.",
      long: [
        "Im Sommer dreht sich in der Sauna alles um den See. Aufwärmen, über den Steg gehen und ins weiche, dunkle Wasser steigen, während die Sonne tief über den Bäumen hängt.",
        "Gemeinsam binden wir Vihta — Birkenquaste — aus frischen Zweigen und beenden den Abend auf der Veranda mit Räucherfisch und neuen Kartoffeln.",
      ],
      includes: ["Private Saunanutzung", "Handtücher und Bademäntel", "Eigenen Birkenquast binden", "Abendessen mit Räucherfisch"],
      bring: ["Badesachen"],
      itinerary: ["Ankunft und Birkenquast binden", "Saunagänge und Baden im See", "Abendessen auf der Veranda", "Abschied"],
    },
    "dog-friendly-walk": {
      title: "Geführte Wanderung mit Hund",
      short: "Nehmen Sie Ihren Hund mit auf eine entspannte Waldwanderung — im Schnee wie im Sommer gehören die Pfade auch ihm.",
      long: [
        "Sie reisen mit Hund? Dieses Erlebnis ist für Sie beide. Wir wählen ruhige Waldpfade abseits der Rentiergebiete, mit Stellen zum Schnüffeln, Planschen und Ausruhen.",
        "Ihr Guide Lauri ist ein Hundemensch — seine Husky-Hündin Usva ist meistens dabei. Wassernäpfe, Leckerlis und Handtücher bringen wir mit, im Winter auch Pfotenwachs für den Schnee.",
      ],
      includes: ["Geführte Waldwanderung", "Wasser, Leckerlis und Handtücher für Hunde", "Heiße Getränke für Menschen"],
      bring: ["Ihren Hund an der Leine", "Kotbeutel", "Hundemantel im tiefen Winter"],
      itinerary: ["Begrüßung (Hunde zuerst)", "Wanderung auf dem Waldpfad", "Pause mit Getränken und Leckerlis", "Zurück am Start"],
    },
  },
};
