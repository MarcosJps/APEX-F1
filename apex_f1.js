/* ================= CORRIDAS (calendário real 2026) com características de pista ================= */
const TRACKS = [
  {n:"GP da Austrália", c:"🇦🇺", type:"balanced", rainProne:false, lap:79.5},
  {n:"GP da China", c:"🇨🇳", type:"balanced", rainProne:false, lap:93.0},
  {n:"GP do Japão", c:"🇯🇵", type:"technical", rainProne:true, lap:91.0},
  {n:"GP de Miami", c:"🇺🇸", type:"power", rainProne:false, lap:89.0},
  {n:"GP do Canadá", c:"🇨🇦", type:"power", rainProne:false, lap:73.0},
  {n:"GP de Mônaco", c:"🇲🇨", type:"technical", rainProne:false, lap:72.0},
  {n:"GP de Barcelona-Catalunha", c:"🇪🇸", type:"balanced", rainProne:false, lap:78.0},
  {n:"GP da Áustria", c:"🇦🇹", type:"power", rainProne:false, lap:65.0},
  {n:"GP da Grã-Bretanha", c:"🇬🇧", type:"balanced", rainProne:true, lap:87.0},
  {n:"GP da Bélgica", c:"🇧🇪", type:"power", rainProne:true, lap:106.0},
  {n:"GP da Hungria", c:"🇭🇺", type:"technical", rainProne:false, lap:76.0},
  {n:"GP da Holanda", c:"🇳🇱", type:"technical", rainProne:false, lap:71.0},
  {n:"GP da Itália", c:"🇮🇹", type:"power", rainProne:false, lap:80.0},
  {n:"GP da Espanha (Madri)", c:"🇪🇸", type:"balanced", rainProne:false, lap:90.0},
  {n:"GP do Azerbaijão", c:"🇦🇿", type:"power", rainProne:false, lap:103.0},
  {n:"GP de Singapura", c:"🇸🇬", type:"technical", rainProne:true, lap:95.0},
  {n:"GP dos Estados Unidos", c:"🇺🇸", type:"balanced", rainProne:false, lap:94.0},
  {n:"GP da Cidade do México", c:"🇲🇽", type:"balanced", rainProne:false, lap:78.0},
  {n:"GP de São Paulo", c:"🇧🇷", type:"balanced", rainProne:true, lap:70.0},
  {n:"GP de Las Vegas", c:"🇺🇸", type:"power", rainProne:false, lap:105.0},
  {n:"GP do Catar", c:"🇶🇦", type:"balanced", rainProne:false, lap:83.0},
  {n:"GP de Abu Dhabi", c:"🇦🇪", type:"balanced", rainProne:false, lap:85.0},
];
const F3_CALENDAR = [
  TRACKS.find(t=>t.n==="GP da Austrália"),
  TRACKS.find(t=>t.n==="GP de Mônaco"),
  TRACKS.find(t=>t.n==="GP de Barcelona-Catalunha"),
  TRACKS.find(t=>t.n==="GP da Áustria"),
  TRACKS.find(t=>t.n==="GP da Grã-Bretanha"),
  TRACKS.find(t=>t.n==="GP da Bélgica"),
  TRACKS.find(t=>t.n==="GP da Hungria"),
  TRACKS.find(t=>t.n==="GP da Itália"),
  TRACKS.find(t=>t.n==="GP da Espanha (Madri)")
].filter(Boolean);
const F2_CALENDAR = TRACKS.filter((_,i)=>i%2===0);
const F1_CALENDAR = TRACKS;

const FLAG_OPTIONS = [
  ["🇧🇷","Brasil"],["🇬🇧","Reino Unido"],["🇳🇱","Holanda"],["🇲🇨","Mônaco"],["🇪🇸","Espanha"],
  ["🇮🇹","Itália"],["🇩🇪","Alemanha"],["🇫🇷","França"],["🇦🇹","Áustria"],["🇧🇪","Bélgica"],
  ["🇫🇮","Finlândia"],["🇦🇺","Austrália"],["🇯🇵","Japão"],["🇲🇽","México"],["🇨🇦","Canadá"],
  ["🇺🇸","Estados Unidos"],["🇵🇱","Polônia"],["🇩🇰","Dinamarca"],["🇸🇪","Suécia"],["🇹🇭","Tailândia"],
  ["🇳🇿","Nova Zelândia"],["🇦🇷","Argentina"],["🇿🇦","África do Sul"],["🇵🇹","Portugal"],["🇨🇳","China"],["🇮🇳","Índia"],
];

const STYLE_OPTIONS = [
  {id:"aggressive", label:"Agressivo", desc:"Mais ultrapassagens e ataque, porém menos consistente e mais desgaste de pneu.",
    mods:{ultrapassagem:7, pilotagem:4, consistencia:-4, pneus:-3, ritmo:1, chuva:-2, curvas:3}},
  {id:"technical", label:"Técnico", desc:"Consistente e cuidadoso com os pneus, mas ultrapassa menos.",
    mods:{consistencia:7, pneus:6, ritmo:-2, ultrapassagem:-4, pilotagem:1, chuva:3, curvas:2}},
  {id:"balanced", label:"Equilibrado", desc:"Sem pontos fracos claros, um pouco de tudo.",
    mods:{ritmo:2,consistencia:2,pilotagem:2,ultrapassagem:2,pneus:2,chuva:2,curvas:2}},
];
const ACADEMIES = [
  {id:"ferrari_da", name:"Ferrari Driver Academy", team:"ferrari", rival:"redbull", carArea:"motor", mods:{consistencia:2,pilotagem:2}},
  {id:"mercedes_junior", name:"Mercedes Junior Team", team:"mercedes", rival:"redbull", carArea:"aero", mods:{ritmo:2,pneus:2}},
  {id:"redbull_junior", name:"Red Bull Junior Team", team:"redbull", rival:"mercedes", carArea:"chassi", mods:{ultrapassagem:3,pilotagem:1}},
  {id:"mclaren_academy", name:"McLaren Academy", team:"mclaren", rival:"ferrari", carArea:"aero", mods:{consistencia:2,ritmo:1}},
  {id:"williams_academy", name:"Williams Driver Academy", team:"williams", rival:null, carArea:"confiabilidade", mods:{pneus:2,consistencia:1}},
  {id:"none", name:"Piloto Independente", team:null, rival:null, carArea:null, mods:{}},
];

const TIRE_OPTIONS = [
  {id:"soft", label:"Macio (slick)", desc:"Ideal em pista seca. Na chuva perde toda a aderência.",
    dry:{perf:3, dnfMult:1.0, riskChance:0.25, riskPenalty:[3,8]}, cloudy:{perf:2, dnfMult:1.0, riskChance:0.22, riskPenalty:[2,6]}, rain:{perf:-15, dnfMult:1.055, riskChance:0.50, riskPenalty:[6,14]}},
  {id:"medium", label:"Médio (slick)", desc:"Equilíbrio em pista seca. Arriscado se chover.",
    dry:{perf:0, dnfMult:0.95, riskChance:0.10, riskPenalty:[1,4]}, cloudy:{perf:0, dnfMult:1.0, riskChance:0.09, riskPenalty:[1,3]}, rain:{perf:-12, dnfMult:1.25, riskChance:0.40, riskPenalty:[5,10]}},
  {id:"hard", label:"Duro (slick)", desc:"Muito consistente em pista seca. Ruim na chuva.",
    dry:{perf:-2, dnfMult:0.95, riskChance:0.03, riskPenalty:[0,1]}, cloudy:{perf:-1, dnfMult:0.955, riskChance:0.03, riskPenalty:[0,1]}, rain:{perf:-13, dnfMult:1.25, riskChance:0.40, riskPenalty:[5,10]}},
  {id:"intermediate", label:"Intermediário", desc:"Feito pra pista molhada. Lento em pista seca.",
    dry:{perf:-9, dnfMult:1.05, riskChance:0.20, riskPenalty:[3,7]}, cloudy:{perf:-5, dnfMult:1.1, riskChance:0.15, riskPenalty:[2,5]}, rain:{perf:2, dnfMult:0.95, riskChance:0.08, riskPenalty:[1,3]}},
  {id:"wet", label:"Chuva Extrema", desc:"Feito pra chuva forte. Muito lento em pista seca.",
    dry:{perf:-14, dnfMult:1.10, riskChance:0.25, riskPenalty:[4,9]}, cloudy:{perf:-10, dnfMult:1.4, riskChance:0.22, riskPenalty:[3,7]}, rain:{perf:4, dnfMult:0.955, riskChance:0.05, riskPenalty:[0,2]}},
];
const APPROACH_OPTIONS = [
  {id:"aggressive", label:"Ataque Total", desc:"Empurra ao limite pra ganhar posições — mais risco de erro.", perfMult:1.20, dnfMult:1.4},
  {id:"balanced", label:"Ritmo de Corrida", desc:"Abordagem equilibrada, sem extremos.", perfMult:1.0, dnfMult:1.0},
  {id:"defensive", label:"Gerenciar Corrida", desc:"Foca em terminar a prova, corre menos riscos.", perfMult:0.88, dnfMult:0.65},
];
const WEATHER_LABEL = {dry:"☀️ Pista seca", cloudy:"⛅ Nublado", rain:"🌧️ Chuva na pista"};
const DNF_CAUSES = ["problema de motor","falha mecânica","furo de pneu","acidente","pane elétrica"];
const PRACTICE_SESSIONS = [
  {id:"fp1",label:"FP1 — Reconhecimento",desc:"Conheça o traçado e procure ritmo. Bom equilíbrio entre XP e preparação.",base:11,bonusStat:"curvas"},
  {id:"sim",label:"Simulador — Volta rápida",desc:"Foco total em uma volta. Pode melhorar seu ritmo e gerar um bom ganho de XP.",base:13,bonusStat:"ritmo"},
  {id:"tires",label:"Programa de Pneus",desc:"Trabalho de consistência e gestão. Excelente para aprender a preservar os compostos.",base:12,bonusStat:"pneus"}
];

/* ================= OBJETIVOS DE CORRIDA ================= */
const OBJECTIVE_POOL = [
  {id:"top10", label:"Termine no Top 10"},
  {id:"q3", label:"Chegue no Q3 (Top 10 no grid)"},
  {id:"beatTeammate", label:"Supere seu companheiro de equipe"},
  {id:"points", label:"Marque pontos"},
  {id:"gainPositions", label:"Ganhe pelo menos 3 posições na corrida"},
];

/* ================= CONQUISTAS ================= */
const ACHIEVEMENTS = [
  {id:"first_win", label:"🏆 Primeira Vitória", check:d=>d.career.wins>=1},
  {id:"first_podium", label:"🥉 Primeiro Pódio", check:d=>d.career.podiums>=1},
  {id:"100pts", label:"💯 100 Pontos na Carreira", check:d=>d.career.points>=100},
  {id:"champion", label:"👑 Campeão Mundial", check:d=>d.career.titles>=1},
  {id:"first_pole", label:"⚡ Pole Position", check:d=>d.career.poles>=1},
  {id:"hattrick", label:"🎩 Hat-trick (pole+vitória+volta rápida)", check:d=>d.career.hattricks>=1},
  {id:"grandchelem", label:"👑 Grand Chelem", check:d=>d.career.grandChelems>=1},
];

/* ================= EVENTOS DE CARREIRA (decisões) ================= */
const CAREER_EVENTS = [
  {title:"Proposta de Patrocinador", text:"Um patrocinador quer gravar um comercial antes do treino livre.",
   options:[
     {label:"Aceitar (Reputação +15, foco -2 na próxima corrida)", effect:(d,g)=>{ d.reputation+=15; g.eventPerfMod-=2; }},
     {label:"Recusar e focar 100% no carro", effect:(d,g)=>{}}
   ]},
  {title:"Ajuste Arriscado no Carro", text:"Seu engenheiro sugere um ajuste ousado no setup pra ganhar ritmo.",
   options:[
     {label:"Arriscar o ajuste", effect:(d,g)=>{
        if(Math.random()<0.5){ g.eventPerfMod+=4; g.lastEventNote="O ajuste arriscado funcionou — ritmo extra na próxima corrida!"; }
        else { g.eventPerfMod-=5; g.lastEventNote="O ajuste não funcionou. Carro mais difícil na próxima corrida."; } }},
     {label:"Manter o setup seguro", effect:(d,g)=>{ g.lastEventNote="Você optou por não arriscar o setup."; }}
   ]},
  {title:"Provocação de um Rival", text:"Um piloto rival provoca você na entrevista antes da corrida.",
   options:[
     {label:"Responder à altura (Ritmo +3 na próxima corrida, Reputação -5)", effect:(d,g)=>{ g.eventPerfMod+=3; d.reputation=Math.max(0,d.reputation-5); }},
     {label:"Ignorar e manter o foco (Reputação +3)", effect:(d,g)=>{ d.reputation+=3; }}
   ]},
  {title:"Entrevista Sobre o Futuro", text:"A imprensa pergunta sobre suas ambições na equipe.",
   options:[
     {label:"Declarar que quer vencer (Reputação +10, pressão: foco -2)", effect:(d,g)=>{ d.reputation+=10; g.eventPerfMod-=2; }},
     {label:"Ser diplomático (Reputação +2)", effect:(d,g)=>{ d.reputation+=2; }}
   ]},
  {title:"Sessão com um Piloto Veterano", text:"Um piloto veterano te convida pra uma sessão extra de treino.",
 options:[
   {label:"Aceitar (resultado imprevisível — pode render muito ou pouco)", effect:(d,g)=>{
      const roll = Math.random();
      if(roll<0.12){ const k=pick(STAT_KEYS); d.skills[k]=clamp(d.skills[k]+2,0,99); g.lastEventNote="Sessão incrível! O veterano destravou algo em você: +2 em "+STAT_LABELS[k]+"."; }
      else if(roll<0.55){ const k=pick(STAT_KEYS); d.skills[k]=clamp(d.skills[k]+1,0,99); g.lastEventNote="Boa sessão com o veterano: +1 em "+STAT_LABELS[k]+"."; }
      else if(roll<0.85){ const xp=rndInt(8,18); d.xp+=xp; g.lastEventNote="Não rendeu evolução técnica, mas valeu como experiência: +"+xp+" XP."; }
      else { g.lastEventNote="O veterano cancelou em cima da hora — sessão perdida, sem ganho dessa vez."; } }},
   {label:"Recusar e descansar (XP garantido, porém menor)", effect:(d,g)=>{ const xp=rndInt(3,8); d.xp+=xp; g.lastEventNote="Você descansou e recuperou o foco: +"+xp+" XP."; }}
 ]},
  {title:"Rumores de Mercado", text:"Rumores dizem que outra equipe está de olho em você.",
   options:[
     {label:"Deixar os rumores circularem (Reputação +8)", effect:(d,g)=>{ d.reputation+=8; }},
     {label:"Reafirmar compromisso com a equipe atual (Reputação +3, ritmo +1 na próxima corrida)", effect:(d,g)=>{ d.reputation+=3; g.eventPerfMod+=1; }}
   ]},
];

/* ================= EQUIPES DE BASE (F3 / F2) ================= */
const F3_TEAMS = [
  {id:"campos3", name:"Campos Racing", car:83, rel:84, colors:["#1e8f4e","#0c0c0c"], starter:true,
    drivers:[{name:"Théophile Naël",flag:"🇫🇷"},{name:"Ugo Ugochukwu",flag:"🇺🇸"},{name:"Ernesto Rivera",flag:"🇲🇽"}]},
  {id:"trident3", name:"TRIDENT", car:82, rel:83, colors:["#0e6e6e","#c9c9c9"], starter:true,
    drivers:[{name:"Noah Strømsted",flag:"🇩🇰"},{name:"Freddie Slater",flag:"🇬🇧"},{name:"Matteo De Palo",flag:"🇮🇹"}]},
  {id:"mp3", name:"MP Motorsport", car:81, rel:82, colors:["#ff8a00","#12130f"], starter:true,
    drivers:[{name:"Mattia Colnaghi",flag:"🇮🇹"},{name:"Tuukka Taponen",flag:"🇫🇮"},{name:"Alessandro Giusti",flag:"🇫🇷"}]},
  {id:"art3", name:"ART Grand Prix", car:80, rel:82, colors:["#1c3a6e","#e5e5e5"], starter:true,
    drivers:[{name:"Taito Kato",flag:"🇯🇵"},{name:"Maciej Gładysz",flag:"🇵🇱"},{name:"Kanato Le",flag:"🇯🇵"}]},
  {id:"var3", name:"Van Amersfoort Racing", car:77, rel:79, colors:["#f2c200","#0c0c0c"], starter:true,
    drivers:[{name:"Hiyu Yamakoshi",flag:"🇯🇵"},{name:"Enzo Deligny",flag:"🇫🇷"},{name:"Bruno del Pino",flag:"🇪🇸"}]},
  {id:"rodin3", name:"Rodin Motorsport", car:78, rel:80, colors:["#1e8f4e","#0c0c0c"], starter:true,
    drivers:[{name:"Pedro Clerot",flag:"🇧🇷"},{name:"Brando Badoer",flag:"🇮🇹"},{name:"Christian Ho",flag:"🇸🇬"}]},
  {id:"prema3", name:"PREMA Racing", car:81, rel:84, colors:["#c81d25","#101010"], starter:true,
    drivers:[{name:"Louis Sharp",flag:"🇳🇿"},{name:"James Wharton",flag:"🇦🇺"},{name:"José Garfias",flag:"🇲🇽"}]},
  {id:"dams3", name:"DAMS Lucas Oil", car:76, rel:79, colors:["#111827","#d7a73b"], starter:true,
    drivers:[{name:"Nicola Lacorte",flag:"🇮🇹"},{name:"Nandhavud Bhirombhakdi",flag:"🇹🇭"},{name:"Gerrard Xie",flag:"🇭🇰"}]},
];
const F2_TEAMS = [
  {id:"invicta2", name:"Invicta Racing", car:80, rel:82, colors:["#12315c","#e5e5e5"], starter:true,
    drivers:[{name:"Rafael Câmara",flag:"🇧🇷"},{name:"Joshua Dürksen",flag:"🇵🇾"}]},
  {id:"hitech2", name:"Hitech Grand Prix", car:78, rel:80, colors:["#7a1020","#1a1a1a"], starter:true,
    drivers:[{name:"Ritomo Miyata",flag:"🇯🇵"},{name:"Colton Herta",flag:"🇺🇸"}]},
  {id:"campos2", name:"Campos Racing", car:77, rel:81, colors:["#1e8f4e","#0c0c0c"], starter:true,
    drivers:[{name:"Nikola Tsolov",flag:"🇧🇬"},{name:"Noel León",flag:"🇲🇽"}]},
  {id:"dams2", name:"DAMS Lucas Oil", car:75, rel:79, colors:["#0e6e6e","#c9c9c9"], starter:true,
    drivers:[{name:"Dino Beganovic",flag:"🇸🇪"},{name:"Roman Bilinski",flag:"🇬🇧"}]},
  {id:"mp2", name:"MP Motorsport", car:79, rel:81, colors:["#ff8a00","#12130f"], starter:true,
    drivers:[{name:"Gabriele Minì",flag:"🇮🇹"},{name:"Oliver Goethe",flag:"🇩🇪"}]},
  {id:"prema2", name:"PREMA Racing", car:82, rel:84, colors:["#c81d25","#101010"], starter:false,
    drivers:[{name:"Sebastian Montoya",flag:"🇨🇴"},{name:"Mari Boya",flag:"🇪🇸"}]},
  {id:"rodin2", name:"Rodin Motorsport", car:76, rel:79, colors:["#1e8f4e","#0c0c0c"], starter:true,
    drivers:[{name:"Martinius Stenshorne",flag:"🇳🇴"},{name:"Alexander Dunne",flag:"🇮🇪"}]},
  {id:"art2", name:"ART Grand Prix", car:81, rel:83, colors:["#1c3a6e","#e5e5e5"], starter:false,
    drivers:[{name:"Kush Maini",flag:"🇮🇳"},{name:"Tasanapol Inthraphuvasak",flag:"🇹🇭"}]},
  {id:"aix2", name:"AIX Racing", car:72, rel:76, colors:["#6b2fb3","#e5e5e5"], starter:true,
    drivers:[{name:"Emerson Fittipaldi Jr.",flag:"🇧🇷"},{name:"Cian Shields",flag:"🇬🇧"}]},
  {id:"var2", name:"Van Amersfoort Racing", car:73, rel:77, colors:["#f2c200","#0c0c0c"], starter:true,
    drivers:[{name:"Nicolás Varrone",flag:"🇦🇷"},{name:"Rafael Villagómez",flag:"🇲🇽"}]},
  {id:"trident2", name:"Trident", car:74, rel:78, colors:["#0e6e6e","#c9c9c9"], starter:true,
    drivers:[{name:"Laurens van Hoepen",flag:"🇳🇱"},{name:"John Bennett",flag:"🇬🇧"}]},
];

/* ================= GRID REAL DE F1 2026 ================= */
const F1_TEAMS = [
  {id:"mercedes", name:"Mercedes-AMG", car:96, rel:91, colors:["#00d2be","#1c1c1c"], entryTier:"C",
    drivers:[
      {name:"George Russell", flag:"🇬🇧", skills:{ritmo:92,consistencia:92,pilotagem:90,ultrapassagem:88,pneus:91}},
      {name:"Andrea Kimi Antonelli", flag:"🇮🇹", skills:{ritmo:89,consistencia:83,pilotagem:88,ultrapassagem:86,pneus:88}},
    ]},
  {id:"ferrari", name:"Scuderia Ferrari", car:93, rel:86, colors:["#e8002d","#101010"], entryTier:"C",
    drivers:[
      {name:"Charles Leclerc", flag:"🇲🇨", skills:{ritmo:95,consistencia:88,pilotagem:92,ultrapassagem:93,pneus:89}},
      {name:"Lewis Hamilton", flag:"🇬🇧", skills:{ritmo:92,consistencia:94,pilotagem:96,ultrapassagem:93,pneus:94}},
    ]},
  {id:"mclaren", name:"McLaren", car:95, rel:89, colors:["#ff8000","#101010"], entryTier:"C",
    drivers:[
      {name:"Lando Norris", flag:"🇬🇧", skills:{ritmo:94,consistencia:93,pilotagem:94,ultrapassagem:92,pneus:93}},
      {name:"Oscar Piastri", flag:"🇦🇺", skills:{ritmo:92,consistencia:92,pilotagem:91,ultrapassagem:90,pneus:92}},
    ]},
  {id:"redbull", name:"Oracle Red Bull Racing", car:92, rel:85, colors:["#1e3a8a","#e5002b"], entryTier:"C",
    drivers:[
      {name:"Max Verstappen", flag:"🇳🇱", skills:{ritmo:98,consistencia:95,pilotagem:99,ultrapassagem:98,pneus:95}},
      {name:"Isack Hadjar", flag:"🇫🇷", skills:{ritmo:84,consistencia:80,pilotagem:84,ultrapassagem:85,pneus:82}},
    ]},
  {id:"racingbulls", name:"Visa Cash App Racing Bulls (RB)", car:78, rel:81, colors:["#2b4562","#e5e5e5"], entryTier:"B",
    drivers:[
      {name:"Liam Lawson", flag:"🇳🇿", skills:{ritmo:80,consistencia:77,pilotagem:81,ultrapassagem:82,pneus:78}},
      {name:"Arvid Lindblad", flag:"🇬🇧", skills:{ritmo:78,consistencia:69,pilotagem:75,ultrapassagem:78,pneus:72}},
    ]},
  {id:"alpine", name:"Alpine", car:73, rel:78, colors:["#0090ff","#e5002b"], entryTier:"B",
    drivers:[
      {name:"Pierre Gasly", flag:"🇫🇷", skills:{ritmo:81,consistencia:83,pilotagem:82,ultrapassagem:80,pneus:83}},
      {name:"Franco Colapinto", flag:"🇦🇷", skills:{ritmo:74,consistencia:70,pilotagem:73,ultrapassagem:76,pneus:71}},
    ]},
  {id:"haas", name:"Haas", car:68, rel:80, colors:["#b6babd","#e5002b"], entryTier:"B",
    drivers:[
      {name:"Oliver Bearman", flag:"🇬🇧", skills:{ritmo:80,consistencia:75,pilotagem:78,ultrapassagem:80,pneus:77}},
      {name:"Esteban Ocon", flag:"🇫🇷", skills:{ritmo:76,consistencia:80,pilotagem:77,ultrapassagem:75,pneus:78}},
    ]},
  {id:"williams", name:"Williams", car:65, rel:80, colors:["#00a3e0","#101010"], entryTier:"B",
    drivers:[
      {name:"Alexander Albon", flag:"🇹🇭", skills:{ritmo:78,consistencia:82,pilotagem:80,ultrapassagem:78,pneus:83}},
      {name:"Carlos Sainz Jr.", flag:"🇪🇸", skills:{ritmo:80,consistencia:81,pilotagem:84,ultrapassagem:80,pneus:81}},
    ]},
  {id:"sauber", name:"Audi Revolut F1 / Sauber", car:62, rel:79, colors:["#00ff87","#101010"], entryTier:"A",
    drivers:[
      {name:"Nico Hülkenberg", flag:"🇩🇪", skills:{ritmo:75,consistencia:82,pilotagem:80,ultrapassagem:75,pneus:80}},
      {name:"Gabriel Bortoleto", flag:"🇧🇷", skills:{ritmo:77,consistencia:76,pilotagem:77,ultrapassagem:79,pneus:80}},
    ]},
  {id:"astonmartin", name:"Aston Martin", car:60, rel:75, colors:["#00594f","#c9a13b"], entryTier:"A",
    drivers:[
      {name:"Fernando Alonso", flag:"🇪🇸", skills:{ritmo:84,consistencia:94,pilotagem:96,ultrapassagem:89,pneus:82}},
      {name:"Lance Stroll", flag:"🇨🇦", skills:{ritmo:67,consistencia:70,pilotagem:66,ultrapassagem:65,pneus:71}},
    ]},
  {id:"cadillac", name:"Cadillac F1 Team", car:57, rel:76, colors:["#8a8d8f","#101010"], entryTier:"A",
    drivers:[
      {name:"Sergio Pérez", flag:"🇲🇽", skills:{ritmo:78,consistencia:81,pilotagem:82,ultrapassagem:84,pneus:80}},
      {name:"Valtteri Bottas", flag:"🇫🇮", skills:{ritmo:77,consistencia:84,pilotagem:79,ultrapassagem:75,pneus:81}},
    ]},
];

const STAT_KEYS = ["ritmo","consistencia","pilotagem","ultrapassagem","pneus","chuva","curvas"];
const STAT_LABELS = {ritmo:"Ritmo", consistencia:"Consistência", pilotagem:"Pilotagem em Corrida",
  ultrapassagem:"Ultrapassagem", pneus:"Gestão de Pneus", chuva:"Habilidade na Chuva", curvas:"Técnica de Curva"};
const POINTS = [25,18,15,12,10,8,6,4,2,1];
const FIRST = ["Lucas","Mateus","Kenji","Felix","Noah","Diego","Ivan","Aksel","Ruben","Theo",
  "Marco","Owen","Rafael","Nils","Sami","Kaito","Emil","Luca","Bruno","Hugo","Dario","Oskar"];
const LAST = ["Andrade","Bergström","Rocha","Novak","Dubois","Kowalski","Mercer","Vidal","Hoffmann",
  "Suzuki","Costa","Reyes","Larsen","Moretti","Osei","Fontaine","Blackwood","Ekberg","Alvez","Ström"];
const FLAGS = ["🇧🇷","🇬🇧","🇩🇪","🇪🇸","🇮🇹","🇫🇮","🇯🇵","🇦🇺","🇲🇽","🇨🇦","🇫🇷","🇳🇱","🇵🇱","🇸🇪","🇧🇪","🇺🇸","🇹🇭","🇦🇹","🇩🇰","🇿🇦"];
/* pilotos reais de F2/F3 2025/2026 pra dar autenticidade aos rivais de base;
   se a categoria precisar de mais nomes do que a lista tem, cai no gerador fictício */
const REAL_F2_DRIVERS = [
  {name:"Joshua Dürksen", flag:"🇵🇾"}, {name:"Rafael Câmara", flag:"🇧🇷"}, {name:"Nikola Tsolov", flag:"🇧🇬"}, {name:"Noel León", flag:"🇲🇽"},
  {name:"Oliver Goethe", flag:"🇩🇪"}, {name:"Gabriele Minì", flag:"🇮🇹"}, {name:"Ritomo Miyata", flag:"🇯🇵"}, {name:"Colton Herta", flag:"🇺🇸"},
  {name:"Sebastian Montoya", flag:"🇨🇴"}, {name:"Mari Boya", flag:"🇪🇸"}, {name:"Dino Beganovic", flag:"🇸🇪"}, {name:"Kush Maini", flag:"🇮🇳"},
  {name:"Victor Martins", flag:"🇫🇷"}, {name:"Zak O'Sullivan", flag:"🇬🇧"}, {name:"Roman Staněk", flag:"🇨🇿"}, {name:"Amaury Cordeel", flag:"🇧🇪"},
];

const PROGRESS_MULT = 1.0;
const SAVE_KEY = "apex_f1_career_save_v1";

/* ================= UTIL ================= */
function rnd(min,max){return Math.random()*(max-min)+min;}
function rndInt(min,max){return Math.floor(rnd(min,max+1));}
function pick(arr){return arr[rndInt(0,arr.length-1)];}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function genDriverName(usedSet){
  let name, tries=0;
  do{ name = pick(FIRST)+" "+pick(LAST); tries++; }while(usedSet.has(name) && tries<40);
  usedSet.add(name); return name;
}
function genAISkills(baseline, spread){
  let s={}; STAT_KEYS.forEach(k=> s[k]=clamp(Math.round(rnd(baseline-spread,baseline+spread)),35,99)); return s;
}
function normalizeSkills(skills, fallback=55){
  const src = skills || {};
  const base = Number.isFinite(src.ritmo) ? src.ritmo : fallback;
  const out = {...src};
  out.ritmo = clamp(Number.isFinite(src.ritmo)?src.ritmo:base,35,99);
  out.consistencia = clamp(Number.isFinite(src.consistencia)?src.consistencia:base,35,99);
  out.pilotagem = clamp(Number.isFinite(src.pilotagem)?src.pilotagem:base,35,99);
  out.ultrapassagem = clamp(Number.isFinite(src.ultrapassagem)?src.ultrapassagem:base,35,99);
  out.pneus = clamp(Number.isFinite(src.pneus)?src.pneus:base,35,99);
  out.chuva = clamp(Number.isFinite(src.chuva)?src.chuva:Math.round((out.pneus+out.consistencia)/2),35,99);
  out.curvas = clamp(Number.isFinite(src.curvas)?src.curvas:Math.round((out.pilotagem+out.ritmo)/2),35,99);
  return out;
}
function avgSkill(skills){ const safe=normalizeSkills(skills); return STAT_KEYS.reduce((a,k)=>a+safe[k],0)/STAT_KEYS.length; }
function xpForLevel(level){ return 70 + level*50; }
function overall(skills){ return Math.round(avgSkill(skills)); }
function deltaHTML(grid, pos){
  const delta = grid - pos;
  if(delta>0) return '<span class="formtag up">▲'+delta+'</span>';
  if(delta<0) return '<span class="formtag down">▼'+(-delta)+'</span>';
  return '<span class="muted">➖0</span>';
}
function formatLapTime(totalSeconds){
  const m = Math.floor(totalSeconds/60);
  const s = totalSeconds - m*60;
  return m+":"+s.toFixed(3).padStart(6,"0");
}
function estimateLapTime(perf, track){
  let t = track.lap - (perf-70)*0.045 + rnd(-0.15,0.15);
  t = clamp(t, track.lap*0.9, track.lap*1.08);
  return formatLapTime(t);
}

/* ================= SAVE / LOAD (3 slots) ================= */
const SAVE_SLOTS = 3;
function slotKey(n){ return "apex_f1_career_slot_"+n; }
function saveGame(){
  if(!game || game.screen==="start" || !game.saveSlot) return;
  try{ localStorage.setItem(slotKey(game.saveSlot), JSON.stringify(game)); }catch(e){}
}
function gameTierSafe(g){ return g && (g.tier==="f3"||g.tier==="f2"||g.tier==="f1") ? g.tier : "f3"; }
function migrateGameState(g){
  if(!g || !g.driver) return null;
  g.driver.skills = normalizeSkills(g.driver.skills, 52);
  g.driver.career = {
    wins:0,podiums:0,poles:0,titles:0,f3Champion:false,f2Champion:false,
    seasons:0,points:0,hattricks:0,grandChelems:0,fastestLaps:0,
    ...(g.driver.career||{})
  };
  g.driver.carDev = {motor:0,aero:0,chassi:0,confiabilidade:0,...(g.driver.carDev||{})};
  g.driver.pointsToAllocate = Number.isFinite(g.driver.pointsToAllocate)?g.driver.pointsToAllocate:0;
  g.driver.xp = Number.isFinite(g.driver.xp)?g.driver.xp:0;
  g.driver.level = Number.isFinite(g.driver.level)?g.driver.level:1;
  g.driver.reputation = Number.isFinite(g.driver.reputation)?g.driver.reputation:0;
  g.driver.achievements = Array.isArray(g.driver.achievements)?g.driver.achievements:[];
  const teamMap={hitech3:"art3",aix3:"dams3"};
  if(gameTierSafe(g.tier)==="f3" && teamMap[g.driver.teamId]) g.driver.teamId=teamMap[g.driver.teamId];
  if(g.tier==="f2" && g.driver.teamId==="hitech2") g.driver.teamId="hitech2";
  g.dataVersion=5;
  g.calendar = Array.isArray(g.calendar) ? g.calendar : tierCalendar(g.tier);
  g.calendarIdx = Number.isFinite(g.calendarIdx)?g.calendarIdx:0;
  g.standings = g.standings || {};
  g.teamDev = g.teamDev || {};
  g.marketNews = Array.isArray(g.marketNews)?g.marketNews:[];
  g.raceLogQueue = Array.isArray(g.raceLogQueue)?g.raceLogQueue:[];
  g.practiceSessionsDone = Array.isArray(g.practiceSessionsDone)?g.practiceSessionsDone:[];
  g.raceStrategy = {tire:"medium",approach:"balanced",...(g.raceStrategy||{})};
  g.weather = g.weather || "dry";
  g.interviewDone = !!g.interviewDone;
  g.interviewFollowup = g.interviewFollowup || null;
  g.q1Full = Array.isArray(g.q1Full)?g.q1Full:[];
  g.q1Advance = Array.isArray(g.q1Advance)?g.q1Advance:[];
  g.q1Eliminated = Array.isArray(g.q1Eliminated)?g.q1Eliminated:[];
  g.q2Full = Array.isArray(g.q2Full)?g.q2Full:[];
  g.q2Advance = Array.isArray(g.q2Advance)?g.q2Advance:[];
  g.q2Eliminated = Array.isArray(g.q2Eliminated)?g.q2Eliminated:[];
  g.q3Result = Array.isArray(g.q3Result)?g.q3Result:[];
  g.seasonStartWins = Number.isFinite(g.seasonStartWins)?g.seasonStartWins:g.driver.career.wins;
  g.seasonStartPodiums = Number.isFinite(g.seasonStartPodiums)?g.seasonStartPodiums:g.driver.career.podiums;
  g.seasonStartPoles = Number.isFinite(g.seasonStartPoles)?g.seasonStartPoles:g.driver.career.poles;

  // Normaliza habilidades dos pilotos já salvos para evitar NaN após a inclusão de Chuva/Curvas.
  if(Array.isArray(g.grid)){
    g.grid.forEach(r=>{ r.skills=normalizeSkills(r.skills, teamOfForMigration(g.tier,r.teamId)?.car||52); });
  }
  return g;
}
function teamOfForMigration(tier,id){
  const list=tier==="f3"?F3_TEAMS:tier==="f2"?F2_TEAMS:F1_TEAMS;
  return list.find(t=>t.id===id);
}
function loadSlot(n){
  try{
    const raw = localStorage.getItem(slotKey(n));
    if(!raw) return null;
    const g = JSON.parse(raw);
    if(!g || !g.driver) return null;
    const migrated = migrateGameState(g);
    if(!migrated) return null;
    if(migrated.screen==="race") migrated.screen = "raceresult"; // não replaya animação ao continuar
    if(migrated.screen==="start") return null;
    migrated.saveSlot = n;
    return migrated;
  }catch(e){ return null; }
}
function clearSlot(n){ try{ localStorage.removeItem(slotKey(n)); }catch(e){} }
function clearSave(){ if(game && game.saveSlot) clearSlot(game.saveSlot); }
function slotInfo(n){
  const g = loadSlot(n);
  if(!g) return null;
  const team = tierTeams(g.tier).find(t=>t.id===g.driver.teamId);
  return {name:g.driver.name, tier:tierLabel(g.tier), season:g.season, team: team?team.name:"—"};
}
function migrateLegacySave(){
  // versões antigas do jogo guardavam apenas uma carreira; migra pro Slot 1 se existir e o slot 1 estiver livre
  try{
    const legacy = localStorage.getItem(SAVE_KEY);
    if(legacy){
      if(!localStorage.getItem(slotKey(1))) localStorage.setItem(slotKey(1), legacy);
      localStorage.removeItem(SAVE_KEY);
    }
  }catch(e){}
}

/* ================= ESTADO ================= */
let game = null;
function newGameState(){
  return {
    screen:"start",
    driver:{
      name:"", flag:"🇧🇷", age:17, teamId:null, style:null, academy:null, driverNumberStatus:null,
      skills:normalizeSkills({ritmo:52,consistencia:52,pilotagem:52,ultrapassagem:52,pneus:52,chuva:52,curvas:52}),
      pointsToAllocate:5, xp:0, level:1, reputation:0, achievements:[],
      carDev:{motor:0, aero:0, chassi:0, confiabilidade:0},
      career:{wins:0, podiums:0, poles:0, titles:0, f3Champion:false, f2Champion:false, seasons:0, points:0, hattricks:0, grandChelems:0, fastestLaps:0}
    },
    tier:"f3", season:1, calendarIdx:0, calendar:[],
    grid:[], standings:{}, teamDev:{}, weather:"dry",
    lastQuali:null, lastRace:null, raceLogQueue:[], raceStrategy:{tire:"medium", approach:"balanced"},
    eventPerfMod:0, pendingEventIdx:null, lastEventNote:null,
    q1Full:[], q1Advance:[], q1Eliminated:[], q2Full:[], q2Advance:[], q2Eliminated:[], q3Result:[],
    currentObjective:null, objectiveResultNote:null, marketNews:[], interviewDone:false, fanReaction:null,
    interviewFollowup:null, interviewBaseReaction:null,
    seasonGoal:null, practiceResult:null, practiceLastResult:null, practiceSessionsDone:[], teammateDevNote:null, teammateDevCount:0,
    dataVersion:5,
  };
}
function tierTeams(tier){ return tier==="f3"?F3_TEAMS: tier==="f2"?F2_TEAMS: F1_TEAMS; }
function tierCalendar(tier){ return tier==="f3"?F3_CALENDAR: tier==="f2"?F2_CALENDAR: F1_CALENDAR; }
function tierLabel(tier){ return tier==="f3"?"FÓRMULA 3": tier==="f2"?"FÓRMULA 2":"FÓRMULA 1"; }

function buildGrid(){
  const used = new Set();
  let grid = [];
  if(game.tier==="f1"){
    F1_TEAMS.forEach(team=>{
      let ds = team.drivers.map(d=>({...d, skills:normalizeSkills(d.skills, team.car)}));
      ds.forEach(d=> STAT_KEYS.forEach(k=> d.skills[k]=clamp(d.skills[k]+rndInt(-2,2),35,99)));
      if(team.id===game.driver.teamId){
        let idx = overall(ds[0].skills) <= overall(ds[1].skills) ? 0 : 1;
        let replaced = ds[idx];
        grid.push({id:"teammate_"+team.id, name:replaced.name, flag:replaced.flag, teamId:team.id, skills:replaced.skills, isPlayer:false, isTeammate:true, form:0});
        grid.push({id:"player", name:game.driver.name, flag:game.driver.flag, teamId:team.id, skills:game.driver.skills, isPlayer:true, form:0});
        game.driver.driverNumberStatus = overall(game.driver.skills) >= overall(replaced.skills) ? "Piloto Nº1" : "Piloto Nº2";
      } else {
        ds.forEach((d,i)=> grid.push({id:"real_"+team.id+"_"+i, name:d.name, flag:d.flag, teamId:team.id, skills:d.skills, isPlayer:false, form:0}));
      }
    });
  } else if(game.tier==="f3"){
    // F3 configurada exatamente com os 8 times / 24 pilotos fornecidos para o APEX.
    tierTeams("f3").forEach(team=>{
      const roster = team.drivers.map((d,i)=>({...d, skills:genAISkills(team.car + (i===0?1:i===1?0:-1), 5)}));
      if(team.id===game.driver.teamId){
        const replaceIndex = 0;
        grid.push({id:"player", name:game.driver.name, flag:game.driver.flag, teamId:team.id,
          skills:normalizeSkills(game.driver.skills, team.car), isPlayer:true, form:0});
        roster.forEach((drv,i)=>{ if(i!==replaceIndex) grid.push({id:"real_"+team.id+"_"+i,name:drv.name,flag:drv.flag,teamId:team.id,skills:drv.skills,isPlayer:false,isTeammate:true,form:0}); });
        const mates = grid.filter(g=>g.teamId===team.id && g.isTeammate);
        game.driver.driverNumberStatus = mates.length && overall(game.driver.skills)>=overall(mates[0].skills) ? "Piloto Nº1" : "Piloto Nº2";
      } else {
        roster.forEach((drv,i)=>grid.push({id:"real_"+team.id+"_"+i,name:drv.name,flag:drv.flag,teamId:team.id,skills:drv.skills,isPlayer:false,form:0}));
      }
    });
  } else {
    // F2 configurada exatamente com os 11 times / 22 pilotos fornecidos para o APEX.
    tierTeams("f2").forEach(team=>{
      const roster = team.drivers.map((d,i)=>({...d, skills:genAISkills(team.car + (i===0?1:0), 5)}));
      if(team.id===game.driver.teamId){
        grid.push({id:"player", name:game.driver.name, flag:game.driver.flag, teamId:team.id,
          skills:normalizeSkills(game.driver.skills, team.car), isPlayer:true, form:0});
        const mate=roster[1] || roster[0];
        grid.push({id:"real_"+team.id+"_1",name:mate.name,flag:mate.flag,teamId:team.id,skills:mate.skills,isPlayer:false,isTeammate:true,form:0});
        game.driver.driverNumberStatus = overall(game.driver.skills)>=overall(mate.skills) ? "Piloto Nº1" : "Piloto Nº2";
      } else {
        roster.forEach((drv,i)=>grid.push({id:"real_"+team.id+"_"+i,name:drv.name,flag:drv.flag,teamId:team.id,skills:drv.skills,isPlayer:false,form:0}));
      }
    });
  }
  return grid;
}
function teamOf(id){ return tierTeams(game.tier).find(t=>t.id===id); }
function teamName(id){ const t=teamOf(id); return t?t.name:"—"; }
function teamNameStatic(id){ const t=F1_TEAMS.find(t=>t.id===id); return t?t.name:id; }
function carDevBonus(){ const cd = game.driver.carDev; return cd.motor*1.8 + cd.aero*2.1 + cd.chassi*1.5; }
function carRelBonus(){ return game.driver.carDev.confiabilidade*2.2; }
function carRatingWithDev(team){
  return team.car + (game.teamDev[team.id]||0) + (team.id===game.driver.teamId ? carDevBonus() : 0);
}
function effectiveReliability(team){
  return team.rel + (team.id===game.driver.teamId ? carRelBonus() : 0);
}
function pickSeasonGoal(){
  const team = teamOf(game.driver.teamId);
  const teams = tierTeams(game.tier).slice().sort((a,b)=>b.car-a.car);
  const rank = teams.findIndex(t=>t.id===team.id)+1; // 1 = melhor carro da categoria
  const n = teams.length;
  if(rank<=Math.ceil(n*0.2)) return {text:"Lutar pelo título (Top 3)", targetPos:3, reward:220};
  if(rank<=Math.ceil(n*0.5)) return {text:"Terminar entre os 10 primeiros", targetPos:10, reward:170};
  return {text:"Somar pontos sempre que possível", targetPos: n*2, reward:130};
}
function resetSeasonStandings(){
  game.calendar = tierCalendar(game.tier);
  game.calendarIdx = 0;
  game.standings = {};
  game.grid.forEach(g=> { game.standings[g.id]=0; g.form = 0; });
  game.teamDev = {};
  tierTeams(game.tier).forEach(t=> game.teamDev[t.id]=0);
  game.driver.carDev = {motor:0, aero:0, chassi:0, confiabilidade:0};
  game.teammateDevCount = 0;
  const acadObj = ACADEMIES.find(a=>a.id===game.driver.academy);
  if(acadObj && acadObj.carArea) game.driver.carDev[acadObj.carArea] += 1; // suporte técnico extra da academia
  game.seasonGoal = pickSeasonGoal();
  game.seasonStartWins = game.driver.career.wins;
  game.seasonStartPodiums = game.driver.career.podiums;
  game.seasonStartPoles = game.driver.career.poles;
}
function teamStandingsArr(){
  return tierTeams(game.tier).map(t=>{
    const pts = game.grid.filter(g=>g.teamId===t.id).reduce((sum,g)=> sum + (game.standings[g.id]||0), 0);
    return {team:t, pts};
  }).sort((a,b)=>b.pts-a.pts);
}
function calcQualiPerf(r, track){
  const team = teamOf(r.teamId);
  const rainBonus = game.weather==="rain" ? (r.skills.chuva*0.07 + r.skills.pneus*0.04 + r.skills.consistencia*0.02) : game.weather==="cloudy" ? r.skills.consistencia*0.025 : 0;
  const curveBonus = track && track.type==="technical" ? r.skills.curvas*0.08 : 0;
  let carW = 0.53, skillW = 0.38;
  if(track){
    if(track.type==="power"){ carW+=0.05; skillW-=0.05; }
    else if(track.type==="technical"){ carW-=0.05; skillW+=0.05; }
  }
  return carRatingWithDev(team)*carW + avgSkill(r.skills)*skillW + (r.form||0) + rainBonus + curveBonus + rnd(-5,5);
}

/* ================= RENDER ROOT ================= */
function render(){
  try{
    const app = document.getElementById("app");
    app.innerHTML = topbarHTML() + '<div class="screen-anim">' + screenHTML() + '</div>';
    window.scrollTo(0,0);
    saveGame();
  }catch(err){
    console.error("Erro ao renderizar a tela:", err);
    const app = document.getElementById("app");
    app.innerHTML = `<div class="card" style="margin-top:40px;">
      <h2 style="color:var(--red);">Ops, algo deu errado</h2>
      <p class="muted">A tela travou por um erro interno: ${(err&&err.message)?err.message:err}</p>
      <p class="muted" style="font-size:0.78rem;">Sua carreira já foi salva automaticamente até a última corrida — pode recarregar sem perder o progresso.</p>
      <button onclick="location.reload()">Recarregar Jogo</button>
    </div>`;
  }
}
function topbarHTML(){
  if(game.screen==="start") return "";
  const d = game.driver;
  return `
  <div class="topbar">
    <div class="brand">APEX <span>// CARREIRA</span></div>
    <div class="hud">
      <div>PILOTO <b>${d.flag} ${d.name||"—"}</b></div>
      <div>CATEGORIA <b>${tierLabel(game.tier)}</b></div>
      <div>EQUIPE <b>${teamName(d.teamId)}</b></div>
      <div>IDADE <b>${d.age}</b></div>
      <div>TEMPORADA <b>${game.season}</b></div>
      <div>OVR <b class="ovr">${overall(d.skills)}</b></div>
    </div>
  </div>`;
}
function screenHTML(){
  switch(game.screen){
    case "start": return screenStart();
    case "setup": return screenSetup();
    case "hub": return screenHub();
    case "event": return screenEvent();
    case "practice": return screenPractice();
    case "qualiQ1": return screenQualiStage("Q1", game.q1Full, game.q1Advance.length, "runQ2", "Avançar para o Q2");
    case "qualiQ2": return screenQualiStage("Q2", game.q2Full, game.q2Advance.length, "runQ3", "Avançar para o Q3");
    case "qualiQ3": return screenQualiQ3();
    case "quali": return screenQuali();
    case "strategy": return screenStrategy();
    case "race": return screenRace();
    case "raceresult": return screenRaceResult();
    case "interview": return screenInterview();
    case "training": return screenTraining();
    case "seasonend": return screenSeasonEnd();
    case "contract": return screenContract();
    case "retired": return screenRetired();
    default: return "<p>Erro de tela.</p>";
  }
}

/* ================= LOADING / START ================= */
function screenLoadingHTML(){
  return `<div class="loading-wrap"><div class="spinner"></div>
    <div class="loading-title">APEX <span>// F1</span></div>
    <p class="muted mono">Carregando o paddock...</p></div>`;
}
function boot(){
  document.getElementById("app").innerHTML = screenLoadingHTML();
  setTimeout(()=>{
    migrateLegacySave();
    game = newGameState();
    game.screen = "start";
    render();
  }, 650);
}
function screenStart(){
  let slots = "";
  for(let i=1;i<=SAVE_SLOTS;i++){
    const info = slotInfo(i);
    slots += `<div class="teamcard" style="text-align:left;min-width:0;">
      ${info ? `
        <h3 style="color:var(--text);margin:0 0 4px;">Slot ${i} — ${info.name}</h3>
        <p class="muted mono" style="font-size:0.76rem;margin:0 0 10px;">${info.tier} · Temporada ${info.season} · ${info.team}</p>
        <div class="row">
          <button class="small" onclick="continueSlot(${i})">Continuar</button>
          <button class="small secondary" onclick="startSetupInSlot(${i})">Sobrescrever</button>
          <button class="small danger" onclick="deleteSlot(${i})">Apagar</button>
        </div>
      ` : `
        <h3 style="color:var(--muted);margin:0 0 10px;">Slot ${i} — vazio</h3>
        <button class="small secondary" onclick="startSetupInSlot(${i})">Nova Carreira Aqui</button>
      `}
    </div>`;
  }
  return `
  <div class="card" style="margin-top:20px;text-align:center;padding:30px 20px;">
    <h1>APEX</h1>
    <h3 style="margin-bottom:18px;">Modo Carreira — Da Fórmula 3 à Fórmula 1</h3>
    <p class="muted" style="max-width:560px;margin:0 auto;">
      Comece como um jovem piloto de F3, com o grid de 24 carros na F3, 22 na F2 e 22 na F1, suba para a F2 e chegue à Fórmula 1 pra correr
      contra o grid real de 2026 — Verstappen, Hamilton, Norris, Alonso e companhia.
    </p>
  </div>
  <div class="card">
    <h2>Carreiras Salvas</h2>
    <p class="muted" style="margin-top:0;font-size:0.82rem;">Escolha um slot pra continuar ou começar uma carreira nova.</p>
    <div class="row" style="flex-direction:column;">${slots}</div>
  </div>
  <p class="footer-note">Grid de F1 baseado no elenco real da temporada 2026; F3 2026 usa equipes e pilotos oficiais. Overalls calculados
  com base na temporada 2025 + início de 2026. Classificação em 3 etapas (Q1/Q2/Q3), clima variável,
  safety cars, entrevistas e progresso salvo automaticamente neste navegador.</p>
  `;
}
function continueSlot(n){ const g = loadSlot(n); if(g){ game = g; render(); } }
function startSetupInSlot(n){
  if(slotInfo(n) && !confirm("Isso vai sobrescrever a carreira salva nesse slot. Continuar?")) return;
  clearSlot(n);
  game = newGameState();
  game.saveSlot = n;
  game.screen = "setup";
  render();
}
function deleteSlot(n){
  if(confirm("Apagar essa carreira salva? Essa ação não pode ser desfeita.")){ clearSlot(n); render(); }
}
function startSetup(){ game = newGameState(); game.screen = "start"; render(); }

/* ================= TELA: SETUP ================= */
function screenSetup(){
  const d = game.driver;
  const starters = F3_TEAMS.filter(t=>t.starter);
  const ageValid = d.age>=16 && d.age<=20;
  return `
  <div class="card">
    <h2>Ficha do Piloto</h2>
    <label class="field"><span>NOME DO PILOTO</span>
      <input type="text" id="nameInput" placeholder="Ex: Rafael Almeida" value="${d.name}" oninput="game.driver.name=this.value" onblur="render()">
    </label>
    <label class="field" style="max-width:220px;"><span>IDADE (16 a 20 — mínima da FIA F3)</span>
      <input type="number" id="ageInput" min="16" max="20" value="${d.age}"
        oninput="game.driver.age=parseInt(this.value)||0"
        onblur="game.driver.age=clamp(game.driver.age||16,16,20); render()">
    </label>
    <span style="display:block;color:var(--muted);font-size:0.8rem;margin-bottom:4px;font-family:var(--mono);">BANDEIRA</span>
    <div class="flaggrid">
      ${FLAG_OPTIONS.map(([f,label])=>`
        <div class="flagbtn ${d.flag===f?'selected':''}" title="${label}" onclick="selectFlag('${f}')">${f}</div>
      `).join("")}
    </div>
  </div>

  <div class="card">
    <h2>Estilo de Pilotagem</h2>
    <div class="row">
      ${STYLE_OPTIONS.map(s=>`
        <div class="teamcard ${d.style===s.id?'selected':''}" onclick="selectStyle('${s.id}')">
          <h3 style="color:var(--text);">${s.label}</h3>
          <p class="muted" style="font-size:0.8rem;margin:4px 0 0;">${s.desc}</p>
        </div>`).join("")}
    </div>
  </div>

  <div class="card">
    <h2>Academia de Base <span class="tag">opcional</span></h2>
    <p class="muted" style="margin-top:0;">Vincular-se a uma academia dá bônus de atributos, ajuda extra no desenvolvimento do carro a cada temporada, e prioridade num contrato futuro naquela equipe — mas, em troca, você fica de fora das ofertas da maior rival dela na F1.</p>
    <div class="row">
      ${ACADEMIES.map(a=>`
        <div class="teamcard ${d.academy===a.id?'selected':''}" onclick="selectAcademy('${a.id}')">
          <h3 style="color:var(--text);">${a.name}</h3>
          ${a.rival ? `<p class="muted" style="font-size:0.72rem;margin:4px 0 0;">Fora das ofertas da ${teamNameStatic(a.rival)}</p>` : ""}
        </div>`).join("")}
    </div>
  </div>

  <div class="card">
    <h2>Escolha sua Equipe na Fórmula 3</h2>
    <p class="muted" style="margin-top:0;">Toda carreira começa na base. Suba de categoria com bons resultados.</p>
    <div class="row">
      ${starters.map(t=>`
        <div class="teamcard ${d.teamId===t.id?'selected':''}" onclick="selectTeam('${t.id}')">
          <div><span class="swatch" style="background:${t.colors[0]}"></span>
               <span class="swatch" style="background:${t.colors[1]}"></span></div>
          <h3 style="color:var(--text);margin-top:8px;">${t.name}</h3>
          <div class="mono muted" style="font-size:0.78rem;">Carro: ${t.car} · Confiabilidade: ${t.rel}</div>
        </div>`).join("")}
    </div>
  </div>

  <div class="card">
    <h2>Atributos Iniciais</h2>
    <p class="muted" style="margin-top:0;">Você tem <b class="badge-p">${d.pointsToAllocate}</b> pontos de treino pra distribuir.</p>
    ${STAT_KEYS.map(k=>`
      <div class="statrow"><span>${STAT_LABELS[k]}</span>
        <span style="display:flex;align-items:center;gap:8px;">
          <button class="small secondary" onclick="adjustStat('${k}',-1)">−</button>
          <span class="mono" style="width:28px;text-align:center;display:inline-block;">${d.skills[k]}</span>
          <button class="small secondary" onclick="adjustStat('${k}',1)">+</button>
        </span>
      </div>
      <div class="statbar"><div style="width:${d.skills[k]}%;"></div></div>
    `).join("")}
  </div>

  <div class="center">
    <button ${(!d.teamId || !d.name.trim() || !ageValid || !d.style)?"disabled":""} onclick="confirmSetup()">Assinar Contrato e Começar</button>
  </div>
  `;
}
function selectFlag(f){ game.driver.flag = f; render(); }
function selectTeam(id){ game.driver.teamId = id; render(); }
function selectStyle(id){ game.driver.style = id; render(); }
function selectAcademy(id){ game.driver.academy = id; render(); }
function adjustStat(k, delta){
  const d = game.driver;
  if(delta>0){ if(d.pointsToAllocate<=0||d.skills[k]>=70) return; d.skills[k]++; d.pointsToAllocate--; }
  else { if(d.skills[k]<=50) return; d.skills[k]--; d.pointsToAllocate++; }
  render();
}
function confirmSetup(){
  const d = game.driver;
  d.name = (d.name||"").trim() || "Piloto Novato";
  d.age = clamp(d.age||16,16,20);
  const styleObj = STYLE_OPTIONS.find(s=>s.id===d.style);
  if(styleObj) STAT_KEYS.forEach(k=> d.skills[k] = clamp(d.skills[k] + (styleObj.mods[k]||0), 30, 90));
  const acadObj = ACADEMIES.find(a=>a.id===d.academy);
  if(acadObj) STAT_KEYS.forEach(k=> d.skills[k] = clamp(d.skills[k] + (acadObj.mods[k]||0), 30, 90));
  game.grid = buildGrid();
  resetSeasonStandings();
  game.screen = "hub";
  render();
}

/* ================= TELA: HUB ================= */
function pickObjective(){
  const team = teamOf(game.driver.teamId);
  let pool = OBJECTIVE_POOL.slice();
  if(team.car < (tierTeams(game.tier).reduce((a,t)=>a+t.car,0)/tierTeams(game.tier).length) - 5){
    pool = pool.filter(o=>o.id!=="top10"); // carro fraco: objetivo de top10 fica injusto
  }
  return pick(pool);
}
function screenHub(){
  const d = game.driver;
  const nextTrack = game.calendar[game.calendarIdx];
  const standingsArr = Object.entries(game.standings)
    .map(([id,pts])=>({id,pts, driver:game.grid.find(g=>g.id===id)}))
    .sort((a,b)=>b.pts-a.pts);
  const constructors = teamStandingsArr();
  const note = game.lastEventNote;
  game.lastEventNote = null;
  const objNote = game.objectiveResultNote;
  game.objectiveResultNote = null;
  const mateNote = game.teammateDevNote;
  game.teammateDevNote = null;
  if(!game.currentObjective && nextTrack) game.currentObjective = pickObjective();

  return `
  <div class="row">
    <div class="col" style="flex:1.3;">
      <div class="card">
        <h2>Próxima Corrida <span class="tag tier">${tierLabel(game.tier)}</span></h2>
        ${note ? `<div class="note">📋 ${note}</div>` : ""}
        ${objNote ? `<div class="note">${objNote}</div>` : ""}
        ${mateNote ? `<div class="note">${mateNote}</div>` : ""}
        ${nextTrack ? `
          <p style="font-size:1.1rem;margin:4px 0 6px;">${nextTrack.c} ${nextTrack.n}
             <span class="tag">Rodada ${game.calendarIdx+1}/${game.calendar.length}</span></p>
          <p class="muted" style="margin:0 0 14px;font-size:0.85rem;">🎯 Objetivo da corrida: ${game.currentObjective.label}${d.driverNumberStatus?` · <span class="tag">${d.driverNumberStatus}</span>`:""}</p>
          <button onclick="goPractice()">Treinos Livres — FP1 / Simulador / Pneus</button>
        ` : `<p class="muted">Calendário concluído.</p><button onclick="finishSeason()">Ver Resultado da Temporada</button>`}
      </div>
      <div class="card" style="border-left:3px solid var(--gold);">
        <h3 style="color:var(--gold);margin:0;">📋 Meta da Diretoria — ${tierLabel(game.tier)}</h3>
        <p class="muted" style="margin:6px 0 0;">${game.seasonGoal ? game.seasonGoal.text : ""}</p>
      </div>
      <div class="card">
        <h2>Desenvolvimento do Carro <span class="tag">XP disponível: ${d.xp}</span></h2>
        <p class="muted" style="margin-top:0;font-size:0.82rem;">Use XP pra ajudar os engenheiros a evoluir o carro da equipe nesta temporada (em vez de treinar seus atributos).
        ${game.teammateDevCount ? ` Seu companheiro já contribuiu <b class="badge-p">${game.teammateDevCount}x</b> este ano.` : ""}</p>
        <div class="row">
          ${["motor","aero","chassi","confiabilidade"].map(area=>{
            const lvl = d.carDev[area]; const cost = (lvl+1)*45;
            const label = area==="motor"?"Motor":area==="aero"?"Aerodinâmica":area==="chassi"?"Chassi":"Confiabilidade";
            return `<div class="col" style="min-width:130px;text-align:center;background:var(--surface2);border-radius:8px;padding:10px;">
              <h3 style="color:var(--text);margin:0 0 4px;">${label}</h3>
              <div class="mono muted" style="margin-bottom:8px;">Nível ${lvl}</div>
              <button class="small secondary" ${d.xp<cost?"disabled":""} onclick="upgradeCarDev('${area}')">+1 (${cost} XP)</button>
            </div>`;
          }).join("")}
        </div>
      </div>
      <div class="card">
        <h2>Campeonato de Pilotos <span class="tag">${standingsArr.length} pilotos</span></h2>
        <div class="tablewrap">
        <table>
          <tr><th>#</th><th>Piloto</th><th>Equipe</th><th>Pts</th></tr>
          ${standingsArr.map((s,i)=>`
            <tr class="${s.id==='player'?'me':''}">
              <td>${i+1}</td><td>${s.driver.flag} ${s.driver.name}</td>
              <td class="muted">${teamName(s.driver.teamId)}</td><td>${s.pts}</td>
            </tr>`).join("")}
        </table>
        </div>
      </div>
      <div class="card">
        <h2>Campeonato de Construtores</h2>
        <div class="tablewrap" style="max-height:280px;">
        <table>
          <tr><th>#</th><th>Equipe</th><th>Pts</th></tr>
          ${constructors.map((s,i)=>`
            <tr class="${s.team.id===d.teamId?'me':''}">
              <td>${i+1}</td><td>${s.team.name}</td><td>${s.pts}</td>
            </tr>`).join("")}
        </table>
        </div>
      </div>
    </div>
    <div class="col" style="max-width:300px;">
      <div class="card">
        <h2>Piloto <span class="ovr" style="float:right;">${overall(d.skills)} OVR</span></h2>
        <p class="mono muted" style="margin:0 0 8px;">Nível ${d.level} · XP ${d.xp} · Rep ${d.reputation}</p>
        <p class="mono muted" style="margin:0 0 8px;">Estilo: ${STYLE_OPTIONS.find(s=>s.id===d.style)?.label||"—"}</p>
        ${STAT_KEYS.map(k=>`
          <div class="statrow"><span>${STAT_LABELS[k]}</span><span class="mono">${d.skills[k]}</span></div>
          <div class="statbar"><div style="width:${d.skills[k]}%;"></div></div>
        `).join("")}
      </div>
      <div class="card">
        <h2>Carreira</h2>
        <div class="statrow"><span>Vitórias</span><span class="mono">${d.career.wins}</span></div>
        <div class="statrow"><span>Pódios</span><span class="mono">${d.career.podiums}</span></div>
        <div class="statrow"><span>Poles</span><span class="mono">${d.career.poles}</span></div>
        <div class="statrow"><span>Voltas rápidas</span><span class="mono">${d.career.fastestLaps}</span></div>
        <div class="statrow"><span>Títulos F1</span><span class="mono">${d.career.titles}</span></div>
        <div class="statrow"><span>Campeão F3</span><span class="mono">${d.career.f3Champion?"Sim":"Não"}</span></div>
        <div class="statrow"><span>Campeão F2</span><span class="mono">${d.career.f2Champion?"Sim":"Não"}</span></div>
        ${d.achievements.length ? `<div class="badge-list">${d.achievements.map(id=>`<span class="badge">${ACHIEVEMENTS.find(a=>a.id===id)?.label||id}</span>`).join("")}</div>` : ""}
      </div>
      <div class="card center">
        <button class="danger small" onclick="confirmNewCareer()">Apagar Save / Nova Carreira</button>
      </div>
    </div>
  </div>
  `;
}
function confirmNewCareer(){
  if(confirm("Tem certeza que quer apagar seu progresso e começar uma nova carreira?")){
    clearSave(); game = newGameState(); game.screen="start"; render();
  }
}
function upgradeCarDev(area){
  const d = game.driver; const cost = (d.carDev[area]+1)*45;
  if(d.xp < cost) return;
  d.xp -= cost; d.carDev[area]++;
  render();
}

/* ================= EVENTO DE CARREIRA ================= */
function screenEvent(){
  const ev = CAREER_EVENTS[game.pendingEventIdx];
  return `<div class="card">
    <h2>${ev.title}</h2>
    <p class="muted" style="margin-top:0;">${ev.text}</p>
    <div class="row" style="flex-direction:column;">
      ${ev.options.map((o,i)=>`<div class="teamcard" onclick="resolveEvent(${i})"><h3 style="color:var(--text);">${o.label}</h3></div>`).join("")}
    </div>
  </div>`;
}
function resolveEvent(i){
  const ev = CAREER_EVENTS[game.pendingEventIdx]; const opt = ev.options[i];
  game.lastEventNote = null;
  opt.effect(game.driver, game);
  if(!game.lastEventNote) game.lastEventNote = "Decisão registrada.";
  game.pendingEventIdx = null;
  game.screen = "hub"; render();
}

/* ================= TREINO LIVRE ================= */
function goPractice(){
  const track = game.calendar[game.calendarIdx];
  const rainChance = track.rainProne ? 0.08 : 0.03;
  const roll = Math.random();
  game.weather = roll < rainChance ? "rain" : (roll < rainChance + 0.32 ? "cloudy" : "dry");
  game.qualiTrack = track;
  game.practiceResult = null;
  game.practiceLastResult = null;
  game.practiceSessionsDone = [];
  game.screen = "practice"; render();
}
function getEngineerTip(){
  const d = game.driver; const track = game.qualiTrack; const w = game.weather;
  if(w==="rain") return "As nuvens estão carregadas — chuva exige confiança, técnica de curva e controle do carro.";
  if(w==="cloudy") return "Pista nublada e temperaturas mais baixas. A janela de pneus e a consistência podem fazer diferença.";
  if(track.type==="power") return "Pista de alta velocidade hoje. Motor e aerodinâmica de baixo arrasto vão fazer diferença nas retas.";
  if(track.type==="technical") return "Traçado técnico, cheio de curvas — precisão, técnica de curva e ritmo importam muito aqui.";
  const lowest = STAT_KEYS.reduce((a,b)=> d.skills[a]<d.skills[b]?a:b);
  return `A telemetria mostra que seu ponto fraco no momento é ${STAT_LABELS[lowest]}. Vale focar o simulador nisso.`;
}
function runPractice(type){
  const d = game.driver;
  if(game.practiceSessionsDone.includes(type)) return;
  const session = PRACTICE_SESSIONS.find(x=>x.id===type);
  if(!session) return;

  let focus = d.skills[session.bonusStat];
  if(type==="fp1") focus = (d.skills.curvas + d.skills.consistencia + d.skills.pilotagem)/3;
  if(type==="sim") focus = (d.skills.ritmo + d.skills.pilotagem)/2;
  if(type==="tires") focus = (d.skills.pneus + d.skills.consistencia)/2;

  const weatherMod = game.weather==="rain" ? (d.skills.chuva-60)*0.12 : game.weather==="cloudy" ? 1 : 0;
  const roll = focus + weatherMod + rnd(-12,12);
  let tier, xpGain, note;
  if(roll>=88){ tier="excelente"; xpGain=rndInt(session.base+14,session.base+24); note=`Sessão ${session.label} excelente! A telemetria trouxe dados valiosos.`; }
  else if(roll>=70){ tier="sólida"; xpGain=rndInt(session.base+5,session.base+13); note=`Sessão ${session.label} sólida. Você encontrou um bom ritmo.`; }
  else if(roll>=52){ tier="discreta"; xpGain=rndInt(Math.max(8,session.base-5),session.base+4); note=`Sessão ${session.label} discreta. Há margem para evoluir.`; }
  else { tier="difícil"; xpGain=rndInt(5,Math.max(7,session.base-8)); note=`Sessão ${session.label} difícil. O carro exigiu bastante de você.`; }

  const finalXp = Math.round(xpGain*PROGRESS_MULT);
  d.xp += finalXp;
  game.practiceSessionsDone.push(type);

  let statBonusNote = null;
  if((tier==="excelente" && rnd(0,1)<0.28) || (tier==="sólida" && rnd(0,1)<0.10)){
    const k = session.bonusStat;
    d.skills[k]=clamp(d.skills[k]+1,0,99);
    statBonusNote = `Evolução técnica: +1 em ${STAT_LABELS[k]} permanentemente!`;
  }
  const perfBoost = tier==="excelente" ? 2 : tier==="sólida" ? 1 : tier==="difícil" ? -1 : 0;
  game.eventPerfMod = (game.eventPerfMod||0) + perfBoost;
  game.practiceLastResult = {tier,xpGain:finalXp,note,statBonusNote,type:session.id,label:session.label};
  game.practiceResult = game.practiceLastResult;
  render();
}
function screenPractice(){
  const track = game.qualiTrack || game.calendar[game.calendarIdx];
  const done = game.practiceSessionsDone||[];
  if(game.practiceLastResult){
    const r = game.practiceLastResult;
    const canMore = done.length < 3;
    return `<div class="card">
      <h2>Treino Concluído</h2>
      <p>${r.note}</p>
      ${r.statBonusNote ? `<p style="color:var(--teal);">${r.statBonusNote}</p>` : ""}
      <p style="font-size:1.1rem;"><b class="badge-p">+${r.xpGain} XP</b></p>
      <p class="muted mono">Sessões realizadas: ${done.length}/3</p>
      <div class="row" style="margin-top:16px;">
        ${canMore ? `<button onclick="game.practiceLastResult=null; render()">Fazer outra sessão</button>` : ""}
        <button class="secondary" onclick="goQuali()">Ir para Classificação</button>
      </div>
    </div>`;
  }
  const available = PRACTICE_SESSIONS.filter(x=>!done.includes(x.id));
  return `<div class="card">
    <h2>Treinos Livres — ${track.c} ${track.n} <span class="tag ${game.weather==='rain'?'rain':''}">${WEATHER_LABEL[game.weather]}</span></h2>
    <p class="muted" style="margin-top:0;">Você pode fazer até <b>3 sessões</b> antes da classificação. Cada sessão rende XP de acordo com seu desempenho e pode melhorar uma habilidade.</p>
    <div class="log" style="height:auto;padding:12px;">
      <div class="hi">📻 Engenheiro de pista:</div>
      <div class="muted" style="margin-top:6px;">"${getEngineerTip()}"</div>
    </div>
    <div class="row" style="flex-direction:column;margin-top:12px;">
      ${available.map(x=>`
        <div class="teamcard" onclick="runPractice('${x.id}')">
          <h3 style="color:var(--text);">${x.label}</h3>
          <p class="muted" style="font-size:0.78rem;margin:4px 0;">${x.desc}</p>
          <span class="tag">Foco: ${STAT_LABELS[x.bonusStat]}</span>
        </div>`).join("")}
    </div>
    <div class="center" style="margin-top:16px;"><button class="secondary" onclick="goQuali()">Pular treinos e ir para classificação</button></div>
  </div>`;
}

/* ================= CLASSIFICAÇÃO: Q1 / Q2 / Q3 ================= */
function goQuali(){
  const track = game.calendar && game.calendar[game.calendarIdx];
  if(!track){ game.screen="hub"; render(); return; }
  if(!game.qualiTrack || game.qualiTrack !== track){
    const rainChance = track.rainProne ? 0.08 : 0.03;
    game.weather = rnd(0,1) < rainChance ? "rain" : (rnd(0,1) < 0.32 ? "cloudy" : "dry");
    game.qualiTrack = track;
  }
  runQ1();
}
function runQ1(){
  const track = game.qualiTrack;
  let scored = game.grid.map(r=> ({...r, perf: calcQualiPerf(r, track)})).sort((a,b)=>b.perf-a.perf);
  const N = scored.length;
  const elim = Math.max(2, Math.round(N*0.23));
  game.q1Full = scored;
  game.q1Advance = scored.slice(0, N-elim);
  game.q1Eliminated = scored.slice(N-elim);
  game.screen = "qualiQ1"; render();
}
function runQ2(){
  const track = game.qualiTrack;
  let scored = game.q1Advance.map(r=> ({...r, perf: calcQualiPerf(r, track)})).sort((a,b)=>b.perf-a.perf);
  const N = scored.length;
  const target = Math.min(10, N);
  const elim = Math.max(0, N-target);
  game.q2Full = scored;
  game.q2Advance = scored.slice(0, N-elim);
  game.q2Eliminated = scored.slice(N-elim);
  game.screen = "qualiQ2"; render();
}
function runQ3(){
  const track = game.qualiTrack;
  let scored = game.q2Advance.map(r=> ({...r, perf: calcQualiPerf(r, track)})).sort((a,b)=>b.perf-a.perf);
  game.q3Result = scored;
  game.screen = "qualiQ3"; render();
}
function screenQualiStage(label, fullList, advanceCount, nextFnName, btnLabel){
  const playerIdx = fullList.findIndex(r=>r.isPlayer);
  const playerAdvanced = playerIdx>=0 && playerIdx < advanceCount;
  const droppedHere = fullList.slice(advanceCount).map(r=>r.flag+" "+r.name).join(", ");
  return `<div class="card">
    <h2>Classificação — ${label} <span class="tag ${game.weather==='rain'?'rain':''}">${WEATHER_LABEL[game.weather]}</span></h2>
    <p class="muted" style="margin-top:0;">Os ${advanceCount} melhores avançam. ${playerIdx>=0 ? (playerAdvanced?"Você avançou! 🎉":"Você foi eliminado nesta etapa.") : ""}</p>
    <div class="tablewrap">
    <table>
      <tr><th>#</th><th>Piloto</th><th>Equipe</th></tr>
      ${fullList.map((r,i)=>`
        <tr class="${r.isPlayer?'me':''} ${i>=advanceCount?'elim':''}"><td>${i+1}</td><td>${r.flag} ${r.name}</td><td class="muted">${teamName(r.teamId)}</td></tr>
      `).join("")}
    </table>
    </div>
    <p class="muted" style="font-size:0.75rem;margin-top:10px;">Eliminados: ${droppedHere}</p>
    <div class="center" style="margin-top:16px;"><button onclick="${nextFnName}()">${btnLabel}</button></div>
  </div>`;
}
function screenQualiQ3(){
  const playerIdx = game.q3Result.findIndex(r=>r.isPlayer);
  const track = game.qualiTrack;
  return `<div class="card">
    <h2>Classificação — Q3 (disputa pela pole) <span class="tag ${game.weather==='rain'?'rain':''}">${WEATHER_LABEL[game.weather]}</span></h2>
    <p class="muted" style="margin-top:0;">${playerIdx>=0 ? `Você larga em P${playerIdx+1} entre os 10 primeiros!` : "Você não chegou ao Q3."}</p>
    <div class="tablewrap">
    <table>
      <tr><th>Pos</th><th>Piloto</th><th>Equipe</th><th>Volta</th></tr>
      ${game.q3Result.map((r,i)=>`
        <tr class="${r.isPlayer?'me':''}"><td>${i+1}</td><td>${r.flag} ${r.name}</td><td class="muted">${teamName(r.teamId)}</td><td class="mono">${estimateLapTime(r.perf, track)}</td></tr>
      `).join("")}
    </table>
    </div>
    <div class="center" style="margin-top:16px;"><button onclick="finalizeQuali()">Ver Grid de Largada</button></div>
  </div>`;
}
function finalizeQuali(){
  const full = [...game.q3Result, ...(game.q2Eliminated||[]), ...(game.q1Eliminated||[])];
  full.forEach((r,i)=> r.grid = i+1);
  game.lastQuali = {track: game.qualiTrack, weather: game.weather, results: full};
  if(game.weather==="rain" && ["soft","medium","hard"].includes(game.raceStrategy.tire)) game.raceStrategy.tire = "intermediate";
  if(game.weather==="dry" && ["intermediate","wet"].includes(game.raceStrategy.tire)) game.raceStrategy.tire = "medium";
  game.screen = "quali"; render();
}
function screenQuali(){
  const q = game.lastQuali;
  const playerRow = q.results.find(r=>r.isPlayer);
  return `
  <div class="card">
    <h2>Grid de Largada — ${q.track.c} ${q.track.n} <span class="tag ${q.weather==='rain'?'rain':''}">${WEATHER_LABEL[q.weather]}</span></h2>
    <p class="muted" style="margin-top:0;">Você larga em <b class="badge-p">P${playerRow.grid}</b> · ${q.results.length} pilotos na pista.</p>
    <div class="tablewrap">
    <table>
      <tr><th>Grid</th><th>Piloto</th><th>Equipe</th></tr>
      ${q.results.map(r=>`
        <tr class="${r.isPlayer?'me':''}"><td>${r.grid}</td><td>${r.flag} ${r.name}</td><td class="muted">${teamName(r.teamId)}</td></tr>
      `).join("")}
    </table>
    </div>
    <div class="center" style="margin-top:16px;"><button onclick="goStrategy()">Definir Estratégia</button></div>
  </div>`;
}

/* ================= ESTRATÉGIA (PNEU + ABORDAGEM) ================= */
function goStrategy(){ game.screen = "strategy"; render(); }
function screenStrategy(){
  const s = game.raceStrategy || (game.raceStrategy={tire:"medium",approach:"balanced"});
  const w = TIRE_OPTIONS.some(t=>t[game.weather]) ? game.weather : "dry";
  game.weather = w;
  return `
  <div class="card">
    <h2>Estratégia de Corrida <span class="tag ${w==='rain'?'rain':''}">${WEATHER_LABEL[w]}</span></h2>
    <p class="muted" style="margin-top:0;">Escolha o composto de pneu e sua abordagem pra corrida de hoje.</p>
    <h3>Composto de Pneu</h3>
    <div class="row">
      ${TIRE_OPTIONS.map(t=>{
        const eff = t[w];
        return `
        <div class="teamcard ${s.tire===t.id?'selected':''}" onclick="setStrategy('tire','${t.id}')">
          <h3 style="color:var(--text);">${t.label}</h3>
          <p class="muted" style="font-size:0.76rem;margin:4px 0 0;">${t.desc}</p>
          <div class="mono muted" style="font-size:0.72rem;margin-top:6px;">Desempenho ${eff.perf>=0?'+':''}${eff.perf} · Risco ${Math.round(eff.riskChance*100)}%</div>
        </div>`;}).join("")}
    </div>
    <h3 style="margin-top:16px;">Abordagem</h3>
    <div class="row">
      ${APPROACH_OPTIONS.map(a=>`
        <div class="teamcard ${s.approach===a.id?'selected':''}" onclick="setStrategy('approach','${a.id}')">
          <h3 style="color:var(--text);">${a.label}</h3>
          <p class="muted" style="font-size:0.78rem;margin:4px 0 0;">${a.desc}</p>
        </div>`).join("")}
    </div>
    <div class="center" style="margin-top:18px;"><button onclick="startRace()">Confirmar e Largar!</button></div>
  </div>`;
}
function setStrategy(field, id){ game.raceStrategy[field] = id; render(); }

/* ================= CORRIDA ================= */
function aiPickTire(){
  if(game.weather==="rain") return pick([TIRE_OPTIONS.find(t=>t.id==="intermediate"), TIRE_OPTIONS.find(t=>t.id==="intermediate"), TIRE_OPTIONS.find(t=>t.id==="wet"), TIRE_OPTIONS.find(t=>t.id==="soft")]);
  return pick([TIRE_OPTIONS.find(t=>t.id==="soft"), TIRE_OPTIONS.find(t=>t.id==="medium"), TIRE_OPTIONS.find(t=>t.id==="medium"), TIRE_OPTIONS.find(t=>t.id==="hard")]);
}
function startRace(){
  const q = game.lastQuali;
  if(!q || !q.track || !Array.isArray(q.results) || !q.results.length){ game.screen="hub"; render(); return; }
  const track = q.track;
  const strategy = game.raceStrategy || (game.raceStrategy={tire:"medium",approach:"balanced"});

  // incidente da corrida (evento único, sorteado no início)
  const incRoll = Math.random();
  let incident = null;
  if(incRoll<0.08) incident="safety_car";
  else if(incRoll<0.13) incident="vsc";
  else if(incRoll<0.15) incident="weather_flip";
  else if(incRoll<0.16) incident="red_flag";
  else if(incRoll<0.175) incident="major_accident";

  let results = q.results.map(r=>{
    const team = teamOf(r.teamId);
    let tireOpt, approachOpt;
    if(r.isPlayer){
      tireOpt = TIRE_OPTIONS.find(t=>t.id===strategy.tire) || TIRE_OPTIONS.find(t=>t.id==="medium");
      approachOpt = APPROACH_OPTIONS.find(a=>a.id===strategy.approach) || APPROACH_OPTIONS.find(a=>a.id==="balanced");
    } else {
      tireOpt = aiPickTire();
      approachOpt = pick(APPROACH_OPTIONS);
    }
    const eff = tireOpt[game.weather];
    let dnfChance = clamp(1.2 + (82-effectiveReliability(team))*0.12, 0.8, 4.2) * eff.dnfMult * approachOpt.dnfMult;
    if(game.weather==="rain" && (tireOpt.id==="soft" || tireOpt.id==="medium" || tireOpt.id==="hard")) dnfChance *= 1.25;
    dnfChance = clamp(dnfChance, 0.6, 7.5);
    let overtakeDiffMult = track.type==="technical" ? 0.55 : track.type==="power" ? 1.35 : 1.0;
    let carW = 0.42, skillW = 0.36;
    if(track.type==="power"){ carW+=0.04; skillW-=0.04; }
    else if(track.type==="technical"){ carW-=0.04; skillW+=0.04; }
    const gridBonus = (q.results.length-r.grid)*0.12;
    const overtakeFactor = (r.skills.ultrapassagem + r.skills.pilotagem)/2 * 0.06 * approachOpt.perfMult * overtakeDiffMult;
    const rainBonus = game.weather==="rain" ? (r.skills.chuva*0.07 + r.skills.pneus*0.04 + r.skills.consistencia*0.02) : game.weather==="cloudy" ? r.skills.consistencia*0.025 : 0;
  const curveBonus = track && track.type==="technical" ? r.skills.curvas*0.08 : 0;
    const qualiAnchor = Number.isFinite(r.perf) ? r.perf : 0;
    const raceBase = carRatingWithDev(team)*carW + avgSkill(r.skills)*skillW + rainBonus + curveBonus;
    let perf = raceBase*0.62 + qualiAnchor*0.38 + gridBonus + (r.form||0)*0.45 + (r.grid>10?overtakeFactor:0) + eff.perf + rnd(-2.5,2.5);

    // pit stop (flavor + pequeno impacto)
    const pitQuality = effectiveReliability(team) + rnd(-18,18);
    let pitNote = null;
    if(pitQuality>95){ perf+=2; pitNote="perfeito"; }
    else if(pitQuality<38){ perf-=4; pitNote="lento"; }

    if(r.isPlayer) perf += (game.eventPerfMod||0);

    // incidente de clima no meio da corrida: pune quem está no pneu errado pra nova condição
    if(incident==="weather_flip"){
      const suited = game.weather==="rain" ? (tireOpt.id==="intermediate"||tireOpt.id==="wet") : (tireOpt.id!=="intermediate"&&tireOpt.id!=="wet");
      perf += suited ? rnd(0.5,2) : -rnd(2,4);
    }

    const dnf = rnd(0,100) < dnfChance;
    if(!dnf && rnd(0,1) < eff.riskChance){ perf -= rnd(eff.riskPenalty[0], eff.riskPenalty[1]); }
    return {...r, perf, dnf, tireOpt, approachOpt, pitNote, dnfCause: dnf?pick(DNF_CAUSES):null};
  });

  if(incident==="major_accident"){
    const candidates = results.filter(r=>!r.dnf);
    if(candidates.length>3){
      const victim = candidates[rndInt(3, candidates.length-1)];
      victim.dnf = true; victim.dnfCause = "acidente";
    }
  }

  let finishers = results.filter(r=>!r.dnf).sort((a,b)=>b.perf-a.perf);
  let dnfList = results.filter(r=>r.dnf).sort(()=>Math.random()-0.5);

  if(incident==="safety_car" && finishers.length>=2){
    const swaps = rndInt(2,Math.min(5,finishers.length-1));
    for(let s=0;s<swaps;s++){
      const maxIndex = Math.min(16,finishers.length-2);
      const i = rndInt(0,Math.max(0,maxIndex));
      const a = finishers[i], b = finishers[i+1];
      const aHold = avgSkill(a.skills); const bHold = avgSkill(b.skills);
      if(rnd(0,1) < 0.5 - (aHold-bHold)/300){ [finishers[i],finishers[i+1]] = [finishers[i+1],finishers[i]]; }
    }
  }
  finishers.forEach((r,i)=> r.pos=i+1);
  const top10 = finishers.slice(0,10);
  const flPick = top10.length ? top10.slice().sort((a,b)=>b.skills.ritmo-a.skills.ritmo)[0] : null;
  finishers.forEach((r,i)=>{
    let pts=POINTS[i]||0;
    if(flPick && r.id===flPick.id) pts+=1;
    r.points=pts;
  });
  const playerFinal = finishers.find(r=>r.isPlayer);
  const playerBestLap = playerFinal ? estimateLapTime(playerFinal.perf+8, track) : "—";
  game.lastRace = {track, finishers, dnfList, flPick, incident, playerBestLap};

  let log = [{t:`🏁 Largada em ${track.n}! ${WEATHER_LABEL[game.weather]}`, cls:"hi"}];
  const q1 = q.results[0];
  log.push({t:`${q1.flag} ${q1.name} sai na pole e mantém a ponta na primeira curva.`, cls:""});
  const playerRow = results.find(r=>r.isPlayer);
  if(playerRow.tireOpt.id!=="medium" || playerRow.approachOpt.id!=="balanced"){
    log.push({t:`🔧 ${game.driver.name} larga com ${playerRow.tireOpt.label.toLowerCase()} e abordagem "${playerRow.approachOpt.label}".`, cls:""});
  }
  if(incident==="safety_car") log.push({t:`🚨 Safety Car na pista! O pelotão se reagrupa.`, cls:"sc"});
  if(incident==="vsc") log.push({t:`🚨 Virtual Safety Car acionado após um incidente.`, cls:"sc"});
  if(incident==="red_flag") log.push({t:`🚩 Bandeira vermelha! A corrida é interrompida e depois reiniciada.`, cls:"sc"});
  if(incident==="weather_flip") log.push({t: game.weather==="dry" ? "🌦️ Começa a chover na pista, mudando tudo!" : "🌦️ A chuva para e a pista seca rapidamente!", cls:"sc"});
  dnfList.forEach(dr=> log.push({t:`💥 ${dr.flag} ${dr.name} (${teamName(dr.teamId)}) abandona a prova — ${dr.dnfCause}.`, cls:"bad"}));
  const playerGrid = q.results.find(r=>r.isPlayer).grid;
  if(playerFinal){
    if(playerRow.pitNote) log.push({t: playerRow.pitNote==="perfeito" ? "🔧 Pit stop perfeito da sua equipe!" : "🔧 Pit stop lento — perdeu tempo nos boxes.", cls: playerRow.pitNote==="perfeito"?"hi":"bad"});
    const gained = playerGrid - playerFinal.pos;
    if(gained>0) log.push({t:`📈 ${game.driver.name} larga em P${playerGrid} e sobe pra P${playerFinal.pos} (+${gained})!`, cls:"hi"});
    else if(gained<0) log.push({t:`📉 ${game.driver.name} larga em P${playerGrid} e cai pra P${playerFinal.pos} (${gained}). Corrida difícil.`, cls:"bad"});
    else log.push({t:`➡️ ${game.driver.name} mantém a posição de largada, P${playerFinal.pos}.`, cls:""});
  } else log.push({t:`💥 ${game.driver.name} sofre um abandono (${playerRow.dnfCause}). Fim de semana pra esquecer.`, cls:"bad"});
  const winner = finishers[0];
  if(winner) log.push({t:`🏆 Vitória de ${winner.flag} ${winner.name} (${teamName(winner.teamId)})!`, cls:"win"});
  if(flPick) log.push({t:`⚡ Volta mais rápida: ${flPick.flag} ${flPick.name} — ${estimateLapTime(flPick.perf+8, track)}.`, cls:"hi"});
  if(playerFinal) log.push({t:`🎯 ${game.driver.name} termina em P${playerFinal.pos} — ${playerFinal.points} ponto(s).`, cls:"hi"});

  game.raceLogQueue = log; game.screen = "race"; render(); playRaceLog();
}
function screenRace(){
  return `<div class="card">
    <h2>Corrida ao Vivo — ${game.lastRace.track.c} ${game.lastRace.track.n}</h2>
    <div class="log" id="raceLog"></div>
    <div class="center"><button id="raceContinueBtn" style="display:none;" onclick="goRaceResult()">Ver Resultado Completo</button></div>
  </div>`;
}
function playRaceLog(){
  const logEl = document.getElementById("raceLog");
  const queue = game.raceLogQueue.slice(); let i=0;
  function step(){
    if(!document.getElementById("raceLog")) return;
    if(i>=queue.length){ const btn=document.getElementById("raceContinueBtn"); if(btn) btn.style.display="inline-block"; return; }
    const item = queue[i]; const div = document.createElement("div");
    div.className = item.cls; div.textContent = item.t;
    logEl.appendChild(div); logEl.scrollTop = logEl.scrollHeight;
    i++; setTimeout(step, 420);
  }
  step();
}
function goRaceResult(){ game.screen = "raceresult"; render(); }
function screenRaceResult(){
  const r = game.lastRace; const playerFinal = r.finishers.find(f=>f.isPlayer);
  return `<div class="card">
    <h2>Resultado — ${r.track.c} ${r.track.n}</h2>
    ${r.flPick ? `<p class="muted" style="margin-top:0;">⚡ Volta mais rápida: ${r.flPick.flag} ${r.flPick.name} — <span class="mono">${estimateLapTime(r.flPick.perf+8, r.track)}</span></p>` : ""}
    ${playerFinal ? `<p class="mono" style="color:var(--teal);">🏎️ Sua melhor volta: ${r.playerBestLap}</p>` : ""}
    <div class="tablewrap">
    <table><tr><th>Pos</th><th>Piloto</th><th>Equipe</th><th>Volta</th><th>±</th><th>Pts</th></tr>
      ${r.finishers.map(f=>`
        <tr class="${f.isPlayer?'me':''}"><td>${f.pos}</td><td>${f.flag} ${f.name}</td><td class="muted">${teamName(f.teamId)}</td><td class="mono">${f.isPlayer ? r.playerBestLap : estimateLapTime(f.perf+8,r.track)}</td><td>${deltaHTML(f.grid,f.pos)}</td><td>${f.points}</td></tr>`).join("")}
      ${r.dnfList.map(dr=>`
        <tr class="${dr.isPlayer?'me':''}"><td>DNF</td><td>${dr.flag} ${dr.name}</td><td class="muted">${teamName(dr.teamId)}</td><td class="muted">—</td><td class="muted">—</td><td>0</td></tr>`).join("")}
    </table>
    </div>
    <div class="center" style="margin-top:16px;"><button onclick="applyRaceResult()">Continuar</button></div>
  </div>`;
}
function checkAchievements(d){
  ACHIEVEMENTS.forEach(a=>{
    if(!d.achievements.includes(a.id) && a.check(d)) d.achievements.push(a.id);
  });
}
function applyRaceResult(){
  const r = game.lastRace; const d = game.driver; const q = game.lastQuali;
  r.finishers.forEach(f=> game.standings[f.id] = (game.standings[f.id]||0) + f.points);
  const playerFinal = r.finishers.find(f=>f.isPlayer);
  const playerGridPos = q.results.find(x=>x.isPlayer).grid;
  if(playerGridPos===1) d.career.poles++;

  let objectiveAchieved = false;
  if(game.currentObjective){
    const teammate = r.finishers.find(f=>f.isTeammate) || r.dnfList.find(f=>f.isTeammate);
    const teammatePos = teammate ? (teammate.pos || 99) : 99;
    switch(game.currentObjective.id){
      case "top10": objectiveAchieved = !!(playerFinal && playerFinal.pos<=10); break;
      case "q3": objectiveAchieved = playerGridPos<=10; break;
      case "beatTeammate": objectiveAchieved = !!(playerFinal && playerFinal.pos < teammatePos); break;
      case "points": objectiveAchieved = !!(playerFinal && playerFinal.points>0); break;
      case "gainPositions": objectiveAchieved = !!(playerFinal && (playerGridPos-playerFinal.pos)>=3); break;
    }
  }

  if(playerFinal){
    const gained = playerGridPos - playerFinal.pos;
    // XP inteligente: recompensa forte quem supera muito a posição de largada e a expectativa da equipe
    const teamRankArr = tierTeams(game.tier).slice().sort((a,b)=>b.car-a.car);
    const teamRank = teamRankArr.findIndex(t=>t.id===game.driver.teamId)+1;
    const expectedPos = clamp(teamRank*2-1, 1, teamRankArr.length*2);
    const overperform = Math.max(0, expectedPos - playerFinal.pos);
    const gainBonusXp = Math.max(0, gained) * 1.5;
    const overperformXp = overperform * 2.5;
    const baseXp = playerFinal.points * 1.5 + 2;
    d.career.points += playerFinal.points;
    if(playerFinal.pos===1) d.career.wins++;
    if(playerFinal.pos<=3) d.career.podiums++;
    if(playerFinal.id===r.flPick.id) d.career.fastestLaps++;
    if(playerGridPos===1 && playerFinal.pos===1 && playerFinal.id===r.flPick.id){
      d.career.hattricks++;
      const margin = playerFinal.perf - (r.finishers[1]?r.finishers[1].perf:0);
      if(margin>12) d.career.grandChelems++;
    }
    d.xp += Math.round((baseXp + gainBonusXp + overperformXp) * PROGRESS_MULT);
    d.reputation += Math.round((playerFinal.points*1 + (playerFinal.pos<=3?5:0) + (playerFinal.pos===1?10:0) + Math.max(0,gained)*0.8 + (objectiveAchieved?8:0)) * PROGRESS_MULT);
  } else d.xp += Math.round(1 * PROGRESS_MULT);

  game.objectiveResultNote = game.currentObjective ? (objectiveAchieved ? `🎯 Objetivo cumprido: ${game.currentObjective.label} (+reputação)` : `🎯 Objetivo não cumprido: ${game.currentObjective.label}`) : null;
  game.currentObjective = null;

  let xpNeeded = xpForLevel(d.level);
  while(d.xp >= xpNeeded){
    d.xp -= xpNeeded; d.level++;
    d.pointsToAllocate += clamp(3 + Math.floor(d.level/4),3,5); // cada nível rende 3–5 pontos
    xpNeeded = xpForLevel(d.level);
  }
  checkAchievements(d);

  game.grid.forEach(g=> g.form = clamp((g.form||0) + rnd(-1.5,1.5), -4, 4));
  game.eventPerfMod = 0;

  // companheiro de equipe ativo: 40% de chance de ajudar a desenvolver o carro a cada corrida
  game.teammateDevNote = null;
  if(rnd(0,1) < 0.4){
    const areas = ["motor","aero","chassi","confiabilidade"];
    const area = pick(areas);
    d.carDev[area]++;
    game.teammateDevCount = (game.teammateDevCount||0) + 1;
    const areaLabel = area==="motor"?"Motor":area==="aero"?"Aerodinâmica":area==="chassi"?"Chassi":"Confiabilidade";
    const mate = game.grid.find(g=>g.isTeammate);
    game.teammateDevNote = `🔧 ${mate?mate.name:"Seu companheiro"} trouxe uma melhoria de ${areaLabel} pro carro!`;
  }

  game.calendarIdx++;
  game.interviewDone = false; game.fanReaction = null;
  game.screen = "interview"; render();
}

/* ================= ENTREVISTA PÓS-CORRIDA ================= */
const INTERVIEW_QUESTIONS = {
  win: ["Como foi vencer a corrida de hoje?", "Você dominou o fim de semana — qual foi o segredo?", "Essa vitória muda suas expectativas pro campeonato?"],
  podium: ["Mais um pódio! Como avalia o resultado?", "Como foi a corrida por dentro do carro hoje?", "Satisfeito com o ritmo que a equipe trouxe hoje?"],
  points: ["Você pontuou hoje. Como foi a corrida?", "Resultado positivo — o que funcionou bem?", "Como está a confiança pro resto da temporada?"],
  nopoints: ["Corrida sem pontos hoje. O que faltou?", "Fim de semana difícil — o que a equipe vai analisar?", "Ficou fora dos pontos — foi erro seu ou do carro?"],
  dnf: ["Abandono hoje. O que aconteceu?", "Corrida encerrada mais cedo — como você processa isso?", "Quais são os próximos passos depois desse abandono?"],
};
const FAN_COMMENTS_POS = ["Que atuação sensacional hoje! 🔥", "Cada vez mais confiante no carro, dá pra ver.",
  "Assim que se fala! Orgulho de acompanhar essa temporada.", "Um dos melhores do grid, sem dúvidas."];
const FAN_COMMENTS_NEG = ["Podia ter sido mais humilde nessa entrevista...", "Prefiro quando os pilotos deixam o carro falar por eles.",
  "Confiança é bom, mas cuidado pra não parecer arrogante.", "Vamos ver se sustenta esse discurso na próxima corrida."];
const FOLLOWUP_QUESTIONS = [
  "Um jornalista rival pergunta se você não está sendo prepotente demais.",
  "Perguntam se essa sua postura pode afetar o relacionamento com a equipe.",
  "Um repórter questiona se você realmente acredita no que acabou de dizer.",
  "Alguém da imprensa pergunta o que seu companheiro de equipe deve estar pensando agora.",
];
function interviewCategory(){
  const r = game.lastRace; const pf = r.finishers.find(f=>f.isPlayer);
  if(!pf) return "dnf";
  if(pf.pos===1) return "win";
  if(pf.pos<=3) return "podium";
  if(pf.points>0) return "points";
  return "nopoints";
}
function interviewQuestion(){
  const cat=interviewCategory(); const d=game.driver;
  if(d.career.points>100 && cat==="win") return pick(["Você está se tornando um dos nomes da temporada. Já pensa no título?","Depois de mais uma vitória, a pressão pelo campeonato aumentou?","O que mudou no seu nível de pilotagem nesta temporada?"]);
  if((game.lastPlayerPos||99)<=5 && cat!=="dnf") return pick(["Você está brigando na parte de cima do campeonato. Qual é a prioridade agora?","A equipe esperava esse resultado no começo do ano?","Você sente que está pronto para dar o próximo passo?"]);
  return pick(INTERVIEW_QUESTIONS[cat]);
}
function screenInterview(){
  if(game.interviewDone){
    const positive = game.fanReaction.positive;
    const comments = (positive ? FAN_COMMENTS_POS : FAN_COMMENTS_NEG).slice().sort(()=>Math.random()-0.5).slice(0,2);
    return `<div class="card">
      <h2>Reação dos Fãs</h2>
      <div class="emoji-row">${game.fanReaction.emojis}</div>
      <p class="mono" style="color:var(--teal);">🎁 Entrevista: +${game.fanReaction.xp||0} XP</p>
      <div style="margin-top:12px;">
        ${comments.map(c=>`<p class="muted" style="font-size:0.85rem;border-top:1px solid var(--line);padding-top:8px;margin-top:8px;">💬 ${c}</p>`).join("")}
      </div>
      <div class="center" style="margin-top:16px;"><button onclick="afterInterview()">Continuar</button></div>
    </div>`;
  }
  if(game.interviewFollowup){
    return `<div class="card">
      <h2>Pergunta Picante 🎤</h2>
      <p class="muted" style="margin-top:0;">${game.interviewFollowup.question}</p>
      <div class="row" style="flex-direction:column;">
        <div class="teamcard" onclick="resolveFollowup('double')"><h3 style="color:var(--text);">Manter a versão — dobrar a aposta</h3></div>
        <div class="teamcard" onclick="resolveFollowup('soften')"><h3 style="color:var(--text);">Suavizar o tom — recuar um pouco</h3></div>
      </div>
    </div>`;
  }
  const cat = interviewCategory();
  const labels = {
    win: {h:"Humilde — dar todo o crédito à equipe", c:"Confiante — assumir o mérito da vitória", a:"Arrogante — provocar quem ficou pra trás"},
    podium: {h:"Humilde — elogiar o trabalho da equipe", c:"Confiante — falar que o pódio era esperado", a:"Arrogante — dizer que devia ter vencido"},
    points: {h:"Humilde — reconhecer que ainda há trabalho a fazer", c:"Confiante — destacar a evolução do fim de semana", a:"Arrogante — cobrar mais da equipe publicamente"},
    nopoints: {h:"Humilde — assumir a responsabilidade", c:"Confiante — culpar as circunstâncias e seguir em frente", a:"Arrogante — culpar a equipe abertamente"},
    dnf: {h:"Humilde — lamentar e agradecer o apoio", c:"Confiante — dizer que o ritmo estava bom até o incidente", a:"Arrogante — culpar outro piloto pelo abandono"},
  }[cat];
  return `<div class="card">
    <h2>Entrevista Pós-Corrida</h2>
    <p class="muted" style="margin-top:0;">${interviewQuestion()}</p>
    <div class="row" style="flex-direction:column;">
      <div class="teamcard" onclick="answerInterview('humble')"><h3 style="color:var(--text);">${labels.h}</h3></div>
      <div class="teamcard" onclick="answerInterview('confident')"><h3 style="color:var(--text);">${labels.c}</h3></div>
      <div class="teamcard" onclick="answerInterview('arrogant')"><h3 style="color:var(--text);">${labels.a}</h3></div>
    </div>
  </div>`;
}
function answerInterview(style){
  const d = game.driver;
  let positive;
  if(style==="humble"){ d.reputation += 4; d.xp += 6; positive = true; game.interviewBaseReaction = {emojis:"❤️❤️🔥", positive:true, xp:6}; }
  else if(style==="confident"){
    if(Math.random()<0.75){ d.reputation += 7; d.xp += 9; positive = true; game.interviewBaseReaction = {emojis:"🔥🔥❤️", positive:true, xp:9}; }
    else { d.reputation = Math.max(0,d.reputation-3); d.xp += 3; positive = false; game.interviewBaseReaction = {emojis:"😂😡", positive:false, xp:3}; }
  } else {
    if(Math.random()<0.5){ d.reputation += 12; d.xp += 12; positive = true; game.interviewBaseReaction = {emojis:"🔥🔥🔥", positive:true, xp:12}; }
    else { d.reputation = Math.max(0,d.reputation-9); d.xp += 2; positive = false; game.interviewBaseReaction = {emojis:"😡😡😂", positive:false, xp:2}; }
  }
  // 35% de chance de vir uma pergunta picante de seguimento, mais provável se a resposta foi polêmica
  const followChance = style==="arrogant" ? 0.5 : style==="confident" ? 0.32 : 0.18;
  if(Math.random() < followChance){
    game.interviewFollowup = {question: pick(FOLLOWUP_QUESTIONS)};
    render(); return;
  }
  game.fanReaction = game.interviewBaseReaction;
  game.interviewDone = true; render();
}
function resolveFollowup(choice){
  const d = game.driver;
  if(choice==="double"){
    if(Math.random()<0.5){ d.reputation += 8; d.xp += 8; game.fanReaction = {emojis:"🔥🔥🔥🔥", positive:true, xp:8}; }
    else { d.reputation = Math.max(0,d.reputation-10); d.xp += 2; game.fanReaction = {emojis:"😡😡😡", positive:false, xp:2}; }
  } else {
    d.reputation += 3; d.xp += 5;
    game.fanReaction = {emojis: game.interviewBaseReaction.positive?"❤️🔥":"😌❤️", positive:true, xp:5};
  }
  game.interviewFollowup = null;
  game.interviewDone = true; render();
}
function afterInterview(){ game.screen = "training"; render(); }

/* ================= TREINO PÓS-CORRIDA ================= */
function costToTrain(val){ if(val<70) return 1; if(val<85) return 2; if(val<95) return 3; return 4; }
function screenTraining(){
  const d = game.driver; const hasPoints = d.pointsToAllocate>0;
  return `<div class="card">
    <h2>Semana de Treinos</h2>
    ${hasPoints ? `
      <p class="muted" style="margin-top:0;">Você tem <b class="badge-p">${d.pointsToAllocate}</b> ponto(s) de evolução. Acima de 70/85/95 o custo por ponto de atributo aumenta — a perfeição técnica custa caro.</p>
      ${STAT_KEYS.map(k=>{
        const cost = costToTrain(d.skills[k]);
        const canAfford = d.pointsToAllocate>=cost && d.skills[k]<99;
        return `
        <div class="statrow"><span>${STAT_LABELS[k]}</span>
          <span style="display:flex;align-items:center;gap:8px;">
            <span class="mono" style="width:28px;text-align:center;display:inline-block;">${d.skills[k]}</span>
            <button class="small" ${!canAfford?'disabled':''} onclick="trainStat('${k}')">+1 (custo ${cost})</button>
          </span>
        </div>
        <div class="statbar"><div style="width:${d.skills[k]}%;"></div></div>
      `;}).join("")}
    ` : `<p class="muted">Sem pontos de evolução esta semana. Volte pro paddock.</p>`}
    <div class="center" style="margin-top:16px;"><button onclick="backToHubOrSeasonEnd()">Voltar ao Paddock</button></div>
  </div>`;
}
function trainStat(k){
  const d = game.driver; const cost = costToTrain(d.skills[k]);
  if(d.pointsToAllocate<cost || d.skills[k]>=99) return;
  d.skills[k] = clamp(d.skills[k]+1, 0, 99); d.pointsToAllocate-=cost; render();
}
function backToHubOrSeasonEnd(){
  if(game.calendarIdx >= game.calendar.length){ finishSeason(); return; }
  if(Math.random() < 0.3){
    game.pendingEventIdx = rndInt(0, CAREER_EVENTS.length-1);
    game.screen = "event"; render(); return;
  }
  game.screen = "hub"; render();
}

/* ================= FIM DE TEMPORADA ================= */
function marketShuffle(){
  const news = [];
  F1_TEAMS.forEach(team=>{
    team.drivers.forEach((drv,idx)=>{
      if(team.id===game.driver.teamId) return; // não mexe na vaga do jogador
      if(Math.random() < 0.07){
        const used = new Set();
        const oldName = drv.name;
        const newSkills = genAISkills(clamp(team.car-15,45,90), 10);
        const newDrv = {name: genDriverName(used), flag: pick(FLAGS), skills: newSkills};
        team.drivers[idx] = newDrv;
        news.push(`🔄 ${oldName} deixa a ${team.name}. ${newDrv.name} assume a vaga.`);
      }
    });
  });
  game.marketNews = news;
}
function finishSeason(){
  const d = game.driver;
  d.career.seasons++;
  const standingsArr = Object.entries(game.standings)
    .map(([id,pts])=>({id,pts, driver:game.grid.find(g=>g.id===id)}))
    .sort((a,b)=>b.pts-a.pts);
  const playerPos = standingsArr.findIndex(s=>s.id==='player')+1;
  const totalDrivers = standingsArr.length;
  if(playerPos===1){
    if(game.tier==="f3") d.career.f3Champion = true;
    else if(game.tier==="f2") d.career.f2Champion = true;
    else d.career.titles++;
  }

  // Bônus de XP pela temporada como um todo: quanto melhor a colocação final, maior o bônus
  const topFraction = 1 - (playerPos-1)/Math.max(1,totalDrivers-1);
  const raceCount = Math.max(1, game.calendar.length);
  const winsSeason = d.career.wins - (game.seasonStartWins||0);
  const podiumsSeason = d.career.podiums - (game.seasonStartPodiums||0);
  const polesSeason = d.career.poles - (game.seasonStartPoles||0);
  const consistencyBonus = Math.round((podiumsSeason/raceCount)*80);
  const placementXp = Math.round(60 + topFraction*220 + winsSeason*35 + podiumsSeason*12 + polesSeason*8 + consistencyBonus + (playerPos===1?160:0));
  d.xp += placementXp;
  game.lastPlacementXp = placementXp;

  // Avaliação da diretoria: meta da temporada cumprida?
  const goalMet = game.seasonGoal ? playerPos <= game.seasonGoal.targetPos : false;
  game.lastGoalMet = goalMet;
  if(goalMet && game.seasonGoal){
    d.reputation += game.seasonGoal.reward;
    d.xp += 200;
  }

  let xpNeeded = xpForLevel(d.level);
  while(d.xp >= xpNeeded){ d.xp -= xpNeeded; d.level++; d.pointsToAllocate += clamp(3 + Math.floor(d.level/4),3,5); xpNeeded = xpForLevel(d.level); }

  checkAchievements(d);
  game.lastStandingsArr = standingsArr; game.lastPlayerPos = playerPos;
  game.lastConstructorsArr = teamStandingsArr();
  game.marketNews = [];
  if(game.tier==="f1") marketShuffle();
  game.screen = "seasonend"; render();
}
function screenSeasonEnd(){
  const arr = game.lastStandingsArr; const pos = game.lastPlayerPos; const cons = game.lastConstructorsArr;
  const goal = game.seasonGoal;
  return `<div class="card">
    <h2>Fim da Temporada — ${tierLabel(game.tier)}</h2>
    <p style="font-size:1.05rem;">Você terminou em <b class="badge-p">P${pos}</b> no campeonato${pos===1?" — CAMPEÃO! 🏆":"."}</p>
    <p class="mono" style="color:var(--teal);">+${game.lastPlacementXp} XP pela campanha da temporada</p>
    <div class="card" style="border-left:3px solid ${game.lastGoalMet?'var(--teal)':'var(--red)'};margin:12px 0;">
      <h3 style="margin:0;color:var(--text);">Avaliação da Diretoria</h3>
      <p style="margin:6px 0 0;font-size:0.88rem;">
        ${game.lastGoalMet
          ? `Meta cumprida: "${goal?goal.text:''}". A diretoria está satisfeita — bônus de +${goal?goal.reward:0} reputação e +200 XP!`
          : `Meta não atingida: "${goal?goal.text:''}". A diretoria espera mais na próxima temporada.`}
      </p>
    </div>
    <h3>Pilotos</h3>
    <div class="tablewrap">
    <table><tr><th>#</th><th>Piloto</th><th>Equipe</th><th>Pts</th></tr>
      ${arr.map((s,i)=>`
        <tr class="${s.id==='player'?'me':''}"><td>${i+1}</td><td>${s.driver.flag} ${s.driver.name}</td><td class="muted">${teamName(s.driver.teamId)}</td><td>${s.pts}</td></tr>`).join("")}
    </table>
    </div>
    <h3 style="margin-top:14px;">Construtores</h3>
    <div class="tablewrap" style="max-height:260px;">
    <table><tr><th>#</th><th>Equipe</th><th>Pts</th></tr>
      ${cons.map((s,i)=>`
        <tr class="${s.team.id===game.driver.teamId?'me':''}"><td>${i+1}</td><td>${s.team.name}</td><td>${s.pts}</td></tr>`).join("")}
    </table>
    </div>
    <div class="center" style="margin-top:16px;"><button onclick="goContract()">Ver Propostas</button></div>
  </div>`;
}

/* ================= CONTRATOS / PROMOÇÕES ================= */
function goContract(){ game._offers = computeOffers(); game.screen = "contract"; render(); }
function computeOffers(){
  const d = game.driver; const rep = d.reputation; let offers = [];
  const acadObj = ACADEMIES.find(a=>a.id===d.academy);
  const totalDrivers = (game.lastStandingsArr && game.lastStandingsArr.length) || 1;
  const posFraction = (game.lastPlayerPos || totalDrivers) / totalDrivers; // perto de 0 = campanha muito forte
  if(game.tier==="f3"){
    offers.push({type:"stay", teamId:d.teamId, label:`Permanecer na ${teamName(d.teamId)} (F3)`});
    if(rep>=70 && posFraction<=0.6){
      const options = F2_TEAMS.filter(t=>t.starter);
      const t1 = pick(options); let t2 = pick(options.filter(t=>t.id!==t1.id));
      offers.push({type:"promote", tier:"f2", teamId:t1.id, label:`Subir para a F2 — ${t1.name}`});
      offers.push({type:"promote", tier:"f2", teamId:t2.id, label:`Subir para a F2 — ${t2.name}`});
    } else if(rep>=70){
      offers.push({type:"stay", teamId:d.teamId, label:"⚠️ Reputação já daria pra subir, mas a diretoria quer ver você melhor colocado no campeonato antes"});
    }
  } else if(game.tier==="f2"){
    offers.push({type:"stay", teamId:d.teamId, label:`Permanecer na ${teamName(d.teamId)} (F2)`});
    if(rep>=150 && posFraction<=0.5){
      let entryTeams = F1_TEAMS.filter(t=>t.entryTier==="A" && t.id!==(acadObj?acadObj.rival:null));
      if(rep>=300 && posFraction<=0.2){ // campanha de F2 excepcional: já estreia num time mediano
        entryTeams = entryTeams.concat(F1_TEAMS.filter(t=>t.entryTier==="B" && t.id!==(acadObj?acadObj.rival:null)));
      }
      const t1 = pick(entryTeams); let t2 = pick(entryTeams.filter(t=>t.id!==t1.id));
      offers.push({type:"promote", tier:"f1", teamId:t1.id, label:`Subir para a F1 — ${t1.name}`});
      if(t2) offers.push({type:"promote", tier:"f1", teamId:t2.id, label:`Subir para a F1 — ${t2.name}`});
    } else if(rep>=150){
      offers.push({type:"stay", teamId:d.teamId, label:"⚠️ Reputação já daria pra subir, mas a diretoria quer ver você melhor colocado no campeonato antes"});
    }
  } else {
    offers.push({type:"stay", teamId:d.teamId, label:`Permanecer na ${teamName(d.teamId)}`});
    let pool = F1_TEAMS.filter(t=>t.entryTier==="A" && t.id!==d.teamId);
    if(rep>=180 && posFraction<=0.55) pool = pool.concat(F1_TEAMS.filter(t=>t.entryTier==="B" && t.id!==d.teamId));
    if(rep>=450 && posFraction<=0.32) pool = pool.concat(F1_TEAMS.filter(t=>t.entryTier==="C" && t.id!==d.teamId));
    if(acadObj && acadObj.rival) pool = pool.filter(t=>t.id!==acadObj.rival); // sua academia não te deixa correr pra rival direta
    if(acadObj && acadObj.team && pool.some(t=>t.id===acadObj.team)){
      const t1 = pool.find(t=>t.id===acadObj.team);
      offers.push({type:"move", teamId:t1.id, label:`Assinar com ${t1.name} (Carro ${t1.car}) — sua academia!`});
      pool = pool.filter(t=>t.id!==t1.id);
    }
    if(pool.length && offers.length<3){
      const t1 = pick(pool);
      offers.push({type:"move", teamId:t1.id, label:`Assinar com ${t1.name} (Carro ${t1.car})`});
      const rest = pool.filter(t=>t.id!==t1.id);
      if(rest.length && offers.length<3){ const t2 = pick(rest); offers.push({type:"move", teamId:t2.id, label:`Assinar com ${t2.name} (Carro ${t2.car})`}); }
    }
    if(d.age>=38) offers.push({type:"retire", teamId:null, label:"Encerrar carreira e se aposentar"});
  }
  if(!offers.length){
    offers.push({type:"stay", teamId:d.teamId, label:`Continuar na ${teamName(d.teamId)} (mais uma temporada)`});
  }
  return offers;
}
function screenContract(){
  const offers = game._offers; const rep = game.driver.reputation; const news = game.marketNews||[];
  return `<div class="card">
    <h2>Mercado de Pilotos</h2>
    ${news.length ? `<div class="note">${news.join("<br>")}</div>` : ""}
    <p class="muted" style="margin-top:0;">Reputação acumulada: <b class="badge-p">${rep}</b></p>
    <div class="row" style="flex-direction:column;">
      ${offers.map((o,i)=>`<div class="teamcard" onclick="chooseOffer(${i})"><h3 style="color:var(--text);">${o.label}</h3></div>`).join("")}
    </div>
  </div>`;
}
function chooseOffer(i){
  const d = game.driver; const chosen = game._offers[i];
  if(chosen.type==="retire"){ clearSave(); game.screen = "retired"; render(); return; }
  if(chosen.type==="promote"){ game.tier = chosen.tier; d.teamId = chosen.teamId; }
  else if(chosen.type==="move" || chosen.type==="stay"){ d.teamId = chosen.teamId; }
  d.age++;
  d.reputation = Math.round(d.reputation*0.4);
  game.season++;
  game.grid = buildGrid();
  resetSeasonStandings();
  game.screen = "hub"; render();
}

/* ================= APOSENTADORIA ================= */
function screenRetired(){
  const d = game.driver;
  return `<div class="card center" style="padding:40px 20px;">
    <h1>Fim de Carreira</h1><h3>${d.flag} ${d.name}</h3>
    <div class="row" style="justify-content:center;margin-top:20px;">
      <div class="col" style="max-width:240px;">
        <div class="statrow"><span>Temporadas</span><span class="mono">${d.career.seasons}</span></div>
        <div class="statrow"><span>Vitórias</span><span class="mono">${d.career.wins}</span></div>
        <div class="statrow"><span>Pódios</span><span class="mono">${d.career.podiums}</span></div>
        <div class="statrow"><span>Poles</span><span class="mono">${d.career.poles}</span></div>
        <div class="statrow"><span>Voltas rápidas</span><span class="mono">${d.career.fastestLaps}</span></div>
        <div class="statrow"><span>Títulos F1</span><span class="mono">${d.career.titles}</span></div>
        <div class="statrow"><span>Campeão F3</span><span class="mono">${d.career.f3Champion?"Sim":"Não"}</span></div>
        <div class="statrow"><span>Campeão F2</span><span class="mono">${d.career.f2Champion?"Sim":"Não"}</span></div>
        <div class="statrow"><span>Pontos totais</span><span class="mono">${d.career.points}</span></div>
      </div>
    </div>
    ${d.achievements.length ? `<div class="badge-list center" style="justify-content:center;">${d.achievements.map(id=>`<span class="badge">${ACHIEVEMENTS.find(a=>a.id===id)?.label||id}</span>`).join("")}</div>` : ""}
    <p class="muted" style="margin-top:24px;">Obrigado por jogar! 🏎️ Você entra pro Hall da Fama do APEX.</p>
    <button onclick="startSetup()">Nova Carreira</button>
  </div>`;
}

/* ================= INIT ================= */
boot();
