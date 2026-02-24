export interface LocationData {
  name: string;
  slug: string;
  canton: string;
  cantonFull: string;
  region: string;
  population: string;
  landmarks: string[];
  districts: string[];
  responseTime: string;
  introText: string;
  whyUsText: string;
  areaText: string;
  buildingTypes: string;
  weatherImpact: string;
  localTips: string[];
  faq: { question: string; answer: string }[];
}

export const locationData: Record<string, LocationData> = {
  zuerich: {
    name: "Zürich",
    slug: "zuerich",
    canton: "ZH",
    cantonFull: "Zürich",
    region: "Grossraum Zürich",
    population: "430'000",
    landmarks: ["Grossmünster", "Fraumünster", "ETH Zürich", "Bahnhofstrasse", "Zürichsee", "Lindenhof"],
    districts: ["Kreis 1 – Altstadt", "Kreis 2 – Enge/Wollishofen", "Kreis 3 – Wiedikon", "Kreis 4 – Aussersihl", "Kreis 5 – Industriequartier", "Kreis 6 – Oberstrass/Unterstrass", "Kreis 7 – Fluntern/Hottingen", "Kreis 8 – Seefeld/Riesbach", "Kreis 9 – Albisrieden/Altstetten", "Kreis 10 – Höngg/Wipkingen", "Kreis 11 – Affoltern/Oerlikon/Seebach", "Kreis 12 – Schwamendingen"],
    responseTime: "Innert 48 Stunden",
    introText: "Zürich ist die grösste Stadt der Schweiz und beeindruckt mit einer einzigartigen Mischung aus historischer Architektur und moderner Baukunst. Vom mittelalterlichen Niederdorf über die repräsentativen Gründerzeitbauten an der Rämistrasse bis hin zu den gläsernen Bürotürmen im Kreis 5 – die Vielfalt der Fassaden in Zürich ist enorm. Genau diese Vielfalt erfordert professionelle Fassadenreinigung mit Erfahrung und Fingerspitzengefühl. Die Fassadenreinigungprofis sind Ihr zuverlässiger Partner für saubere Hausfassaden in allen zwölf Zürcher Stadtkreisen. Ob Algenbefall an Ihrer Liegenschaft in Wollishofen, Russablagerungen an einer Gewerbefassade in Altstetten oder verwitterter Verputz an einem Mehrfamilienhaus in Oerlikon – wir analysieren den Zustand Ihrer Aussenwand und setzen die schonendste und wirksamste Reinigungsmethode ein. Dank unserer Nähe zum Zürcher Markt garantieren wir eine rasche Besichtigung vor Ort und erstellen Ihnen innert 48 Stunden eine kostenlose Offerte. Schützen Sie den Wert Ihrer Immobilie in einer der teuersten Städte der Welt mit regelmässiger Fassadenpflege.",
    whyUsText: "In Zürich zählt Qualität – und genau das liefern die Fassadenreinigungprofis. Wir kennen die Zürcher Bausubstanz von den denkmalgeschützten Altstadthäusern bis zu den Neubauten im Glattpark. Unsere Reinigungsteams arbeiten mit umweltschonenden Verfahren, die speziell auf den jeweiligen Fassadentyp abgestimmt sind. Für empfindliche Sandsteinfassaden am Lindenhof setzen wir auf Niederdruckverfahren, während wir moderne Betonfassaden im Kreis 5 effizient mit Hochdruckreinigung behandeln. Wir sind in der gesamten Stadt Zürich tätig, kennen die lokalen Vorschriften bezüglich Denkmalschutz und Umweltauflagen und arbeiten auch an schwer zugänglichen Fassaden mit Hebebühnen und Gerüsten. Transparente Preise ab CHF 3.-/m² und ein verbindlicher Kostenvoranschlag gehören bei uns zum Standard.",
    areaText: "Unser Einsatzgebiet in Zürich umfasst sämtliche zwölf Stadtkreise sowie die angrenzenden Gemeinden Schlieren, Dietikon, Adliswil, Kilchberg, Zollikon, Küsnacht, Wallisee und Dübendorf. Ob Sie eine Eigentumswohnung in Witikon, ein Geschäftshaus an der Europaallee oder eine Villa am Zürichberg besitzen – wir sind innert kürzester Zeit bei Ihnen. Auch grössere Überbauungen und Stockwerkeigentümer-Gemeinschaften in Schwamendingen oder Affoltern betreuen wir regelmässig mit Wartungsverträgen für die Fassadenpflege.",
    buildingTypes: "Zürich bietet ein breites Spektrum an Gebäudetypen: Gründerzeitliche Mehrfamilienhäuser mit verzierten Putzfassaden in Wiedikon und Hottingen, moderne Glas-Stahl-Konstruktionen im Europaviertel, denkmalgeschützte Zunfthäuser in der Altstadt sowie grossflächige Wohnsiedlungen der 1950er- bis 1970er-Jahre in Schwamendingen und Affoltern. Jeder Fassadentyp verlangt eine spezifische Reinigungsstrategie – von der behutsamen Handwäsche bis zur maschinellen Hochdruckreinigung.",
    weatherImpact: "Das Zürcher Klima mit feuchten Wintern, häufigem Nebel vom Zürichsee und warmen Sommern begünstigt die Bildung von Algen und Moos auf Nordfassaden. Besonders in seenahen Quartieren wie Seefeld und Wollishofen sorgt die hohe Luftfeuchtigkeit für beschleunigtes Algenwachstum auf Verputz und Klinker.",
    localTips: [
      "Lassen Sie die Nordfassade Ihrer Liegenschaft in seenahen Quartieren wie Enge oder Seefeld alle 3-4 Jahre professionell auf Algenbefall prüfen.",
      "Bei denkmalgeschützten Fassaden in der Altstadt (Kreis 1) ist eine Bewilligung der Denkmalpflege erforderlich – wir unterstützen Sie beim Antrag.",
      "Nutzen Sie die trockeneren Monate von April bis Oktober für die Fassadenreinigung, da Reinigungsmittel bei milden Temperaturen besser wirken."
    ],
    faq: [
      {
        question: "Was kostet eine Fassadenreinigung in Zürich?",
        answer: "Die Kosten für eine professionelle Fassadenreinigung in Zürich beginnen ab CHF 3.-/m². Der genaue Preis hängt vom Verschmutzungsgrad, der Fassadenart und der Zugänglichkeit ab. Für ein typisches Zürcher Mehrfamilienhaus mit 200 m² Fassadenfläche rechnen Sie mit CHF 600.- bis CHF 1'800.-. Wir erstellen Ihnen nach einer kostenlosen Besichtigung eine verbindliche Offerte."
      },
      {
        question: "Wie lange dauert eine Fassadenreinigung an einem Mehrfamilienhaus in Zürich?",
        answer: "Die Reinigung eines typischen Zürcher Mehrfamilienhauses dauert in der Regel 1-2 Arbeitstage, abhängig von der Fassadenfläche und dem Verschmutzungsgrad. Bei grösseren Überbauungen wie in Oerlikon oder Schwamendingen planen wir entsprechend mehr Zeit ein."
      },
      {
        question: "Reinigen Sie auch denkmalgeschützte Fassaden in der Zürcher Altstadt?",
        answer: "Ja, wir sind erfahren im Umgang mit denkmalgeschützten Gebäuden. Für historische Fassaden in der Zürcher Altstadt verwenden wir ausschliesslich schonende Niederdruckverfahren und pH-neutrale Reinigungsmittel, die den Originalverputz und Naturstein nicht angreifen."
      },
      {
        question: "Bieten Sie Fassadenreinigung für Gewerbeliegenschaften in Zürich an?",
        answer: "Selbstverständlich. Wir reinigen Gewerbefassaden, Bürogebäude und Industriebauten in allen Zürcher Stadtkreisen. Gerade Glasfassaden an der Europaallee oder im Glattpark profitieren von regelmässiger professioneller Reinigung für ein repräsentatives Erscheinungsbild."
      },
      {
        question: "Verwenden Sie umweltfreundliche Reinigungsmittel in Zürich?",
        answer: "Ja, wir setzen ausschliesslich biologisch abbaubare Reinigungsmittel ein, die den strengen Zürcher Umweltvorschriften entsprechen. Das Abwasser wird fachgerecht aufgefangen und entsorgt – besonders wichtig in der Nähe des Zürichsees und der Limmat."
      },
      {
        question: "Kann ich eine kostenlose Offerte für die Fassadenreinigung in Zürich erhalten?",
        answer: "Ja, rufen Sie uns an unter 0800 XXX XXX oder nutzen Sie unser Online-Formular. Wir besichtigen Ihre Liegenschaft in Zürich innert 48 Stunden kostenlos und erstellen Ihnen eine unverbindliche Offerte mit Festpreis."
      }
    ]
  },

  bern: {
    name: "Bern",
    slug: "bern",
    canton: "BE",
    cantonFull: "Bern",
    region: "Grossraum Bern",
    population: "135'000",
    landmarks: ["Bundeshaus", "Zytglogge", "Berner Münster", "BärenPark", "Rosengarten", "Gurten"],
    districts: ["Altstadt", "Länggasse-Felsenau", "Mattenhof-Weissenbühl", "Kirchenfeld-Schosshalde", "Breitenrain-Lorraine", "Bümpliz-Oberbottigen", "Stadtteil VI – Bethlehem"],
    responseTime: "Innert 48 Stunden",
    introText: "Bern, die Bundesstadt der Schweiz, ist bekannt für ihre eindrückliche Altstadt, die zum UNESCO-Weltkulturerbe gehört. Die charakteristischen Sandsteinfassaden der Laubengänge, die repräsentativen Bundesbauten und die Wohnquartiere rund um das Stadtzentrum prägen das Bild der Stadt an der Aare. Doch gerade der berühmte Berner Sandstein ist besonders anfällig für Verwitterung, Algenbefall und Russablagerungen. Die Fassadenreinigungprofis sind Ihr Spezialist für schonende und effektive Fassadenreinigung in Bern. Wir verstehen die Besonderheiten der Berner Bausubstanz: Vom empfindlichen Sandstein der Altstadt über den soliden Sichtbackstein in der Lorraine bis hin zu den verputzten Nachkriegsbauten in Bümpliz – jede Fassade erfordert eine massgeschneiderte Reinigungslösung. Unser Team kennt die strengen Auflagen der Berner Denkmalpflege und arbeitet mit Verfahren, die den historischen Charakter Ihrer Liegenschaft bewahren. Kontaktieren Sie uns für eine kostenlose Besichtigung und Offerte – wir sind in ganz Bern für Sie da.",
    whyUsText: "Die Fassadenreinigungprofis verbinden lokales Wissen mit modernster Reinigungstechnik. In Bern ist das besonders wichtig, denn kaum eine andere Schweizer Stadt hat einen so hohen Anteil an denkmalgeschützten und historisch wertvollen Fassaden. Wir kennen die spezifischen Herausforderungen des Berner Sandsteins, der bei falscher Behandlung irreparabel beschädigt werden kann. Unsere Spezialisten setzen auf Dampfreinigung und Niederdruck-Verfahren für empfindliche Oberflächen und verwenden nur geprüfte Reinigungsmittel. Für modernere Fassaden in Quartieren wie Bümpliz oder Bethlehem bieten wir effiziente Hochdruckreinigung und langanhaltenden Fassadenschutz. Transparente Preisgestaltung, termingerechte Ausführung und ein sauberes Ergebnis sind unser Versprechen an Sie.",
    areaText: "Wir decken das gesamte Stadtgebiet Bern ab, von der Altstadt über Kirchenfeld und Schosshalde bis nach Bümpliz und Bethlehem. Darüber hinaus sind wir auch in den umliegenden Gemeinden Ostermundigen, Muri bei Bern, Köniz, Ittigen, Bolligen und Zollikofen im Einsatz. Unser Einzugsgebiet erstreckt sich über den gesamten Grossraum Bern, sodass wir auch Liegenschaften in Belp, Münsingen oder Worb effizient betreuen können.",
    buildingTypes: "Bern besticht durch seine Sandstein-Altstadthäuser mit den berühmten Laubengängen, repräsentative Gründerzeitvillen in Kirchenfeld, solide Backstein-Reihenhäuser in der Lorraine sowie grossflächige Wohnsiedlungen der Nachkriegszeit in Bümpliz und Bethlehem. Hinzu kommen moderne Verwaltungsbauten im Wankdorf-Quartier. Diese Vielfalt erfordert differenzierte Reinigungsansätze – vom behutsamen Sandstein-Cleaning bis zur grossflächigen Fassadenwäsche.",
    weatherImpact: "Das Berner Klima ist geprägt von kalten, nebligen Wintern und warmen Sommern. Die hohe Luftfeuchtigkeit entlang der Aare begünstigt Moos- und Flechtenbildung auf Sandsteinfassaden. Der Berner Föhn kann zudem feine Staubpartikel transportieren, die sich auf Fassaden ablagern und zu hartnäckigen Verschmutzungen führen.",
    localTips: [
      "Sandsteinfassaden in der Berner Altstadt sollten ausschliesslich mit Niederdruck und speziellen Steinreinigern behandelt werden – Hochdruck kann den weichen Stein beschädigen.",
      "In den feuchten Quartieren entlang der Aare (Matte, Lorraine) empfehlen wir nach der Reinigung eine Imprägnierung gegen erneuten Algen- und Moosbefall.",
      "Planen Sie die Fassadenreinigung im Frühling nach der Frostperiode – so entfernen Sie Winterschmutz und beugen Algenbildung im Sommer vor."
    ],
    faq: [
      {
        question: "Was kostet eine Fassadenreinigung in Bern?",
        answer: "Die Preise für Fassadenreinigung in Bern starten ab CHF 3.-/m². Bei Sandsteinfassaden in der Altstadt liegen die Kosten aufgrund des Spezialverfahrens etwas höher. Wir erstellen Ihnen nach einer kostenlosen Vor-Ort-Besichtigung eine transparente Offerte ohne versteckte Kosten."
      },
      {
        question: "Dürfen Sandsteinfassaden in der Berner Altstadt mit Hochdruck gereinigt werden?",
        answer: "Nein, Hochdruck ist für den weichen Berner Sandstein nicht geeignet und kann die Oberfläche irreparabel beschädigen. Wir verwenden schonende Niederdruck- und Dampfreinigungsverfahren, die den Stein reinigen, ohne die Struktur anzugreifen."
      },
      {
        question: "Wie oft sollte man eine Fassade in Bern reinigen lassen?",
        answer: "Wir empfehlen für Berner Liegenschaften eine professionelle Fassadenreinigung alle 5-8 Jahre, je nach Lage und Verschmutzungsgrad. In feuchten Lagen entlang der Aare kann ein kürzerer Intervall von 3-5 Jahren sinnvoll sein."
      },
      {
        question: "Bieten Sie Fassadenreinigung auch für die Bundesbauten in Bern an?",
        answer: "Wir reinigen Fassaden aller Gebäudetypen, von privaten Liegenschaften bis hin zu öffentlichen Gebäuden und Geschäftshäusern. Für Gebäude mit besonderen Anforderungen erstellen wir ein individuelles Reinigungskonzept."
      },
      {
        question: "Kann die Fassade nach der Reinigung vor erneutem Befall geschützt werden?",
        answer: "Ja, wir bieten nach der Reinigung eine professionelle Fassadenimprägnierung an. Diese schützt die Oberfläche vor Feuchtigkeit, Algen und Verschmutzung und verlängert die Intervalle zwischen den Reinigungen deutlich – besonders empfehlenswert für Berner Sandsteinfassaden."
      },
      {
        question: "Wie schnell können Sie eine Besichtigung in Bern durchführen?",
        answer: "Wir besichtigen Ihre Liegenschaft in Bern in der Regel innert 48 Stunden nach Ihrer Anfrage. Die Besichtigung und die anschliessende Offerte sind für Sie komplett kostenlos und unverbindlich."
      }
    ]
  },

  basel: {
    name: "Basel",
    slug: "basel",
    canton: "BS",
    cantonFull: "Basel-Stadt",
    region: "Region Basel",
    population: "180'000",
    landmarks: ["Basler Münster", "Rathaus", "Tinguely-Museum", "Roche Tower", "Messe Basel", "Mittlere Brücke"],
    districts: ["Grossbasel", "Kleinbasel", "St. Johann", "Gundeldingen", "Bruderholz", "Bachletten", "Iselin", "St. Alban", "Breite", "Klybeck", "Kleinhüningen", "Riehen"],
    responseTime: "Innert 48 Stunden",
    introText: "Basel, die Kulturhauptstadt der Schweiz am Dreiländereck, beeindruckt mit einer faszinierenden Mischung aus mittelalterlicher Architektur und zeitgenössischer Baukunst von Weltrang. Von den roten Sandsteinfassaden des Basler Münsters über die prächtigen Jugendstilhäuser in Bachletten bis hin zu den spektakulären Museumsbauten von Herzog & de Meuron – Basels Fassaden erzählen Architekturgeschichte. Doch die Lage am Rhein und das feucht-milde Klima stellen besondere Anforderungen an die Gebäudepflege. Algen, Moos und Flechten finden auf den feuchtigkeitsexponierten Fassaden ideale Bedingungen, während Feinstaub aus Industrie und Verkehr zusätzliche Verschmutzungen verursacht. Die Fassadenreinigungprofis sind Ihr kompetenter Ansprechpartner für Fassadenreinigung in Basel-Stadt. Wir reinigen Hausfassaden in Grossbasel und Kleinbasel gleichermassen sorgfältig und passen unsere Methoden an die jeweilige Fassadenart an. Ob historischer Sandstein im St. Alban-Quartier oder moderner Sichtbeton im Novartis Campus – verlangen Sie noch heute eine kostenlose Offerte.",
    whyUsText: "Basel ist eine Stadt der Kontraste: Mittelalterliche Bauten stehen neben Architektur-Ikonen der Gegenwart. Die Fassadenreinigungprofis beherrschen das gesamte Spektrum der Fassadenreinigung, das diese Vielfalt erfordert. Wir arbeiten mit schonenden Verfahren an den empfindlichen Sandsteinfassaden im Münsterhügel-Quartier und setzen leistungsstarke Techniken an modernen Glas- und Betonfassaden ein. Unser Team kennt die besonderen Anforderungen der Basler Bauvorschriften und arbeitet eng mit Hausverwaltungen und Stockwerkeigentümer-Gemeinschaften zusammen. Wir bieten auch Wartungsverträge für regelmässige Fassadenpflege an, damit Ihre Liegenschaft in Basel dauerhaft einen gepflegten Eindruck macht.",
    areaText: "Unser Einsatzgebiet umfasst den gesamten Kanton Basel-Stadt inklusive der Gemeinden Riehen und Bettingen. Wir reinigen Fassaden in Grossbasel von St. Johann über Bachletten und Bruderholz bis Gundeldingen sowie in Kleinbasel von Klybeck bis zur Breite. Zudem sind wir regelmässig in den grenznahen Gemeinden Allschwil, Binningen, Birsfelden und Muttenz im Einsatz.",
    buildingTypes: "Basels Bausubstanz ist aussergewöhnlich vielfältig: Rotsandstein-Bauten in der Altstadt, prächtige Jugendstil- und Art-Déco-Häuser in Bachletten und am Bruderholz, industrielle Backsteinbauten in Klybeck und Kleinhüningen sowie hochmoderne Architektur von Stararchitekten im Novartis und Roche-Areal. Dazu kommen typische Basler Reihenhäuser mit verputzten Fassaden in Gundeldingen und im Iselin-Quartier.",
    weatherImpact: "Das Basler Klima ist durch die Burgundische Pforte mild und feucht. Die Rheinnähe sorgt für erhöhte Luftfeuchtigkeit, die besonders an Nordfassaden Algen- und Mooswachstum fördert. Zudem bringt der Oberrheingraben im Sommer hohe Temperaturen mit sich, die Putzfassaden durch Temperaturwechsel belasten und Rissbildung begünstigen können.",
    localTips: [
      "In den feuchten Rheinufer-Quartieren (Kleinbasel, St. Alban) sollten Fassaden regelmässig auf Algen- und Moosbefall kontrolliert werden – eine Imprägnierung lohnt sich hier besonders.",
      "Jugendstil-Fassaden in Bachletten und am Bruderholz erfordern besondere Sorgfalt bei der Reinigung – verzierte Elemente dürfen nicht mit Hochdruck behandelt werden.",
      "Nutzen Sie die trockenen Frühlings- und Herbstmonate für Ihre Fassadenreinigung in Basel, um optimale Trocknungsbedingungen zu gewährleisten."
    ],
    faq: [
      {
        question: "Was kostet eine professionelle Fassadenreinigung in Basel?",
        answer: "Die Fassadenreinigung in Basel kostet ab CHF 3.-/m². Für historische Fassaden mit Spezialverfahren kann der Preis höher liegen. Eine genaue Offerte erhalten Sie nach unserer kostenlosen Besichtigung Ihrer Liegenschaft in Basel."
      },
      {
        question: "Reinigen Sie auch Fassaden an denkmalgeschützten Gebäuden in der Basler Altstadt?",
        answer: "Ja, wir sind spezialisiert auf die schonende Reinigung historischer Fassaden. Für denkmalgeschützte Gebäude in Basel verwenden wir ausschliesslich geprüfte Niederdruck-Verfahren und abgestimmte Reinigungsmittel, die den Originalzustand der Bausubstanz erhalten."
      },
      {
        question: "Wie entfernen Sie Algen und Moos von Basler Hausfassaden?",
        answer: "Wir behandeln Algen und Moos mit speziellen Biozid-freien Reinigungsmitteln, die den Bewuchs an der Wurzel abtöten. Anschliessend wird die Fassade schonend gereinigt und optional mit einer Schutzimprägnierung versehen, die Neubefall deutlich verzögert."
      },
      {
        question: "Können Sie auch die Glasfassaden moderner Gebäude in Basel reinigen?",
        answer: "Ja, wir reinigen auch grossflächige Glasfassaden an modernen Gebäuden. Mit professioneller Ausrüstung, Hebebühnen und speziellen Glasreinigern sorgen wir für streifenfreie Sauberkeit an Büro- und Gewerbebauten in Basel."
      },
      {
        question: "Wie schnell sind Sie für eine Besichtigung in Basel verfügbar?",
        answer: "Wir besichtigen Ihre Liegenschaft in Basel innert 48 Stunden nach Ihrer Anfrage. Rufen Sie uns an unter 0800 XXX XXX oder nutzen Sie unser Kontaktformular für eine kostenlose Offerte."
      }
    ]
  },

  luzern: {
    name: "Luzern",
    slug: "luzern",
    canton: "LU",
    cantonFull: "Luzern",
    region: "Zentralschweiz",
    population: "82'000",
    landmarks: ["Kapellbrücke", "Wasserturm", "Löwendenkmal", "KKL Luzern", "Museggmauer", "Vierwaldstättersee"],
    districts: ["Altstadt", "Neustadt", "Hirschmatt-Kleinstadt", "Bramberg-St. Karli", "Littau", "Reussbühl", "Maihof", "Wesemlin", "Würzenbach"],
    responseTime: "Innert 48 Stunden",
    introText: "Luzern, das Tor zur Zentralschweiz, liegt malerisch am Vierwaldstättersee eingebettet zwischen Pilatus und Rigi. Die Stadt besticht durch ihre gut erhaltene Altstadt mit den berühmten bemalten Fassaden an der Weinmarktgasse, den historischen Zunfthäusern am Kapellplatz und den eleganten Hotelbauten entlang der Seepromenade. Doch das Luzerner Klima mit seiner hohen Luftfeuchtigkeit vom See, den häufigen Föhnlagen und den niederschlagsreichen Wintermonaten setzt den Fassaden stark zu. Algenbefall, Moosbildung und Verwitterungsspuren sind in Luzern allgegenwärtig. Die Fassadenreinigungprofis bieten Ihnen professionelle Fassadenreinigung in der ganzen Stadt Luzern und Umgebung. Ob Sie eine bemalte historische Fassade in der Altstadt, ein Mehrfamilienhaus in Littau oder eine Gewerbeliegenschaft in Emmen besitzen – wir bringen Ihre Aussenwand wieder zum Strahlen. Mit unserer Erfahrung in der Gebäudereinigung und unserem Verständnis für die Luzerner Bausubstanz sind wir der richtige Partner für Ihre Fassadenpflege.",
    whyUsText: "Luzern stellt besondere Anforderungen an die Fassadenreinigung: Die Nähe zum See, die wechselhaften Wetterbedingungen und der hohe Anteil historischer Gebäude verlangen Fachwissen und angepasste Methoden. Die Fassadenreinigungprofis bringen genau diese Kompetenz mit. Für die wertvollen Malereifassaden in der Altstadt arbeiten wir ausschliesslich mit Restauratoren-geprüften Verfahren. In den Wohnquartieren Maihof, Wesemlin und Bramberg setzen wir effiziente Reinigungstechniken ein, die Ihre Fassade gründlich säubern und nachhaltig schützen. Unser Versprechen: faire Preise, sorgfältige Arbeit und ein Ergebnis, das Sie überzeugt.",
    areaText: "Unser Einsatzgebiet rund um Luzern umfasst das gesamte Stadtgebiet inklusive Littau und Reussbühl sowie die Nachbargemeinden Kriens, Horw, Emmen, Ebikon, Adligenswil, Meggen und Küssnacht am Rigi. Ob am Seeufer in Meggen oder in den Hanglagen von Kriens – wir erreichen Ihre Liegenschaft zuverlässig und sind auch in der weiteren Agglomeration Luzern regelmässig tätig.",
    buildingTypes: "Luzern vereint historische Altstadthäuser mit kunstvoll bemalten Fassaden, repräsentative Hotelbauten aus der Belle Époque entlang des Schweizerhofquais, solide Mehrfamilienhäuser der Nachkriegszeit in Littau und Reussbühl sowie moderne Überbauungen im Luzerner Süden. In Kriens und Emmen finden sich zudem Industrie- und Gewerbebauten, die regelmässige Fassadenpflege benötigen.",
    weatherImpact: "Das Luzerner Klima ist geprägt von der Seenähe und den häufigen Föhnlagen. Die hohe Luftfeuchtigkeit vom Vierwaldstättersee fördert Algen- und Mooswachstum an schattigen Fassadenseiten. Der Föhn bringt zwar warme, trockene Luft, transportiert aber auch Feinstaubpartikel aus dem Mittelland, die sich als graue Schicht auf hellen Verputzfassaden ablagern.",
    localTips: [
      "Bemalte Fassaden in der Luzerner Altstadt dürfen nur von spezialisierten Fachleuten gereinigt werden – fragen Sie uns nach unserem Schonverfahren für historische Malereien.",
      "In seenahen Lagen wie am Schweizerhofquai oder in Meggen empfehlen wir eine hydrophobe Imprägnierung nach der Reinigung, um die Fassade vor Feuchtigkeit zu schützen.",
      "Nach dem Winter ist der ideale Zeitpunkt für eine Fassadenreinigung in Luzern – so beseitigen Sie Russablagerungen der Heizperiode und beugen der Algenbildung im feuchten Frühjahr vor."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung in Luzern?",
        answer: "Die professionelle Fassadenreinigung in Luzern kostet ab CHF 3.-/m². Für spezielle Oberflächen wie historische Malereifassaden oder Naturstein erstellen wir ein individuelles Angebot. Die Besichtigung und Offerte sind kostenlos."
      },
      {
        question: "Können Sie Fassaden in der Luzerner Altstadt reinigen?",
        answer: "Ja, wir sind auf die Reinigung historischer Fassaden spezialisiert. In der Luzerner Altstadt arbeiten wir mit besonders schonenden Verfahren, die die wertvollen Fassadenmalereien und den historischen Verputz nicht beschädigen."
      },
      {
        question: "Wie wirkt sich das Seeklima auf Luzerner Fassaden aus?",
        answer: "Die hohe Luftfeuchtigkeit vom Vierwaldstättersee begünstigt Algen- und Moosbildung, besonders auf Nord- und Westfassaden. Wir empfehlen Luzerner Liegenschaftsbesitzern regelmässige Kontrollen und bei Bedarf eine professionelle Reinigung mit anschliessender Schutzbehandlung."
      },
      {
        question: "Bieten Sie Fassadenreinigung auch in Kriens und Emmen an?",
        answer: "Ja, unser Einsatzgebiet umfasst neben der Stadt Luzern auch Kriens, Emmen, Horw, Ebikon und weitere Gemeinden in der Agglomeration. Wir sind innert 48 Stunden für eine kostenlose Besichtigung bei Ihnen."
      },
      {
        question: "Wie schütze ich meine Fassade in Luzern nach der Reinigung?",
        answer: "Wir bieten eine professionelle Fassadenimprägnierung an, die Ihre Aussenwand vor Feuchtigkeit, Algen und Schmutz schützt. Besonders in Luzern mit dem feuchten Seeklima ist diese Schutzbehandlung eine lohnende Investition, die den nächsten Reinigungsintervall deutlich verlängert."
      },
      {
        question: "Arbeiten Sie auch an schwer zugänglichen Fassaden?",
        answer: "Ja, wir verfügen über Hebebühnen und Gerüstlösungen für schwer zugängliche Fassaden. In der Luzerner Altstadt, wo enge Gassen den Zugang erschweren, setzen wir kompakte Arbeitsbühnen und Seilzugangstechnik ein."
      }
    ]
  },

  baselland: {
    name: "Baselland",
    slug: "baselland",
    canton: "BL",
    cantonFull: "Basel-Landschaft",
    region: "Nordwestschweiz",
    population: "290'000",
    landmarks: ["Augusta Raurica", "Schloss Wildenstein", "Wasserfallen", "Ergolz-Tal", "Schloss Ebenrain", "Gempenplateau"],
    districts: ["Liestal", "Reinach", "Muttenz", "Pratteln", "Allschwil", "Binningen", "Oberwil", "Birsfelden", "Laufen", "Sissach", "Gelterkinden", "Waldenburg"],
    responseTime: "Innert 48 Stunden",
    introText: "Der Kanton Basel-Landschaft, liebevoll Baselbiet genannt, erstreckt sich von den dicht besiedelten Vororten Basels über das Ergolz-Tal bis in die ländlichen Gebiete des oberen Baselbiets. Mit rund 290'000 Einwohnern ist der Kanton dicht besiedelt und verfügt über einen vielfältigen Gebäudebestand. In Allschwil, Binningen und Reinach stehen moderne Wohnüberbauungen neben gepflegten Einfamilienhausquartieren, während in Liestal, der Kantonshauptstadt, eine charmante Altstadt mit historischen Fassaden das Ortsbild prägt. Pratteln und Muttenz sind als Industrie- und Logistikstandorte bekannt und haben entsprechend viele Gewerbebauten. Die Fassadenreinigungprofis bieten im gesamten Kanton Baselland professionelle Fassadenreinigung und Gebäudepflege an. Von der Algenentfernung an Ihrem Einfamilienhaus in Oberwil über die Reinigung einer Gewerbefassade in Pratteln bis zur schonenden Pflege von Altstadt-Fassaden in Liestal – wir kommen zu Ihnen und erstellen eine massgeschneiderte Lösung. Profitieren Sie von unserer regionalen Präsenz und unserer Erfahrung mit den typischen Baselbieter Bauweisen.",
    whyUsText: "Im Baselbiet kennen wir uns aus: Die typischen Einfamilienhäuser mit verputzten Fassaden in den Agglo-Gemeinden wie Reinach, Allschwil und Binningen erfordern andere Reinigungsmethoden als die historischen Fachwerkhäuser in Sissach oder die Industriebauten in Pratteln. Die Fassadenreinigungprofis passen ihre Methoden an jeden Gebäudetyp an. Wir bieten zudem attraktive Konditionen für Stockwerkeigentümer-Gemeinschaften und Liegenschaftsverwaltungen, die mehrere Objekte im Baselbiet betreuen. Unsere kurzen Anfahrtswege im Kanton garantieren eine schnelle Verfügbarkeit und halten die Kosten tief.",
    areaText: "Wir sind im gesamten Kanton Basel-Landschaft tätig – von den stadtnahen Gemeinden Allschwil, Binningen, Oberwil, Reinach, Muttenz und Pratteln über die Kantonshauptstadt Liestal bis ins obere Baselbiet nach Sissach, Gelterkinden und Waldenburg. Auch das Laufental mit Laufen und Zwingen gehört zu unserem festen Einsatzgebiet. Kurze Wege bedeuten schnelle Reaktionszeiten für Ihre Fassadenreinigung.",
    buildingTypes: "Das Baselbiet zeigt einen typisch agglomerationsnahen Gebäudemix: In den unteren Gemeinden dominieren Mehrfamilienhäuser und Wohnblöcke der 1960er- bis 1990er-Jahre mit verputzten Fassaden, ergänzt durch neuere Wohnüberbauungen. In Liestal und den Dörfern des Oberbaselbiet finden sich Altstadthäuser mit Fachwerk und historischem Verputz. Pratteln und Muttenz weisen einen hohen Anteil an Industrie- und Gewerbefassaden auf.",
    weatherImpact: "Das Baselbiet profitiert vom milden Klima des Oberrheingrabens, ist aber auch den typischen Nebel- und Feuchtigkeitsphasen des Mittellandes ausgesetzt. Besonders in den Tallagen des Ergolz-Tals und im Birstal begünstigt die Staunässe im Winter die Bildung von Algen und Moos an schattigen Hausfassaden.",
    localTips: [
      "In den Agglo-Gemeinden Allschwil, Reinach und Binningen sind Gemeinschafts-Reinigungsaufträge für ganze Überbauungen besonders kosteneffizient – fragen Sie uns nach Mengenrabatten.",
      "Fachwerk-Fassaden in Liestal und den Dörfern des Oberbaselbiet bedürfen einer besonders schonenden Reinigung – Hochdruck ist hier nicht geeignet.",
      "Lassen Sie nach der Reinigung eine Fassadenschutzbehandlung auftragen, um die feuchtigkeitsbedingte Algenbildung in den Tallagen des Baselbiets zu verlangsamen."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung im Kanton Baselland?",
        answer: "Die Fassadenreinigung im Baselbiet kostet ab CHF 3.-/m². Für grössere Liegenschaften oder Mehrfachaufträge bieten wir attraktive Mengenrabatte. Kontaktieren Sie uns für eine kostenlose Offerte – wir besichtigen Ihre Liegenschaft im gesamten Kanton."
      },
      {
        question: "In welchen Gemeinden im Baselbiet sind Sie tätig?",
        answer: "Wir sind in allen Gemeinden des Kantons Basel-Landschaft tätig, von Allschwil und Binningen über Liestal und Sissach bis nach Laufen und Waldenburg. Unser Team kennt die verschiedenen Bauweisen und Anforderungen im gesamten Baselbiet."
      },
      {
        question: "Reinigen Sie auch Gewerbefassaden in Pratteln und Muttenz?",
        answer: "Ja, wir reinigen Gewerbe- und Industriefassaden aller Art. In Pratteln und Muttenz sind wir regelmässig im Einsatz und kennen die Anforderungen der verschiedenen Industrie- und Logistikbauten in der Region."
      },
      {
        question: "Bieten Sie Wartungsverträge für Liegenschaften im Baselbiet an?",
        answer: "Ja, wir bieten Wartungsverträge für regelmässige Fassadenreinigung an. Besonders für Liegenschaftsverwaltungen und Stockwerkeigentümer-Gemeinschaften im Baselbiet ist dies eine kosteneffiziente Lösung für dauerhaft gepflegte Fassaden."
      },
      {
        question: "Wie lange dauert eine Fassadenreinigung an einem Einfamilienhaus im Baselbiet?",
        answer: "Ein typisches Einfamilienhaus im Baselbiet mit ca. 120-180 m² Fassadenfläche reinigen wir in der Regel innerhalb eines Arbeitstages. Bei stärkerem Algen- oder Moosbefall kann eine Vorbehandlung nötig sein, die einen zusätzlichen Tag erfordert."
      },
      {
        question: "Wie erhalte ich eine kostenlose Offerte für meine Liegenschaft im Baselbiet?",
        answer: "Rufen Sie uns an unter 0800 XXX XXX oder füllen Sie unser Online-Formular aus. Wir melden uns innert 24 Stunden und vereinbaren einen Besichtigungstermin an Ihrer Liegenschaft im Baselbiet – komplett kostenlos und unverbindlich."
      }
    ]
  },

  ostschweiz: {
    name: "Ostschweiz",
    slug: "ostschweiz",
    canton: "SG/TG/AR/AI",
    cantonFull: "St. Gallen / Thurgau / Appenzell",
    region: "Ostschweiz",
    population: "500'000+",
    landmarks: ["Stiftsbibliothek St. Gallen", "Bodensee", "Säntis", "Schloss Arbon", "Schloss Frauenfeld", "Appenzeller Landsgemeindeplatz"],
    districts: ["St. Gallen", "Frauenfeld", "Arbon", "Rorschach", "Herisau", "Appenzell", "Wil", "Gossau", "Romanshorn", "Kreuzlingen", "Amriswil", "Weinfelden"],
    responseTime: "Innert 48 Stunden",
    introText: "Die Ostschweiz ist eine der landschaftlich und architektonisch vielfältigsten Regionen der Schweiz. Von den urbanen Zentren St. Gallen und Frauenfeld über die Bodenseestädte Arbon, Rorschach und Kreuzlingen bis in die traditionellen Dörfer des Appenzellerlandes – die Region bietet eine einzigartige Bandbreite an Gebäudetypen und Fassadenarten. Die historischen Erker und Stickereifassaden in der St. Galler Altstadt, die Fachwerkhäuser im Appenzell, die Weinbauernhäuser im Thurgau und die modernen Wohnsiedlungen in den Bodenseegemeinden – sie alle benötigen professionelle Fassadenpflege. Die Fassadenreinigungprofis sind Ihr regionaler Partner für Fassadenreinigung in der gesamten Ostschweiz. Wir verstehen die besonderen klimatischen Bedingungen der Region, von der Bodenseefeuchtigkeit bis zum Alpstein-Föhn, und passen unsere Reinigungsverfahren entsprechend an. Ob Algenbefall an Ihrem Haus in Rorschach, verschmutzte Gewerbefassaden in Wil oder verwitterter Verputz in Herisau – wir machen Ihre Fassade wieder sauber.",
    whyUsText: "Als Fassadenreiniger in der Ostschweiz decken wir ein grosses Gebiet ab und kennen die regionalen Besonderheiten genau. Die Bodenseeregion mit ihrer hohen Luftfeuchtigkeit erfordert andere Massnahmen als die höher gelegenen Appenzeller Gemeinden mit ihren extremen Wetterschwankungen. Wir bieten massgeschneiderte Lösungen für jeden Standort. Für Stockwerkeigentümer-Gemeinschaften und Liegenschaftsverwaltungen in der Ostschweiz haben wir attraktive Rahmenverträge. Unsere Teams sind in der gesamten Region stationiert, sodass wir kurze Anfahrtswege und schnelle Reaktionszeiten garantieren können.",
    areaText: "Unser Einsatzgebiet Ostschweiz umfasst die Kantone St. Gallen, Thurgau, Appenzell Ausserrhoden und Appenzell Innerrhoden. Von Kreuzlingen am Bodensee über Frauenfeld und St. Gallen bis nach Appenzell und ins Rheintal – wir kommen zu Ihnen. Wichtige Einsatzorte sind St. Gallen, Wil, Gossau, Rorschach, Arbon, Romanshorn, Frauenfeld, Kreuzlingen, Weinfelden, Amriswil, Herisau und Appenzell.",
    buildingTypes: "Die Ostschweiz bietet eine bemerkenswerte Gebäudevielfalt: Die berühmten Erkerhäuser und Textilpaläste in St. Gallen, traditionelle Appenzeller Holzhäuser mit kunstvollen Fassadenmalereien, Thurgauer Riegelhäuser mit Fachwerk, stattliche Bodensee-Villen in Arbon und Rorschach sowie zeitgenössische Wohn- und Gewerbebauten in den wachsenden Agglomerationen Wil, Gossau und Frauenfeld.",
    weatherImpact: "Das Ostschweizer Klima variiert stark: Am Bodensee herrscht feuchtes, mildes Klima mit Nebellagen, das Algenbildung stark fördert. In den höheren Lagen des Appenzells und des Toggenburgs sorgen Schnee, Frost und Föhnwinde für besondere Beanspruchung der Fassaden. Der Säntis-Föhn kann Staubpartikel weiträumig verteilen.",
    localTips: [
      "Erkerhäuser in der St. Galler Altstadt erfordern besondere Sorgfalt bei der Reinigung – die verzierten Holz- und Stuckelemente müssen mit Handarbeit und Spezialreinigern behandelt werden.",
      "In der feuchten Bodenseeregion (Arbon, Rorschach, Kreuzlingen) ist eine Fassadenimprägnierung nach der Reinigung besonders empfehlenswert, um Algenbefall vorzubeugen.",
      "Appenzeller Holzfassaden mit Schindeln brauchen spezielle Holzreiniger und Holzschutz – fragen Sie uns nach unserem Kombi-Angebot Reinigung und Holzschutz."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung in der Ostschweiz?",
        answer: "Die Kosten für Fassadenreinigung in der Ostschweiz beginnen ab CHF 3.-/m². Der Preis richtet sich nach Fassadentyp, Verschmutzungsgrad und Zugänglichkeit. Wir erstellen nach einer kostenlosen Besichtigung eine verbindliche Offerte für Ihre Liegenschaft."
      },
      {
        question: "In welchen Städten der Ostschweiz sind Sie tätig?",
        answer: "Wir sind in der gesamten Ostschweiz tätig: St. Gallen, Frauenfeld, Wil, Gossau, Rorschach, Arbon, Romanshorn, Kreuzlingen, Weinfelden, Amriswil, Herisau, Appenzell und allen weiteren Gemeinden der Kantone SG, TG, AR und AI."
      },
      {
        question: "Reinigen Sie auch Appenzeller Holzfassaden?",
        answer: "Ja, wir sind erfahren in der Reinigung und Pflege von Appenzeller Holzfassaden und Schindeln. Wir verwenden spezielle Holzreiniger, die das Material schonen, und bieten auch Holzschutzbehandlungen nach der Reinigung an."
      },
      {
        question: "Wie gehen Sie mit den historischen Erkerhäusern in St. Gallen um?",
        answer: "Die berühmten St. Galler Erker reinigen wir ausschliesslich von Hand mit schonenden Reinigungsmitteln. Hochdruck kommt an diesen wertvollen Fassadenelementen nicht zum Einsatz. Wir stimmen unsere Methoden mit den Vorgaben der Denkmalpflege ab."
      },
      {
        question: "Bieten Sie auch Fassadenreinigung für Gewerbebauten in der Ostschweiz an?",
        answer: "Ja, wir reinigen Gewerbe-, Industrie- und Geschäftsfassaden in der gesamten Ostschweiz. Gerade für Unternehmen in den Wirtschaftsräumen Wil, St. Gallen und Frauenfeld ist eine saubere Fassade eine wichtige Visitenkarte."
      },
      {
        question: "Wie erhalte ich eine kostenlose Offerte in der Ostschweiz?",
        answer: "Kontaktieren Sie uns unter 0800 XXX XXX oder über unser Online-Formular. Wir vereinbaren innert 48 Stunden einen Besichtigungstermin an Ihrer Liegenschaft in der Ostschweiz und erstellen eine unverbindliche Offerte."
      }
    ]
  },

  aargau: {
    name: "Aargau",
    slug: "aargau",
    canton: "AG",
    cantonFull: "Aargau",
    region: "Mittelland",
    population: "700'000",
    landmarks: ["Schloss Habsburg", "Schloss Lenzburg", "Kloster Wettingen", "Altstadt Aarau", "Thermalbad Baden", "Reuss-Aue"],
    districts: ["Aarau", "Baden", "Wettingen", "Brugg", "Lenzburg", "Wohlen", "Rheinfelden", "Zofingen", "Oftringen", "Windisch", "Spreitenbach", "Muri"],
    responseTime: "Innert 48 Stunden",
    introText: "Der Kanton Aargau liegt im Herzen der Schweiz und ist mit rund 700'000 Einwohnern einer der bevölkerungsreichsten Kantone. Von der Kantonshauptstadt Aarau mit ihren berühmten Dachlandschaften und bemalten Giebeln über die historische Bäderstadt Baden bis zum Logistikzentrum Spreitenbach – der Aargau bietet eine enorme Vielfalt an Gebäuden und Fassaden. Die zentrale Lage zwischen Zürich, Basel, Bern und Luzern macht den Kanton zu einem attraktiven Wohn- und Wirtschaftsstandort mit stetig wachsendem Immobilienbestand. Die Fassadenreinigungprofis sind im gesamten Kanton Aargau für Sie da. Ob Sie eine verputzte Fassade in Wettingen pflegen lassen, Algenbefall an Ihrem Haus in Lenzburg entfernen oder die Aussenwand Ihrer Gewerbeliegenschaft in Oftringen reinigen möchten – unser erfahrenes Team bietet Ihnen professionelle Fassadenreinigung mit modernster Technik. Wir kennen die typischen Aargauer Bauweisen und die klimatischen Bedingungen des Mittellandes und stimmen unsere Reinigungsverfahren darauf ab. Verlangen Sie noch heute eine kostenlose Offerte für Ihre Liegenschaft im Aargau.",
    whyUsText: "Der Kanton Aargau ist gross und vielfältig – und genauso vielfältig sind unsere Reinigungslösungen. Ob Altstadt-Sanierung in Aarau, Fassadenpflege an einer Wohnüberbauung in Wettingen oder Industriereinigung in Brugg – wir bringen die passende Expertise mit. Als regional verankertes Unternehmen halten wir die Anfahrtswege im Aargau kurz und die Kosten fair. Wir arbeiten eng mit Hausverwaltungen und Immobiliengesellschaften zusammen und bieten massgeschneiderte Wartungsverträge für grössere Portfolios. Unsere Methoden sind umweltschonend, unsere Preise transparent und unser Service zuverlässig.",
    areaText: "Wir decken den gesamten Kanton Aargau ab: Von Rheinfelden und Möhlin im Fricktal über Baden, Wettingen und Spreitenbach im Limmattal bis nach Aarau, Lenzburg und Wohlen im Seetal und Freiamt. Auch Zofingen und Oftringen im oberen Wiggertal sowie Brugg und Windisch im Eigenamt gehören zu unserem festen Einzugsgebiet. Im ganzen Kanton garantieren wir kurze Reaktionszeiten.",
    buildingTypes: "Der Aargau bietet eine für das Schweizer Mittelland typische Gebäudestruktur: Zahlreiche Einfamilienhäuser und Reihenhäuser mit verputzten Fassaden in den Wohngemeinden, historische Altstadthäuser mit bemalten Fassaden in Aarau und Bremgarten, moderne Wohn- und Geschäftshäuser in Baden und Wettingen sowie Industrie- und Logistikbauten entlang der Autobahn-Achsen in Spreitenbach, Oftringen und Lenzburg.",
    weatherImpact: "Das Aargauer Mittellandklima zeichnet sich durch feuchte, nebelreiche Winter und warme Sommer aus. Die Staunässe im Flachland begünstigt Moos- und Algenbildung besonders in den Flusstälern von Aare, Reuss und Limmat. Zudem verursacht die hohe Verkehrsdichte entlang der Autobahnen Feinstaubablagerungen auf Fassaden.",
    localTips: [
      "Liegenschaften entlang der Verkehrsachsen (A1, A2, A3) im Aargau sind besonders von Russablagerungen betroffen – eine jährliche Kontrolle ist empfehlenswert.",
      "Die berühmten bemalten Dachuntersichten und Giebel in Aarau sollten nur von Spezialisten gereinigt werden – wir kennen die richtigen Verfahren für diese Aargauer Besonderheit.",
      "Für Stockwerkeigentümer-Gemeinschaften in den grossen Wohnüberbauungen (Baden, Wettingen, Spreitenbach) bieten wir kostensparende Sammelaufträge an."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung im Kanton Aargau?",
        answer: "Die Fassadenreinigung im Aargau beginnt ab CHF 3.-/m². Da wir im gesamten Kanton tätig sind und kurze Anfahrtswege haben, können wir wettbewerbsfähige Preise anbieten. Für eine genaue Offerte besichtigen wir Ihre Liegenschaft kostenlos."
      },
      {
        question: "In welchen Aargauer Gemeinden bieten Sie Fassadenreinigung an?",
        answer: "Wir sind in allen Gemeinden des Kantons Aargau tätig – von Rheinfelden über Baden und Aarau bis Zofingen. Egal wo im Kanton Ihre Liegenschaft steht, wir kommen zu Ihnen und erstellen eine kostenlose Offerte."
      },
      {
        question: "Reinigen Sie auch die bemalten Fassaden in der Aarauer Altstadt?",
        answer: "Ja, wir sind erfahren in der schonenden Reinigung von Fassadenmalereien und verzierten Giebeln. In der Aarauer Altstadt arbeiten wir mit besonderer Sorgfalt und verwenden nur geprüfte Verfahren, die die historische Substanz schützen."
      },
      {
        question: "Bieten Sie Fassadenreinigung für Industrie- und Gewerbebauten im Aargau an?",
        answer: "Ja, wir reinigen Fassaden aller Gebäudetypen, einschliesslich Industrie- und Gewerbebauten. Gerade in den Wirtschaftszentren Baden, Lenzburg, Spreitenbach und Oftringen sind wir regelmässig im Einsatz."
      },
      {
        question: "Wie oft sollte man eine Fassade im Aargau reinigen lassen?",
        answer: "Im Aargauer Mittelland empfehlen wir eine professionelle Fassadenreinigung alle 5-8 Jahre. An stark befahrenen Strassen oder in feuchten Lagen kann ein kürzerer Intervall sinnvoll sein. Wir beraten Sie gerne individuell."
      },
      {
        question: "Können Sie eine kostenlose Besichtigung im Aargau durchführen?",
        answer: "Ja, wir besichtigen Ihre Liegenschaft im Aargau innert 48 Stunden kostenlos und unverbindlich. Rufen Sie uns an unter 0800 XXX XXX oder nutzen Sie unser Online-Kontaktformular."
      }
    ]
  },

  solothurn: {
    name: "Solothurn",
    slug: "solothurn",
    canton: "SO",
    cantonFull: "Solothurn",
    region: "Mittelland",
    population: "17'000 (Kanton: 280'000)",
    landmarks: ["St.-Ursen-Kathedrale", "Solothurner Altstadt", "Verenaschlucht", "Weissenstein", "Schloss Waldegg", "Aare-Ufer"],
    districts: ["Solothurn Altstadt", "Solothurn West", "Zuchwil", "Biberist", "Derendingen", "Grenchen", "Olten", "Trimbach", "Balsthal", "Dornach", "Breitenbach"],
    responseTime: "Innert 48 Stunden",
    introText: "Solothurn, die schönste Barockstadt der Schweiz, begeistert mit einer hervorragend erhaltenen Altstadt, deren Architektur von der Zahl Elf geprägt ist – elf Kirchen, elf Brunnen, elf Türme. Die prachtvollen Barockfassaden mit ihren Stuckverzierungen, die imposante St.-Ursen-Kathedrale und die stattlichen Patrizierhäuser am Aarebord sind architektonische Juwelen, die besonderer Pflege bedürfen. Doch Solothurn ist mehr als die Barockstadt: Der Kanton erstreckt sich von Grenchen und Biel im Westen über Olten und Trimbach bis nach Dornach im Norden und bietet einen vielfältigen Gebäudebestand. Die Fassadenreinigungprofis sind Ihr kompetenter Partner für Fassadenreinigung in der Stadt und im Kanton Solothurn. Wir verstehen die empfindliche Barockbausubstanz der Altstadt genauso wie die Anforderungen moderner Wohnüberbauungen in Zuchwil oder Gewerbebauten in Olten. Unsere schonenden Reinigungsmethoden bewahren den historischen Charakter Ihrer Liegenschaft und entfernen Algen, Moos, Russ und Verschmutzungen zuverlässig. Holen Sie sich Ihre kostenlose Offerte.",
    whyUsText: "Solothurns Barockarchitektur verlangt höchste Sorgfalt bei der Fassadenreinigung. Stuckelemente, Sandsteinornamente und historische Putzoberflächen können bei unsachgemässer Behandlung irreparabel beschädigt werden. Die Fassadenreinigungprofis setzen auf bewährte Niederdruck- und Dampfreinigungsverfahren, die schonend und dennoch gründlich wirken. Ausserhalb der Altstadt bieten wir in Gemeinden wie Zuchwil, Biberist, Grenchen und Olten effiziente Fassadenreinigung für alle Gebäudetypen. Wir beraten Sie ehrlich, arbeiten termingerecht und garantieren Ihnen einen fairen Preis ohne Überraschungen.",
    areaText: "Unser Einsatzgebiet umfasst die Stadt Solothurn, die umliegenden Gemeinden Zuchwil, Biberist, Derendingen und Bellach sowie die wichtigen Zentren Grenchen, Olten und Dornach. Im gesamten Kanton Solothurn sind wir für Sie unterwegs – vom Wasseramt über den Bucheggberg bis ins Schwarzbubenland und das obere Gäu mit Balsthal und Oensingen.",
    buildingTypes: "Die Stadt Solothurn besticht durch prachtvolle Barockbauten mit Stuckfassaden und Sandsteinelementen. In den Vororten Zuchwil, Biberist und Derendingen finden sich Wohnsiedlungen der Nachkriegszeit sowie neuere Überbauungen. Grenchen prägt ein Mix aus Uhrenindustrie-Bauten und Wohnhäusern, während Olten als Verkehrsknotenpunkt vielfältige Geschäfts- und Gewerbefassaden aufweist. Im Schwarzbubenland stehen traditionelle Bauernhäuser neben modernen Einfamilienhäusern.",
    weatherImpact: "Das Solothurner Mittellandklima mit kalten, feuchten Wintern und dem häufigen Juranebel begünstigt die Bildung von Algen und Moos auf Fassaden. Besonders entlang der Aare und in den Juratälern ist die Luftfeuchtigkeit hoch. Die Kalksteinpartikel aus dem nahen Jura können sich zudem als weisslicher Belag auf Fassaden ablagern.",
    localTips: [
      "Barockfassaden in der Solothurner Altstadt dürfen ausschliesslich mit Niederdruck und pH-neutralen Mitteln gereinigt werden – Stuckelemente sind äusserst empfindlich.",
      "In den feuchten Lagen entlang der Aare (Zuchwil, Biberist) empfehlen wir eine Schutzimprägnierung nach der Reinigung, um die Fassade langfristig vor Algenbefall zu bewahren.",
      "Für Uhrenindustrie-Gebäude und Gewerbebauten in Grenchen bieten wir spezielle Industriereinigungsprogramme an, die auch hartnäckige Verschmutzungen entfernen."
    ],
    faq: [
      {
        question: "Was kostet eine Fassadenreinigung in Solothurn?",
        answer: "Die Fassadenreinigung in Solothurn und Umgebung kostet ab CHF 3.-/m². Für historische Barockfassaden mit Stuckelementen kann der Preis aufgrund des Spezialverfahrens höher liegen. Die Besichtigung und Offerte sind immer kostenlos."
      },
      {
        question: "Reinigen Sie die Barockfassaden in der Solothurner Altstadt?",
        answer: "Ja, wir sind auf die schonende Reinigung historischer Fassaden spezialisiert. Für die wertvollen Solothurner Barockfassaden verwenden wir Niederdruck-Verfahren und Dampfreinigung, die Stuck, Sandstein und historischen Verputz nicht beschädigen."
      },
      {
        question: "Sind Sie auch in Olten und Grenchen tätig?",
        answer: "Ja, unser Einsatzgebiet umfasst den gesamten Kanton Solothurn, einschliesslich Olten, Grenchen, Dornach und alle weiteren Gemeinden. Wir sind innert 48 Stunden für eine Besichtigung bei Ihnen."
      },
      {
        question: "Wie entfernen Sie Algen und Moos von Fassaden in Solothurn?",
        answer: "Wir behandeln Algen und Moos zunächst mit einem biologisch abbaubaren Spezialreiniger, der den Bewuchs abtötet. Anschliessend wird die Fassade schonend gereinigt. Optional bieten wir eine Schutzimprägnierung an, die Neubefall deutlich verzögert."
      },
      {
        question: "Bieten Sie Fassadenreinigung für Mehrfamilienhäuser in Zuchwil und Biberist an?",
        answer: "Ja, wir reinigen regelmässig Mehrfamilienhäuser und Wohnsiedlungen in Zuchwil, Biberist und den weiteren Vororten Solothurns. Für Stockwerkeigentümer-Gemeinschaften erstellen wir gerne eine Offerte mit attraktiven Konditionen."
      }
    ]
  },

  thurgau: {
    name: "Thurgau",
    slug: "thurgau",
    canton: "TG",
    cantonFull: "Thurgau",
    region: "Ostschweiz",
    population: "280'000",
    landmarks: ["Schloss Frauenfeld", "Kartause Ittingen", "Bodensee-Ufer", "Schloss Arenenberg", "Altstadt Stein am Rhein", "Untersee"],
    districts: ["Frauenfeld", "Kreuzlingen", "Weinfelden", "Amriswil", "Arbon", "Romanshorn", "Münchwilen", "Bischofszell", "Diessenhofen", "Steckborn", "Sirnach", "Aadorf"],
    responseTime: "Innert 48 Stunden",
    introText: "Der Kanton Thurgau, zwischen Bodensee und der Thur gelegen, ist bekannt für seine Obstgärten, seine malerischen Fachwerkdörfer und seine zunehmende wirtschaftliche Dynamik. Die Kantonshauptstadt Frauenfeld, die Bodenseestädte Kreuzlingen, Romanshorn und Arbon sowie das Weinbauzentrum Weinfelden bilden die urbanen Schwerpunkte. Die Thurgauer Architektur ist geprägt von traditionellen Riegelhäusern mit Fachwerk, stattlichen Weinbauernhäusern und einer wachsenden Zahl moderner Wohnbauten in den Agglomerationsgemeinden. Besonders die Fachwerkfassaden, die den Charme vieler Thurgauer Ortskerne ausmachen, benötigen regelmässige und fachgerechte Pflege. Die Fassadenreinigungprofis sind Ihr Spezialist für Fassadenreinigung im gesamten Kanton Thurgau. Wir entfernen Algen, Moos und Verschmutzungen von allen Fassadentypen – vom Thurgauer Riegelhaus über das verputzte Einfamilienhaus bis zum Gewerbekomplex. Unser Team kennt die klimatischen Besonderheiten des Bodenseeraums und die speziellen Anforderungen der Thurgauer Baukultur. Fordern Sie jetzt Ihre kostenlose Offerte an.",
    whyUsText: "Im Thurgau verbinden wir traditionelles Handwerk mit moderner Reinigungstechnik. Die zahlreichen Fachwerkhäuser im Kanton erfordern besondere Sorgfalt: Holzelemente, Lehmausfachungen und historischer Verputz vertragen keine aggressiven Methoden. Wir setzen auf schonende Reinigungsverfahren, die das Fachwerk bewahren und die Fassade gründlich säubern. Für moderne Wohnbauten und Gewerbeliegenschaften in Frauenfeld, Kreuzlingen und Weinfelden bieten wir effiziente Lösungen zu fairen Preisen. Unsere Präsenz im gesamten Kanton sorgt für kurze Anfahrtswege und schnelle Verfügbarkeit.",
    areaText: "Wir sind im gesamten Kanton Thurgau im Einsatz: Von Kreuzlingen und Tägerwilen am Untersee über Romanshorn und Arbon am Obersee bis ins Hinterland nach Frauenfeld, Weinfelden, Amriswil und Münchwilen. Auch die kleineren Gemeinden wie Bischofszell, Diessenhofen, Steckborn, Sirnach und Aadorf gehören zu unserem festen Einsatzgebiet.",
    buildingTypes: "Der Thurgau besticht durch seine Riegelhäuser (Fachwerkhäuser), die in vielen Ortskernen das Bild prägen. Daneben finden sich stattliche Weinbauernhäuser mit grossen Fassadenflächen, solide Wohnbauten aus dem 20. Jahrhundert in den Agglomerationsgemeinden und zunehmend moderne Neubauten. In Frauenfeld und Kreuzlingen gibt es zudem Geschäfts- und Verwaltungsbauten, die regelmässige Fassadenpflege benötigen.",
    weatherImpact: "Das Thurgauer Klima ist stark vom Bodensee geprägt: Milde, feuchte Winter mit häufigem Nebel und warme Sommer fördern das Wachstum von Algen und Moos auf Fassaden. Die Bodenseefeuchtigkeit hält sich besonders in den Ufergemeinden hartnäckig. In den Wintermonaten kann Frost die Fassaden zusätzlich belasten und Rissbildungen im Verputz verursachen.",
    localTips: [
      "Thurgauer Riegelhäuser benötigen eine kombinierte Reinigung: Holzelemente werden mit Spezialreinigern behandelt, verputzte Flächen mit angepasstem Druck gereinigt.",
      "In den Bodensee-Ufergemeinden (Kreuzlingen, Romanshorn, Arbon) ist eine Fassadenimprägnierung besonders lohnend, da die Seefeuchtigkeit Algenbildung stark begünstigt.",
      "Planen Sie die Fassadenreinigung Ihres Thurgauer Hauses im Frühjahr – nach dem Winter zeigen sich Frostschäden und Feuchtigkeitsspuren am deutlichsten und können gleich mitbehandelt werden."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung im Kanton Thurgau?",
        answer: "Die Fassadenreinigung im Thurgau startet ab CHF 3.-/m². Für Fachwerkhäuser mit Spezialbehandlung erstellen wir ein individuelles Angebot. Die Besichtigung und Offerte sind kostenlos – kontaktieren Sie uns für einen Termin."
      },
      {
        question: "Können Sie Thurgauer Riegelhäuser reinigen, ohne das Fachwerk zu beschädigen?",
        answer: "Ja, wir sind erfahren in der schonenden Reinigung von Fachwerkhäusern. Wir behandeln Holzelemente separat mit speziellen Holzreinigern und verwenden für die verputzten Ausfachungen angepasste Niederdruckverfahren. So bleibt der Charakter Ihres Riegelhauses erhalten."
      },
      {
        question: "In welchen Thurgauer Gemeinden sind Sie tätig?",
        answer: "Wir sind im gesamten Kanton Thurgau tätig – von Kreuzlingen über Frauenfeld und Weinfelden bis nach Amriswil, Arbon, Romanshorn und allen weiteren Gemeinden. Wir kommen zu Ihnen, egal wo im Thurgau Ihre Liegenschaft steht."
      },
      {
        question: "Wie wirkt sich das Bodenseeklima auf Fassaden im Thurgau aus?",
        answer: "Die hohe Luftfeuchtigkeit vom Bodensee begünstigt Algen- und Mooswachstum, besonders auf Nord- und Westfassaden. Wir empfehlen Thurgauer Liegenschaftsbesitzern eine regelmässige Fassadenkontrolle und bei Bedarf eine professionelle Reinigung mit Schutzbehandlung."
      },
      {
        question: "Bieten Sie Wartungsverträge für Thurgauer Liegenschaften an?",
        answer: "Ja, wir bieten Wartungsverträge mit regelmässiger Fassadenkontrolle und -reinigung an. Das ist besonders für Hausverwaltungen und Stockwerkeigentümer-Gemeinschaften im Thurgau attraktiv und sichert dauerhaft gepflegte Fassaden zu planbaren Kosten."
      },
      {
        question: "Wie schnell können Sie eine Besichtigung im Thurgau durchführen?",
        answer: "Wir besichtigen Ihre Liegenschaft im Thurgau in der Regel innert 48 Stunden nach Ihrer Anfrage. Die Besichtigung ist kostenlos. Rufen Sie uns an unter 0800 XXX XXX oder senden Sie uns eine Online-Anfrage."
      }
    ]
  },

  zug: {
    name: "Zug",
    slug: "zug",
    canton: "ZG",
    cantonFull: "Zug",
    region: "Zentralschweiz",
    population: "30'000 (Kanton: 130'000)",
    landmarks: ["Zuger Altstadt", "Zytturm", "Zugersee", "Zugerberg", "Landsgemeindeplatz", "Casino Zug"],
    districts: ["Zug Altstadt", "Zug Neustadt", "Oberwil", "Baar", "Cham", "Hünenberg", "Steinhausen", "Risch-Rotkreuz", "Menzingen", "Unterägeri", "Oberägeri", "Walchwil"],
    responseTime: "Innert 48 Stunden",
    introText: "Der Kanton Zug ist einer der wohlhabendsten und dynamischsten Kantone der Schweiz. Die Stadt Zug am Zugersee besticht durch eine charmante Altstadt mit historischen Fassaden, während in Baar, Cham und Risch-Rotkreuz moderne Geschäftshäuser und hochwertige Wohnüberbauungen das Bild prägen. Der Zuger Immobilienmarkt gehört zu den exklusivsten der Schweiz – entsprechend hoch sind die Ansprüche an den Zustand und die Pflege der Gebäude. Die Fassadenreinigungprofis bieten im Kanton Zug erstklassige Fassadenreinigung, die diesem Anspruch gerecht wird. Ob Sie eine Villen-Fassade am Zugersee, ein Geschäftshaus in der Baarerstrasse oder eine historische Liegenschaft in der Zuger Altstadt pflegen möchten – wir setzen modernste Reinigungstechnologien ein, die Ihre Fassade strahlend sauber machen, ohne die Oberfläche zu beschädigen. In einem Kanton, in dem Immobilien ein Vielfaches des Schweizer Durchschnitts kosten, ist professionelle Fassadenpflege eine kluge Investition in den Werterhalt Ihrer Liegenschaft. Vereinbaren Sie jetzt eine kostenlose Besichtigung.",
    whyUsText: "Im Kanton Zug erwarten unsere Kunden höchste Qualität – und genau das liefern wir. Unsere Reinigungsteams arbeiten diskret, sauber und termingerecht. Für die exklusiven Villen und Residenzen am Zugersee und am Ägerisee setzen wir auf Premium-Reinigungsverfahren, die selbst empfindlichste Oberflächen schonen. Geschäftsliegenschaften in Zug und Baar profitieren von unserer Effizienz und Professionalität – wir arbeiten auch ausserhalb der Geschäftszeiten, um den Betrieb nicht zu stören. Diskretion, Qualität und Zuverlässigkeit sind unsere Markenzeichen im Kanton Zug.",
    areaText: "Wir sind im gesamten Kanton Zug tätig: In der Stadt Zug, in Baar, Cham, Hünenberg, Steinhausen und Risch-Rotkreuz sowie in den Berggemeinden Menzingen, Unterägeri, Oberägeri und Walchwil. Ob Seeufer, Stadtgebiet oder Zugerberg – wir erreichen jede Liegenschaft im Kanton schnell und zuverlässig.",
    buildingTypes: "Der Kanton Zug bietet einen gehobenen Gebäudemix: Historische Altstadthäuser mit Fachwerkfassaden in Zug, exklusive Villen und Residenzen am Zuger- und Ägerisee, hochwertige Wohnüberbauungen in Baar und Cham, moderne Geschäfts- und Firmensitze internationaler Unternehmen sowie traditionelle Bauernhäuser in den Berggemeinden. Der Anteil hochwertiger Fassadenmaterialien ist überdurchschnittlich hoch.",
    weatherImpact: "Das Zuger Klima ist durch die Seenähe und die Bergkessellage geprägt. Häufige Nebel- und Hochnebellagen im Winter sorgen für anhaltende Feuchtigkeit, die Algen- und Moosbildung begünstigt. Der Zugersee-Föhn bringt zwar trockene Warmluft, kann aber auch Staubpartikel transportieren, die sich als feiner Belag auf Fassaden niederlassen.",
    localTips: [
      "Exklusive Liegenschaften am Zugersee profitieren von einer jährlichen Fassadenkontrolle – die Seefeuchtigkeit kann auch hochwertige Fassadenmaterialien angreifen.",
      "Für Firmensitze und Geschäftshäuser in Zug und Baar bieten wir diskrete Wochenend- und Abendreinigungen an, um den Geschäftsbetrieb nicht zu beeinträchtigen.",
      "In den Berggemeinden Unterägeri und Oberägeri empfehlen wir eine Fassadenreinigung im Frühsommer nach der Schneeschmelze, wenn Feuchtigkeitsschäden sichtbar werden."
    ],
    faq: [
      {
        question: "Was kostet eine professionelle Fassadenreinigung im Kanton Zug?",
        answer: "Die Fassadenreinigung im Kanton Zug kostet ab CHF 3.-/m². Für exklusive Liegenschaften mit besonderen Anforderungen erstellen wir individuelle Angebote. Die Besichtigung und Offerte sind kostenlos und unverbindlich."
      },
      {
        question: "Reinigen Sie auch Fassaden von Firmensitzen in Zug und Baar?",
        answer: "Ja, wir reinigen Geschäfts- und Firmenfassaden im gesamten Kanton Zug. Wir bieten flexible Einsatzzeiten, auch am Wochenende oder in den Abendstunden, um den Geschäftsbetrieb nicht zu stören. Ein repräsentatives Erscheinungsbild Ihres Firmensitzes ist unsere Priorität."
      },
      {
        question: "Wie schütze ich meine hochwertige Fassade in Zug vor Algenbefall?",
        answer: "Nach der professionellen Reinigung bieten wir eine Schutzimprägnierung an, die Ihre Fassade vor Feuchtigkeit und Algenbefall schützt. Gerade im feuchten Zuger Seeklima ist dies eine lohnende Investition, die den Reinigungsintervall deutlich verlängert."
      },
      {
        question: "Sind Sie auch am Ägerisee für Fassadenreinigung verfügbar?",
        answer: "Ja, wir sind in Unterägeri, Oberägeri und Walchwil regelmässig im Einsatz. Die Liegenschaften am Ägerisee sind durch das Bergklima besonderen Belastungen ausgesetzt – wir passen unsere Methoden entsprechend an."
      },
      {
        question: "Bieten Sie diskrete Fassadenreinigung für Luxusliegenschaften in Zug an?",
        answer: "Ja, Diskretion und Qualität stehen bei uns an erster Stelle. Für hochwertige Privatvillen und Residenzen im Kanton Zug arbeiten wir nach Vereinbarung und mit höchster Sorgfalt. Ihre Privatsphäre wird dabei jederzeit gewahrt."
      },
      {
        question: "Wie schnell können Sie eine Offerte im Kanton Zug erstellen?",
        answer: "Wir besichtigen Ihre Liegenschaft im Kanton Zug innert 48 Stunden und erstellen eine detaillierte, verbindliche Offerte. Rufen Sie uns an unter 0800 XXX XXX – der Service ist für Sie komplett kostenlos."
      }
    ]
  },

  "st-gallen": {
    name: "St. Gallen",
    slug: "st-gallen",
    canton: "SG",
    cantonFull: "St. Gallen",
    region: "Ostschweiz",
    population: "80'000",
    landmarks: ["Stiftsbezirk (UNESCO)", "Stiftsbibliothek", "Drei Weieren", "Textilmuseum", "Kathedrale St. Gallen", "Olma-Messegelände"],
    districts: ["Altstadt", "Lachen", "St. Georgen", "Rotmonten", "St. Fiden", "Neudorf", "Riethüsli", "Bruggen", "Winkeln", "Heiligkreuz", "Tablat"],
    responseTime: "Innert 48 Stunden",
    introText: "St. Gallen, die Hauptstadt der Ostschweiz, ist weltberühmt für ihren Stiftsbezirk, der zum UNESCO-Weltkulturerbe gehört, und für ihre prachtvolle Erkerarchitektur. Die über 100 kunstvoll verzierten Erker in der Altstadt sind einzigartige Zeugen der einstigen Textilblüte und stellen höchste Ansprüche an die Fassadenpflege. Doch auch ausserhalb der Altstadt bietet St. Gallen eine reiche Bausubstanz: Von den Jugendstilvillen in Rotmonten über die Arbeitersiedlungen in Lachen bis zu den modernen Überbauungen in Winkeln und Bruggen. Die erhöhte Lage der Stadt auf rund 670 Metern über Meer bringt ein raues Klima mit sich, das die Fassaden besonders beansprucht. Die Fassadenreinigungprofis sind Ihr Spezialist für Fassadenreinigung in St. Gallen. Wir reinigen die kunstvollen Erkerfassaden ebenso fachgerecht wie moderne Wohn- und Gewerbefassaden. Unser Team versteht die Besonderheiten der St. Galler Baukultur und setzt Reinigungsmethoden ein, die den historischen Wert erhalten und gleichzeitig für ein strahlendes Ergebnis sorgen. Verlangen Sie jetzt Ihre kostenlose Offerte.",
    whyUsText: "St. Gallen stellt einzigartige Anforderungen an die Fassadenreinigung. Die berühmten Erker mit ihren Schnitzereien, Stuckaturen und Malereien dürfen nur von erfahrenen Fachleuten gereinigt werden. Die Fassadenreinigungprofis haben diese Erfahrung. Wir arbeiten mit Restauratoren zusammen und verwenden ausschliesslich geprüfte Verfahren für denkmalgeschützte Objekte. Für die Wohn- und Gewerbegebiete in St. Fiden, Winkeln und Bruggen bieten wir effiziente Standard-Reinigungen zu wettbewerbsfähigen Preisen. Unser Standort in der Ostschweiz garantiert kurze Anfahrtswege und schnelle Verfügbarkeit in der ganzen Stadt St. Gallen.",
    areaText: "Unser Einsatzgebiet umfasst die gesamte Stadt St. Gallen mit allen Quartieren: Von der Altstadt über St. Georgen und Rotmonten bis nach Bruggen, Winkeln und Tablat. Darüber hinaus sind wir in den Nachbargemeinden Gossau, Herisau, Wittenbach, Gaiserwald und Rorschach regelmässig im Einsatz. Auch grössere Aufträge im gesamten Kanton St. Gallen nehmen wir gerne an.",
    buildingTypes: "St. Gallen ist architektonisch geprägt von den kunstvollen Erkerhäusern der Altstadt, den repräsentativen Textilpalästen des 19. Jahrhunderts, Jugendstilvillen in den Hanglagen von Rotmonten und St. Georgen, Arbeitersiedlungen in Lachen und St. Fiden sowie modernen Wohn- und Gewerbeüberbauungen in Winkeln und Bruggen. Diese Vielfalt erfordert differenzierte Reinigungskonzepte.",
    weatherImpact: "St. Gallen liegt auf rund 670 m ü. M. und hat ein vergleichsweise raues, niederschlagsreiches Klima. Die Stadt gehört zu den regenreichsten der Schweiz, was die Fassaden stark beansprucht. Häufige Niederschläge und kühle Temperaturen begünstigen Algen- und Mooswachstum. Im Winter kann Frost die Fassadenoberflächen zusätzlich schädigen.",
    localTips: [
      "Die historischen Erker in der St. Galler Altstadt dürfen nur von spezialisierten Fachkräften gereinigt werden – fragen Sie uns nach unserem Erker-Reinigungsprogramm mit Abstimmung auf die Denkmalpflege.",
      "In den regenreichen Hanglagen (St. Georgen, Rotmonten) ist eine Fassadenimprägnierung besonders empfehlenswert, um die Feuchtigkeit dauerhaft von der Aussenwand fernzuhalten.",
      "Nutzen Sie die kurzen Trockenperioden im Sommer für Ihre Fassadenreinigung in St. Gallen – so trocknen Fassade und Schutzmittel optimal ab."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung in St. Gallen?",
        answer: "Die professionelle Fassadenreinigung in St. Gallen kostet ab CHF 3.-/m². Für denkmalgeschützte Erkerfassaden und historische Gebäude erstellen wir individuelle Angebote. Die Besichtigung ist immer kostenlos."
      },
      {
        question: "Können Sie die berühmten St. Galler Erker reinigen?",
        answer: "Ja, wir sind auf die schonende Reinigung der historischen St. Galler Erker spezialisiert. Wir arbeiten ausschliesslich von Hand mit geprüften Reinigungsmitteln und stimmen unsere Methoden mit der kantonalen Denkmalpflege ab, um die wertvollen Schnitzereien und Stuckaturen zu erhalten."
      },
      {
        question: "Wie oft sollte eine Fassade in St. Gallen gereinigt werden?",
        answer: "Aufgrund des regenreichen St. Galler Klimas empfehlen wir eine Fassadenreinigung alle 4-6 Jahre. An besonders exponierten Lagen oder bei starkem Algenbefall kann ein kürzerer Intervall sinnvoll sein."
      },
      {
        question: "Reinigen Sie auch Gewerbefassaden in St. Gallen?",
        answer: "Ja, wir reinigen Geschäfts- und Gewerbefassaden in allen St. Galler Quartieren. Vom repräsentativen Geschäftshaus in der Innenstadt bis zum Industriebau in Winkeln – wir sorgen für eine saubere und einladende Fassade."
      },
      {
        question: "Bieten Sie Fassadenreinigung auch in Gossau und Rorschach an?",
        answer: "Ja, neben der Stadt St. Gallen sind wir auch in Gossau, Rorschach, Herisau, Wittenbach und weiteren Gemeinden der Region regelmässig im Einsatz. Kontaktieren Sie uns für eine kostenlose Offerte."
      },
      {
        question: "Wie erhalte ich eine kostenlose Offerte für St. Gallen?",
        answer: "Rufen Sie uns an unter 0800 XXX XXX oder nutzen Sie unser Online-Formular. Wir besichtigen Ihre Liegenschaft in St. Gallen innert 48 Stunden und erstellen eine unverbindliche, transparente Offerte."
      }
    ]
  },

  winterthur: {
    name: "Winterthur",
    slug: "winterthur",
    canton: "ZH",
    cantonFull: "Zürich",
    region: "Grossraum Zürich",
    population: "115'000",
    landmarks: ["Altstadt Winterthur", "Technorama", "Sammlung Oskar Reinhart", "Stadthaus", "Sulzer-Areal", "Rychenberg"],
    districts: ["Altstadt", "Mattenbach", "Seen", "Töss", "Veltheim", "Wülflingen", "Oberwinterthur", "Hegi", "Neuwiesen", "Breite", "Zinzikon"],
    responseTime: "Innert 48 Stunden",
    introText: "Winterthur, die sechstgrösste Stadt der Schweiz, hat sich vom industriellen Zentrum zur lebendigen Kultur- und Gartenstadt gewandelt. Die gut erhaltene Altstadt mit ihren Bürgerhäusern aus dem 17. und 18. Jahrhundert, die umgenutzten Industriebauten auf dem Sulzer-Areal und die vielfältigen Wohnquartiere machen Winterthur zu einer Stadt mit besonderem architektonischem Charme. Die ehemaligen Industriegebäude in Töss und auf dem Sulzer-Areal wurden zu trendigen Loft-Wohnungen und Gewerbeflächen umgebaut – deren Backsteinund Betonfassaden erfordern spezifische Reinigungstechniken. Die Fassadenreinigungprofis sind Ihr lokaler Partner für professionelle Fassadenreinigung in Winterthur und Umgebung. Wir kennen die Stadt, ihre Quartiere und ihre Gebäude. Von der schonenden Reinigung historischer Altstadtfassaden über die Pflege von Backsteinfassaden ehemaliger Fabrikgebäude bis zur effizienten Reinigung moderner Wohnüberbauungen in Seen und Oberwinterthur – wir haben die passende Lösung. Profitieren Sie von unserer Erfahrung und fordern Sie eine kostenlose Offerte an.",
    whyUsText: "Winterthur vereint industrielle Vergangenheit mit urbaner Gegenwart, und diese Mischung spiegelt sich in den Fassaden wider. Die Fassadenreinigungprofis kennen die Besonderheiten der Winterthurer Bausubstanz: Backstein-Industriebauten verlangen andere Methoden als verputzte Gründerzeithäuser oder moderne Sichtbetonfassaden. Wir beraten Sie ehrlich, welche Reinigung für Ihr Gebäude sinnvoll ist, und setzen nur das um, was wirklich nötig ist. Unsere transparente Preisgestaltung und die kostenlose Erstbesichtigung geben Ihnen Sicherheit. Für Verwaltungen und Stockwerkeigentümer-Gemeinschaften in Winterthur bieten wir attraktive Rahmenverträge an.",
    areaText: "Unser Einsatzgebiet in Winterthur umfasst alle Stadtteile: Altstadt, Mattenbach, Seen, Töss, Veltheim, Wülflingen, Oberwinterthur und Hegi. Darüber hinaus sind wir in den umliegenden Gemeinden Elgg, Pfäffikon, Turbenthal, Neftenbach, Seuzach und Wiesendangen regelmässig tätig. Auch grössere Aufträge im gesamten Weinland und Tösstal nehmen wir gerne an.",
    buildingTypes: "Winterthur bietet eine spannende Mischung aus historischen Altstadthäusern mit Putz- und Sandsteinfassaden, umgebauten Industriegebäuden mit Backstein und Sichtbeton auf dem Sulzer-Areal und in Töss, gepflegten Gründerzeithäusern in Veltheim und am Rychenberg, Reihenhaussiedlungen der Nachkriegszeit in Mattenbach und Seen sowie zeitgenössischen Wohnbauten in Oberwinterthur und Neuhegi.",
    weatherImpact: "Winterthur liegt im Übergangsbereich zwischen Mittelland und Voralpen und hat ein typisches Mittellandklima mit feucht-kühlen Wintern und warmen Sommern. Die Tallage begünstigt Nebel und Staunässe, was Algen- und Mooswachstum auf Fassaden fördert. Die Feinstaubbelastung durch den Strassenverkehr zeigt sich besonders an Fassaden entlang der Hauptverkehrsachsen.",
    localTips: [
      "Backsteinfassaden auf dem ehemaligen Sulzer-Areal und in Töss sollten mit speziellen Backsteinreinigern behandelt werden – herkömmliche Reiniger können Ausblühungen verursachen.",
      "In den feuchten Tallagen von Töss und entlang der Eulach ist regelmässige Fassadenkontrolle auf Algenbefall empfehlenswert – eine Imprägnierung verlängert die saubere Phase deutlich.",
      "Für die Wohnsiedlungen in Seen und Oberwinterthur bieten wir kostensparende Sammelaufträge für ganze Überbauungen an – fragen Sie Ihre Hausverwaltung."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung in Winterthur?",
        answer: "Die professionelle Fassadenreinigung in Winterthur kostet ab CHF 3.-/m². Je nach Fassadentyp und Verschmutzungsgrad kann der Preis variieren. Wir besichtigen Ihre Liegenschaft in Winterthur kostenlos und erstellen eine transparente Offerte."
      },
      {
        question: "Reinigen Sie auch die Backsteinfassaden auf dem Sulzer-Areal?",
        answer: "Ja, wir sind erfahren in der Reinigung von Backsteinfassaden und ehemaligen Industriegebäuden. Wir verwenden spezielle Backsteinreiniger, die den Stein schonend säubern, ohne Ausblühungen oder Verfärbungen zu verursachen."
      },
      {
        question: "Bieten Sie Fassadenreinigung in allen Winterthurer Quartieren an?",
        answer: "Ja, wir sind in allen Stadtteilen Winterthurs im Einsatz: Von der Altstadt über Veltheim, Töss und Seen bis nach Oberwinterthur, Wülflingen und Hegi. Zudem betreuen wir die umliegenden Gemeinden im Weinland und Tösstal."
      },
      {
        question: "Wie entfernen Sie Russ und Feinstaubablagerungen von Winterthurer Fassaden?",
        answer: "Russ und Feinstaub entfernen wir mit einer Kombination aus alkalischen Reinigungsmitteln und angepasstem Wasserdruck. Besonders an verkehrsbelasteten Standorten in Winterthur sorgen wir so für eine deutlich hellere und sauberere Fassade."
      },
      {
        question: "Können Sie auch historische Fassaden in der Winterthurer Altstadt reinigen?",
        answer: "Ja, für die historischen Fassaden in der Winterthurer Altstadt verwenden wir schonende Niederdruckverfahren und pH-neutrale Reinigungsmittel. Wir respektieren die denkmalpflegerischen Auflagen und stimmen unsere Methoden bei Bedarf mit den Behörden ab."
      },
      {
        question: "Wie erhalte ich eine kostenlose Offerte für Winterthur?",
        answer: "Kontaktieren Sie uns unter 0800 XXX XXX oder über unser Online-Formular. Wir vereinbaren innert 48 Stunden einen kostenlosen Besichtigungstermin an Ihrer Liegenschaft in Winterthur und erstellen anschliessend eine verbindliche Offerte."
      }
    ]
  },

  biel: {
    name: "Biel/Bienne",
    slug: "biel",
    canton: "BE",
    cantonFull: "Bern",
    region: "Seeland",
    population: "55'000",
    landmarks: ["Altstadt Biel", "Bielersee", "Omega-Hauptsitz", "Swatch-Gebäude", "Kommunikationsplatz", "Taubenlochschlucht"],
    districts: ["Altstadt", "Bözingenfeld", "Mett", "Madretsch", "Vingelz", "Nidau", "Brügg", "Lengnau", "Pieterlen", "Orpund"],
    responseTime: "Innert 48 Stunden",
    introText: "Biel/Bienne, die grösste zweisprachige Stadt der Schweiz, liegt am malerischen Bielersee am Fusse des Juras. Als Welthauptstadt der Uhrenindustrie beherbergt die Stadt die Hauptsitze von Swatch, Omega und Rolex und verbindet industrielle Tradition mit moderner Innovation. Die Bieler Architektur spiegelt diese Vielfalt: Die mittelalterliche Altstadt mit ihren Brunnengassen, die stattlichen Industriebauten der Uhrenmanufakturen, die Arbeitersiedlungen in Madretsch und Mett sowie die modernen Wohnüberbauungen am See – jede Fassade erzählt ihre eigene Geschichte. Die Fassadenreinigungprofis bieten professionelle Fassadenreinigung in Biel und der gesamten Seeländer Region. Wir verstehen die besonderen klimatischen Herausforderungen der Seelage und die vielfältigen Anforderungen der Bieler Bausubstanz. Algenbefall durch die Seefeuchtigkeit, Russablagerungen in den Industriequartieren und verwitterter Verputz an älteren Wohnbauten – wir haben für jede Fassade die richtige Reinigungsmethode. Verlangen Sie Ihre kostenlose Offerte und lassen Sie Ihre Bieler Liegenschaft wieder strahlen.",
    whyUsText: "Biel ist eine Stadt im Wandel: Ehemalige Industrieareale werden zu modernen Wohn- und Arbeitsräumen umgestaltet, die Seepromenade wurde erneuert, und neue Wohnquartiere entstehen. Die Fassadenreinigungprofis begleiten diesen Wandel mit fachgerechter Gebäudepflege. Wir kennen die typischen Bieler Fassadentypen – vom Naturstein der Altstadt über den Industriebackstein bis zum modernen Verputz – und setzen jeweils die optimale Reinigungsmethode ein. Unsere zweisprachigen Teams kommunizieren problemlos auf Deutsch und Französisch und sind in der ganzen Stadt und Region für Sie da.",
    areaText: "Unser Einsatzgebiet umfasst die gesamte Stadt Biel/Bienne mit allen Quartieren sowie die Nachbargemeinden Nidau, Brügg, Port, Ipsach, Lengnau, Pieterlen und Orpund. Wir sind auch entlang des Bielersees in Twann, Ligerz und La Neuveville sowie im Seeland in Lyss, Aarberg und Büren an der Aare tätig.",
    buildingTypes: "Biel bietet eine vielfältige Bausubstanz: Die mittelalterliche Altstadt mit Natursteinfassaden und Laubengängen, die imposanten Uhrenindustrie-Gebäude aus dem 19. und 20. Jahrhundert, Arbeitersiedlungen mit charakteristischen Mehrfamilienhäusern in Madretsch und Mett, moderne Wohnüberbauungen entlang der Seepromenade sowie Gewerbe- und Logistikbauten im Bözingenfeld. Jeder Fassadentyp erfordert einen spezifischen Reinigungsansatz.",
    weatherImpact: "Das Bieler Klima ist stark vom Bielersee und der Jurarand-Lage geprägt. Die hohe Luftfeuchtigkeit vom See fördert Algen- und Mooswachstum, besonders an seeorientierten Fassaden in Vingelz und Nidau. Der Bise-Wind aus Nordost kann im Winter Frostschäden an Fassaden verursachen, während der Westwindeinfluss vom Jura Feuchtigkeit und Niederschläge bringt.",
    localTips: [
      "Seeseitige Fassaden in Vingelz und entlang der Seepromenade sollten alle 3-5 Jahre auf Algenbefall kontrolliert werden – die Seefeuchtigkeit beschleunigt das Wachstum erheblich.",
      "Industriegebäude und ehemalige Uhrenmanufakturen in Biel haben oft Backsteinfassaden, die mit speziellen Reinigern behandelt werden müssen – fragen Sie uns nach unserem Industriereinigungsprogramm.",
      "Nutzen Sie die trockenere Jahreszeit von Mai bis September für Ihre Fassadenreinigung in Biel, um optimale Ergebnisse zu erzielen."
    ],
    faq: [
      {
        question: "Was kostet Fassadenreinigung in Biel/Bienne?",
        answer: "Die Fassadenreinigung in Biel kostet ab CHF 3.-/m². Der genaue Preis hängt von der Fassadenart, der Fläche und dem Verschmutzungsgrad ab. Wir besichtigen Ihre Liegenschaft in Biel kostenlos und erstellen eine transparente Offerte – auf Deutsch oder Französisch."
      },
      {
        question: "Bieten Sie Ihren Service in Biel auch auf Französisch an?",
        answer: "Ja, als Partner in der zweisprachigen Stadt Biel/Bienne kommunizieren wir selbstverständlich auf Deutsch und Französisch. Offerten, Beratung und Ausführung erfolgen in Ihrer bevorzugten Sprache."
      },
      {
        question: "Wie wirkt sich der Bielersee auf die Fassaden aus?",
        answer: "Die Feuchtigkeit vom Bielersee begünstigt Algen- und Moosbildung, besonders auf seeseitigen und nordorientierten Fassaden. Wir empfehlen regelmässige Kontrollen und bei Bedarf eine Reinigung mit anschliessender Schutzimprägnierung."
      },
      {
        question: "Reinigen Sie auch die historischen Fassaden in der Bieler Altstadt?",
        answer: "Ja, wir sind erfahren in der schonenden Reinigung historischer Natursteinfassaden. In der Bieler Altstadt arbeiten wir mit Niederdruck und pH-neutralen Reinigungsmitteln, die den Stein säubern, ohne ihn zu beschädigen."
      },
      {
        question: "Sind Sie auch in Nidau und am Bielersee tätig?",
        answer: "Ja, unser Einsatzgebiet umfasst neben der Stadt Biel auch Nidau, Brügg, Port, Ipsach und die gesamte Bielersee-Region. Wir kommen innert 48 Stunden für eine kostenlose Besichtigung zu Ihnen."
      },
      {
        question: "Bieten Sie Fassadenreinigung für ehemalige Industriegebäude in Biel an?",
        answer: "Ja, die Reinigung von Industriefassaden gehört zu unseren Spezialitäten. Gerade in Biel mit seiner Uhrenindustrie-Geschichte gibt es viele Backsteinund Betonfassaden, die wir mit passenden Methoden professionell reinigen."
      }
    ]
  },

  thun: {
    name: "Thun",
    slug: "thun",
    canton: "BE",
    cantonFull: "Bern",
    region: "Berner Oberland",
    population: "45'000",
    landmarks: ["Schloss Thun", "Thunersee", "Altstadt mit Oberer Hauptgasse", "Scherzligkirche", "Panorama-Rundgemälde", "Stockhorn"],
    districts: ["Altstadt", "Bälliz", "Lerchenfeld", "Allmendingen", "Strättligen", "Schoren", "Goldiwil", "Steffisburg", "Hilterfingen", "Oberhofen", "Spiez"],
    responseTime: "Innert 48 Stunden",
    introText: "Thun, das Tor zum Berner Oberland, liegt malerisch am Ausfluss der Aare aus dem Thunersee und beeindruckt mit seiner historischen Altstadt, dem markanten Schloss und dem Panorama der Berner Alpen. Die Obere Hauptgasse mit ihren erhöhten Trottoirs und den darunter liegenden Geschäften ist architektonisch einzigartig in der Schweiz. Die Thuner Bausubstanz reicht von mittelalterlichen Altstadthäusern über prächtige Hotelbauten aus der Belle Époque am Seeufer bis zu den Wohnquartieren in Lerchenfeld und Strättligen. Die besondere Lage zwischen See und Bergen bringt klimatische Herausforderungen mit sich: Seefeuchtigkeit, Föhnwinde und reichlich Niederschlag strapazieren die Fassaden. Die Fassadenreinigungprofis sind Ihr regionaler Partner für professionelle Fassadenreinigung in Thun und dem westlichen Berner Oberland. Ob Algenbefall an Ihrer Seeliegenschaft, verwitterter Verputz an einem Mehrfamilienhaus in Steffisburg oder eine verschmutzte Gewerbefassade im Lerchenfeld – wir reinigen Ihre Aussenwand fachgerecht und sorgsam. Kontaktieren Sie uns für eine kostenlose Besichtigung und Offerte.",
    whyUsText: "Thun und das westliche Berner Oberland verlangen Fassadenreiniger mit Ortskenntnissen und klimatischem Verständnis. Die Fassadenreinigungprofis kennen die Tücken der Thuner Wetterlage: Die Kombination aus Seefeuchtigkeit und Föhn beansprucht Fassaden stärker als in vielen anderen Schweizer Städten. Wir stimmen unsere Reinigungsmethoden auf diese Bedingungen ab und empfehlen nach der Reinigung geeignete Schutzmassnahmen. Für die historischen Fassaden in der Altstadt und die repräsentativen Seehotels setzen wir auf schonende Verfahren, während wir an modernen Wohnbauten effizient und kostengünstig arbeiten. Vertrauen Sie auf unsere Erfahrung.",
    areaText: "Unser Einsatzgebiet umfasst die Stadt Thun mit allen Quartieren, die Nachbargemeinden Steffisburg, Heimberg, Uetendorf und Uttigen sowie die Seegemeinden Hilterfingen, Oberhofen, Sigriswil und Spiez. Wir sind im gesamten westlichen Berner Oberland für Sie da und betreuen auch Liegenschaften in Interlaken, Unterseen und dem Simmental auf Anfrage.",
    buildingTypes: "Thun bietet eine abwechslungsreiche Gebäudelandschaft: Mittelalterliche Altstadthäuser mit historischem Verputz und Naturstein, die einzigartige Architektur der Oberen Hauptgasse, repräsentative Hotel- und Villenbauten aus der Belle Époque am Thunersee, solide Mehrfamilienhäuser in Lerchenfeld und Strättligen sowie Einfamilienhausquartiere in Goldiwil und Allmendingen. In Steffisburg und Heimberg kommen Gewerbe- und Industriebauten hinzu.",
    weatherImpact: "Thun liegt am Übergang vom Mittelland zum Berner Oberland und ist stark vom Thunersee und dem Berner Oberländer Föhn geprägt. Die Seefeuchtigkeit begünstigt Algen und Moos, während der Föhn warme, trockene Luft und Staubpartikel bringt. Die hohen Niederschlagsmengen im Voralpengebiet und die Schneelast im Winter belasten Fassaden zusätzlich.",
    localTips: [
      "Seeliegenschaften in Hilterfingen, Oberhofen und entlang des Thunersees sollten alle 3-5 Jahre professionell gereinigt werden – die Kombination aus Feuchtigkeit und Föhnstaub beschleunigt die Verschmutzung.",
      "Die historischen Fassaden in der Thuner Altstadt und an der Oberen Hauptgasse erfordern besondere Sorgfalt – wir arbeiten hier ausschliesslich mit Niederdruck und Handarbeit.",
      "Planen Sie die Fassadenreinigung in Thun für die Monate Mai bis September, wenn das Wetter stabiler ist und die Fassade nach der Reinigung gut trocknen kann."
    ],
    faq: [
      {
        question: "Was kostet eine Fassadenreinigung in Thun?",
        answer: "Die Fassadenreinigung in Thun und Umgebung kostet ab CHF 3.-/m². Für historische Fassaden in der Altstadt oder besonders exponierte Seeliegenschaften erstellen wir ein individuelles Angebot. Die Besichtigung und Offerte sind immer kostenlos."
      },
      {
        question: "Reinigen Sie auch Fassaden am Thunersee?",
        answer: "Ja, wir reinigen Fassaden entlang des gesamten Thunersees – von Thun über Hilterfingen und Oberhofen bis Spiez. Seeliegenschaften sind durch die hohe Luftfeuchtigkeit besonders anfällig für Algenbefall, den wir professionell und nachhaltig entfernen."
      },
      {
        question: "Wie wirkt sich der Föhn auf die Fassaden in Thun aus?",
        answer: "Der Berner Oberländer Föhn transportiert feine Staubpartikel, die sich als grauer Belag auf Fassaden ablagern. Zudem verursacht der schnelle Temperaturwechsel bei Föhneinbrüchen thermische Spannungen im Verputz. Wir entfernen den Föhnstaub schonend und beraten Sie zur Prävention."
      },
      {
        question: "Sind Sie auch in Steffisburg und Spiez für Fassadenreinigung verfügbar?",
        answer: "Ja, Steffisburg, Spiez, Heimberg, Uetendorf und alle weiteren Gemeinden rund um Thun gehören zu unserem festen Einsatzgebiet. Wir besichtigen Ihre Liegenschaft innert 48 Stunden kostenlos."
      },
      {
        question: "Bieten Sie eine Fassadenimprägnierung nach der Reinigung in Thun an?",
        answer: "Ja, wir empfehlen besonders in Thun eine Fassadenimprägnierung nach der Reinigung. Der Schutz vor Feuchtigkeit ist in der Seenähe besonders wichtig und verlängert den Reinigungsintervall deutlich. Wir beraten Sie gerne zum passenden Schutzsystem."
      },
      {
        question: "Wie erhalte ich eine kostenlose Offerte für Fassadenreinigung in Thun?",
        answer: "Kontaktieren Sie uns unter 0800 XXX XXX oder über unser Online-Formular. Wir vereinbaren innert 48 Stunden einen kostenlosen Besichtigungstermin und erstellen Ihnen anschliessend eine unverbindliche Offerte mit Festpreis für Ihre Liegenschaft in Thun."
      }
    ]
  },
};
