(() => {
  "use strict";

  const roster = [
    {name:"Narendra Modi",short:"N. MODI",tag:"BHARATIYA JANATA PARTY · BJP",style:"RHYTHM BOXER",quote:"“Fictional ringside line: Let the bell set the agenda.”",color:"#e57a35",color2:"#963d28",stats:[76,72,76,72],specialty:"NATIONAL UPPERCUT"},
    {name:"Amit Shah",short:"A. SHAH",tag:"BHARATIYA JANATA PARTY · BJP",style:"TACTICAL COUNTER",quote:"“Fictional ringside line: I have a plan for round two.”",color:"#d68d36",color2:"#865329",stats:[78,65,79,74],specialty:"PARLIAMENT PUNCH"},
    {name:"Yogi Adityanath",short:"Y. ADITYANATH",tag:"BHARATIYA JANATA PARTY · BJP",style:"PRESSURE FIGHTER",quote:"“Fictional ringside line: Straight to the point—and the mitt.”",color:"#ed9c37",color2:"#a55429",stats:[82,67,75,72],specialty:"DEVELOPMENT SLAM"},
    {name:"Rajnath Singh",short:"R. SINGH",tag:"BHARATIYA JANATA PARTY · BJP",style:"DEFENSIVE BOXER",quote:"“Fictional ringside line: A calm corner is a winning corner.”",color:"#bc803b",color2:"#75512d",stats:[73,68,82,73],specialty:"STEADY GUARD"},
    {name:"Nitin Gadkari",short:"N. GADKARI",tag:"BHARATIYA JANATA PARTY · BJP",style:"POWER PUNCHER",quote:"“Fictional ringside line: This combination is right on schedule.”",color:"#dd8b36",color2:"#93522b",stats:[80,61,83,72],specialty:"FAST-LANE HOOK"},
    {name:"Rahul Gandhi",short:"R. GANDHI",tag:"INDIAN NATIONAL CONGRESS · INC",style:"MOBILE BOXER",quote:"“Fictional ringside line: A long walk to the ring? Warm-up complete.”",color:"#4c91ba",color2:"#2c5876",stats:[70,78,73,75],specialty:"PEOPLE'S COMBO"},
    {name:"Priyanka Gandhi Vadra",short:"P. GANDHI VADRA",tag:"INDIAN NATIONAL CONGRESS · INC",style:"COUNTER PUNCHER",quote:"“Fictional ringside line: I have a quick reply for that jab.”",color:"#5799c4",color2:"#315d85",stats:[72,82,69,73],specialty:"RALLY COUNTER"},
    {name:"Mallikarjun Kharge",short:"M. KHARGE",tag:"INDIAN NATIONAL CONGRESS · INC",style:"ENDURANCE BOXER",quote:"“Fictional ringside line: Plenty of rounds left in this debate.”",color:"#5483aa",color2:"#344f72",stats:[68,66,84,78],specialty:"VETERAN'S GUARD"},
    {name:"Arvind Kejriwal",short:"A. KEJRIWAL",tag:"AAM AADMI PARTY · AAP",style:"AGILE BOXER",quote:"“Fictional ringside line: Is there a shortcut to the final round?”",color:"#c8a83d",color2:"#78642c",stats:[69,79,72,76],specialty:"PEOPLE'S CHAMPION FINISH"},
    {name:"Mamata Banerjee",short:"M. BANERJEE",tag:"ALL INDIA TRINAMOOL CONGRESS · AITC",style:"SWARM FIGHTER",quote:"“Fictional ringside line: No pause button? Then let's keep moving.”",color:"#50a7a0",color2:"#2c6e70",stats:[73,85,66,72],specialty:"ELECTION KNOCKOUT"},
    {name:"Akhilesh Yadav",short:"A. YADAV",tag:"SAMAJWADI PARTY · SP",style:"COMBINATION BOXER",quote:"“Fictional ringside line: That combo came with a cycle bell.”",color:"#d05c48",color2:"#813d34",stats:[75,82,68,71],specialty:"DEMOCRACY COMBO"},
    {name:"Mayawati",short:"MAYAWATI",tag:"BAHUJAN SAMAJ PARTY · BSP",style:"COMPACT DEFENDER",quote:"“Fictional ringside line: A sturdy guard speaks for itself.”",color:"#6788c7",color2:"#394b83",stats:[71,65,83,77],specialty:"IRON BALLOT BLOCK"},
    {name:"Nitish Kumar",short:"N. KUMAR",tag:"JANATA DAL (UNITED) · JD(U)",style:"ADAPTIVE BOXER",quote:"“Fictional ringside line: Let's review the plan between rounds.”",color:"#61a980",color2:"#386648",stats:[69,68,85,74],specialty:"COALITION SHIFT"},
    {name:"Tejashwi Yadav",short:"T. YADAV",tag:"RASHTRIYA JANATA DAL · RJD",style:"FAST STARTER",quote:"“Fictional ringside line: The crowd's chant has excellent tempo.”",color:"#65a45b",color2:"#396341",stats:[76,84,67,69],specialty:"RALLY CRY"},
    {name:"M. K. Stalin",short:"M. K. STALIN",tag:"DRAVIDA MUNNETRA KAZHAGAM · DMK",style:"RHYTHM BOXER",quote:"“Fictional ringside line: Keep the rhythm; mind the ropes.”",color:"#dc6046",color2:"#8c3831",stats:[78,70,78,70],specialty:"SOUTHPAW SURPRISE"},
    {name:"Pinarayi Vijayan",short:"P. VIJAYAN",tag:"COMMUNIST PARTY OF INDIA (MARXIST) · CPI(M)",style:"STEADY BOXER",quote:"“Fictional ringside line: Calm breathing, clear combinations.”",color:"#c84c46",color2:"#773438",stats:[72,67,84,73],specialty:"RED-CORNER COUNTER"},
    {name:"Uddhav Thackeray",short:"U. THACKERAY",tag:"SHIV SENA (UBT)",style:"COUNTER BOXER",quote:"“Fictional ringside line: The corner says the timing is just right.”",color:"#b69a48",color2:"#78652d",stats:[68,76,76,76],specialty:"CORNER-TO-CORNER"},
    {name:"Naveen Patnaik",short:"N. PATNAIK",tag:"BIJU JANATA DAL · BJD",style:"COMPOSED DEFENDER",quote:"“Fictional ringside line: No rush; there are three rounds.”",color:"#429ca4",color2:"#2c626f",stats:[70,65,82,79],specialty:"QUIET STORM"},
    {name:"N. Chandrababu Naidu",short:"N. C. NAIDU",tag:"TELUGU DESAM PARTY · TDP",style:"TECHNICAL BOXER",quote:"“Fictional ringside line: Let's optimize that footwork.”",color:"#d8b640",color2:"#8d7127",stats:[74,79,72,71],specialty:"PRECISION PLAN"},
    {name:"Hemant Soren",short:"H. SOREN",tag:"JHARKHAND MUKTI MORCHA · JMM",style:"BALANCED BOXER",quote:"“Fictional ringside line: Solid footing. Now, the opening bell.”",color:"#58a378",color2:"#365d46",stats:[75,74,74,73],specialty:"PEOPLE'S FINISH"},
  ];
  const arenas = [
    {name:"New Delhi National Arena",city:"NEW DELHI",sky:"#302921",lights:"#ffb469"},
    {name:"Mumbai Championship Stadium",city:"MUMBAI",sky:"#263138",lights:"#7bc5d0"},
    {name:"Lucknow Political Arena",city:"LUCKNOW",sky:"#383025",lights:"#edc978"},
    {name:"Kolkata People's Stadium",city:"KOLKATA",sky:"#35252d",lights:"#df8e9b"},
    {name:"Patna Boxing Ground",city:"PATNA",sky:"#2c3028",lights:"#d9bd70"},
    {name:"Chennai Championship Arena",city:"CHENNAI",sky:"#252d35",lights:"#7ec0ba"},
  ];
  const looks = [
    {build:"lean",hair:"swept",hairColor:"#d5d0c5",face:"beard",accessory:"kurta",shorts:"#eee8db"},
    {build:"stocky",hair:"close",hairColor:"#292522",face:"moustache",accessory:"vest",shorts:"#202c40"},
    {build:"broad",hair:"shaved",hairColor:"#342923",face:"none",accessory:"headband",shorts:"#d98a35"},
    {build:"solid",hair:"short",hairColor:"#aaa69c",face:"moustache",accessory:"disciplined",shorts:"#536744"},
    {build:"stocky",hair:"short",hairColor:"#28231f",face:"glasses",accessory:"reflective",shorts:"#dd8737"},
    {build:"lean",hair:"short",hairColor:"#312822",face:"none",accessory:"tank",shorts:"#f0eee7"},
    {build:"athletic",hair:"ponytail",hairColor:"#30231f",face:"none",accessory:"tied-jacket",shorts:"#527eb7"},
    {build:"solid",hair:"gray",hairColor:"#c3c0b8",face:"glasses",accessory:"vest",shorts:"#436d9c"},
    {build:"lean",hair:"short",hairColor:"#28221e",face:"glasses",accessory:"green-scarf",shorts:"#e9e9df"},
    {build:"compact",hair:"cropped",hairColor:"#26201c",face:"none",accessory:"wrap",shorts:"#eeeeE4"},
    {build:"athletic",hair:"short",hairColor:"#28221f",face:"none",accessory:"cycle-stripe",shorts:"#b64c3c"},
    {build:"solid",hair:"short",hairColor:"#29231f",face:"none",accessory:"blue-drape",shorts:"#566fac"},
    {build:"lean",hair:"gray",hairColor:"#bbb8b1",face:"moustache",accessory:"plain",shorts:"#50724d"},
    {build:"athletic",hair:"short",hairColor:"#28221e",face:"none",accessory:"rally-stripe",shorts:"#b84939"},
    {build:"solid",hair:"short",hairColor:"#29221f",face:"none",accessory:"collar",shorts:"#272a2e"},
    {build:"lean",hair:"gray",hairColor:"#bcb9b2",face:"none",accessory:"plain",shorts:"#a7433d"},
    {build:"average",hair:"side-part",hairColor:"#28231f",face:"glasses",accessory:"saffron-sash",shorts:"#cb743e"},
    {build:"lean",hair:"gray",hairColor:"#bebbb4",face:"none",accessory:"plain",shorts:"#e6e5dd"},
    {build:"lean",hair:"side-part",hairColor:"#aaa69d",face:"glasses",accessory:"tech-stripe",shorts:"#b99a39"},
    {build:"solid",hair:"short",hairColor:"#28231f",face:"none",accessory:"woven-trim",shorts:"#4d8056"},
  ];
  roster.forEach((fighter,index)=>{fighter.look=looks[index];});
  const quotes = [
    "“No filibustering in the ring!”", "“That jab had a constituency!”", "“A clean hit, and a cleaner manifesto!”",
    "“The crowd wants answers—and a rematch!”", "“A tactical retreat! They call that a coalition shuffle!”",
    "“That punch crossed the aisle!”", "“The opposition is looking a little oppositional!”",
    "“A bold move. The press conference can wait!”", "“Swing and a miss—someone check the polling!”",
  ];
  const $ = (sel) => document.querySelector(sel);
  const views = {home:$("#homeView"), select:$("#selectView"), game:$("#gameView"), settings:$("#settingsView")};
  let selected = 0, opponent = 1, selectionRole = "player", mode = "quick", careerWins = 0, electionSupport = 0, tournament = null, game = null, lastTime = 0, animationFrame = 0;
  let settings = {commentary:true, shake:true, difficulty:"normal"};
  const canvas = $("#fightCanvas"), ctx = canvas.getContext("2d");
  let soundOn = true, audioContext = null;
  let previewDrag = null;

  function showView(name) {
    Object.values(views).forEach(v=>v.classList.remove("active"));
    views[name].classList.add("active");
  }
  function renderRoster() {
    const query=$("#rosterSearch").value.trim().toLowerCase();
    const visible=roster.map((f,i)=>({f,i})).filter(({f})=>`${f.name} ${f.tag} ${f.style}`.toLowerCase().includes(query));
    $("#rosterList").innerHTML = visible.map(({f,i})=>`<button class="roster-option${i===selected?" selected":""}${i===opponent?" opponent-selected":""}" data-fighter="${i}" style="--fighter-color:${f.color}" aria-pressed="${i===(selectionRole==="player"?selected:opponent)}"><span class="roster-avatar">${f.name.split(" ").map(w=>w[0]).slice(0,2).join("")}</span><b>${f.name}</b><small>${f.tag}</small><em>${i===selected?"P1":i===opponent?"P2":f.style}</em></button>`).join("");
    $("#rosterCount").textContent = `${String(selected+1).padStart(2,"0")} / ${String(roster.length).padStart(2,"0")}`;
    $("#rosterList").querySelectorAll("[data-fighter]").forEach(b=>b.addEventListener("click",()=>selectFighter(Number(b.dataset.fighter))));
    updateFighter();
  }
  function selectFighter(i) {
    if(selectionRole==="opponent"){
      if(i===selected)return;
      opponent=i;
    }else{
      selected=i;
      if(opponent===selected)opponent=(selected+1)%roster.length;
    }
    renderRoster();
  }
  function updateFighter() {
    const f=roster[selectionRole==="player"?selected:opponent];
    const preview=$("#previewFighter");
    const look=f.look;
    $("#fighterTag").textContent=f.tag; $("#fighterName").textContent=f.name.toUpperCase();
    $("#fighterQuote").textContent=f.quote; $("#fighterStyle").textContent=f.style; $("#fighterMove").textContent=f.specialty;
    $("#fighterStats").innerHTML=["STRENGTH","SPEED","STAMINA","DEFENCE"].map((n,i)=>`<div class="stat-row"><span>${n}</span><div class="stat-track"><i style="width:${f.stats[i]}%"></i></div><b>${f.stats[i]}</b></div>`).join("");
    preview.style.setProperty("--fighter-color",f.color);
    preview.style.setProperty("--hair-color",look.hairColor);
    preview.style.setProperty("--shorts-color",look.shorts);
    preview.dataset.build=look.build;
    preview.dataset.hair=look.hair;
    preview.dataset.face=look.face;
    preview.dataset.accessory=look.accessory;
    $(".preview-torso").style.background=`linear-gradient(105deg,${f.color2},${f.color} 55%,${f.color2})`;
    $(".preview-shorts").style.background=look.shorts;
    $(".preview-glove").style.background=f.color; $(".preview-glove").style.boxShadow=`inset -5px -5px ${f.color2}`;
    $(".preview-head").style.background=`linear-gradient(110deg,${f.face||"#bd805b"},#e0a878 55%,${f.color2})`;
    $("#previewFighter").style.setProperty("--preview-yaw","-8deg");
    $(".preview-label").textContent=selectionRole==="player"?"PLAYER 1 CONTENDER":"PLAYER 2 / AI OPPONENT";
    document.querySelectorAll("[data-role]").forEach(button=>button.classList.toggle("active",button.dataset.role===selectionRole));
    $("#fighterName").setAttribute("aria-label",f.name);
  }
  $(".fighter-preview").addEventListener("pointerdown",event=>{
    previewDrag={x:event.clientX,yaw:-8};
    event.currentTarget.setPointerCapture(event.pointerId);
  });
  $(".fighter-preview").addEventListener("pointermove",event=>{
    if(!previewDrag)return;
    const yaw=Math.max(-65,Math.min(65,previewDrag.yaw+(previewDrag.x-event.clientX)*.65));
    $("#previewFighter").style.setProperty("--preview-yaw",`${yaw}deg`);
  });
  $(".fighter-preview").addEventListener("pointerup",()=>{previewDrag=null;});
  $(".fighter-preview").addEventListener("pointercancel",()=>{previewDrag=null;});
  function startSelect(nextMode="quick") {
    mode=nextMode==="select"?"quick":nextMode;
    if(nextMode==="tournament")tournament=null;
    selectionRole="player";
    const descriptions={
      career:careerWins>=4?"NATIONAL CHAMPION — CAREER COMPLETE.":`CAREER LADDER: ${["DISTRICT CHAMPIONSHIP","STATE TOURNAMENT","NATIONAL QUALIFIER","NATIONAL CHAMPIONSHIP"][careerWins]} · ${careerWins}/4 WINS`,
      rivalry:`ELECTION RIVALRY: ${electionSupport}% PUBLIC SUPPORT · WINS BUILD YOUR MANDATE.`,
      multiplayer:"LOCAL 2-PLAYER: CHALLENGE A FRIEND ON THE SAME KEYBOARD.",
      tournament:"20-CONTENDER ELIMINATION CUP · FOUR PRELIMINARY BOUTS ARE SIMULATED; YOU FIGHT THROUGH THE ROUND OF 16, QUARTERS, SEMIS AND FINAL.",
      select:"BROWSE THE FULL ROSTER. CHOOSE YOUR FIGHTER AND AN OPPONENT.",
      quick:"ONE CONTENDER. ONE RING. MAKE IT COUNT."
    };
    $("#modeContext").textContent=descriptions[nextMode]||descriptions[mode]||descriptions.quick;
    $("#rosterSearch").value="";
    renderRoster(); showView("select");
  }
  function shuffle(items) {
    const result=[...items];
    for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  }
  function simulateTournamentWinner(a,b) {
    const score=f=>f.stats.reduce((total,value)=>total+value,0)+(Math.random()-.5)*18;
    return score(roster[a])>=score(roster[b])?a:b;
  }
  function prepareTournament(fighter) {
    const entrants=shuffle(roster.map((_,i)=>i).filter(i=>i!==fighter));
    const prelimWinners=[];
    for(let i=0;i<8;i+=2)prelimWinners.push(simulateTournamentWinner(entrants[i],entrants[i+1]));
    const pool=shuffle([fighter,...entrants.slice(8),...prelimWinners]);
    tournament={fighter,pool,roundName:"ROUND OF 16",nextOpponent:null,nextPool:[],complete:false};
    prepareTournamentBout();
  }
  function prepareTournamentBout() {
    if(!tournament||tournament.complete)return;
    const others=tournament.pool.filter(i=>i!==tournament.fighter);
    if(!others.length){tournament.complete=true;tournament.roundName="CHAMPION";return;}
    tournament.nextOpponent=shuffle(others)[0];
    const remaining=shuffle(others.filter(i=>i!==tournament.nextOpponent));
    const winners=[];
    for(let i=0;i<remaining.length;i+=2)winners.push(simulateTournamentWinner(remaining[i],remaining[i+1]));
    tournament.nextPool=[tournament.fighter,...winners];
    tournament.roundName=({16:"ROUND OF 16",8:"QUARTER-FINAL",4:"SEMI-FINAL",2:"FINAL"})[tournament.pool.length]||"CHAMPIONSHIP ROUND";
  }
  function setCommentary(text) {
    if(!settings.commentary) return;
    $("#commentary").textContent=text;
  }
  function fadeFightAnnouncement() {
    setTimeout(()=>{if(game?.status==="fight")$("#announcement").classList.add("faded");},900);
  }
  function beginFight() {
    if(mode==="tournament"){
      if(!tournament||tournament.fighter!==selected||tournament.complete)prepareTournament(selected);
      opponent=tournament.nextOpponent;
    }else if(opponent===selected)opponent=(selected+1)%roster.length;
    const arena=arenas[$("#arenaSelect").selectedIndex]||arenas[0];
    $("#arenaName").textContent=mode==="tournament"?`${tournament.roundName} · ${arena.city}`:`${arena.city} POLITICAL ARENA`;
    $("#playerHudName").textContent=roster[selected].short;
    $("#opponentHudName").textContent=roster[opponent].short;
    $("#playerHudStyle").textContent=roster[selected].specialty;
    $("#opponentHudStyle").textContent=roster[opponent].style;
    $("#roundResult").classList.remove("show");
    $("#nextTournamentBout").hidden=true;
    $("#rematchButton").hidden=false;
    $("#announcement").classList.remove("faded");
    game={arena,mode,player:{x:.32,health:100,stamina:100,special:0,attack:0,attackKind:"",guard:0,dodge:0,hit:0,score:0},enemy:{x:.68,health:100,stamina:100,special:0,attack:0,attackKind:"",guard:0,dodge:0,hit:0,score:0},round:1,time:60,status:"ready",count:2,aiTimer:1,commentTimer:3,elapsed:0,shake:0,winner:null};
    $(".control-hint").innerHTML=game.mode==="multiplayer"
      ? 'P1: <span class="keycap">A</span><span class="keycap">D</span> MOVE <span class="keycap">J</span><span class="keycap">K</span><span class="keycap">L</span><span class="keycap">I</span> ATTACK <span class="keycap">O</span> SIGNATURE <span class="keycap">SPACE</span> BLOCK <span class="keycap">SHIFT</span> DODGE &nbsp;·&nbsp; P2: <span class="keycap">←</span><span class="keycap">→</span> MOVE <span class="keycap">N</span><span class="keycap">M</span><span class="keycap">,</span><span class="keycap">.</span> ATTACK <span class="keycap">/</span> SIGNATURE <span class="keycap">ENTER</span> BLOCK <span class="keycap">R-SHIFT</span> DODGE'
      : 'MOVE <span class="keycap">A</span><span class="keycap">D</span> <span class="hint-divider">|</span><span class="keycap">J</span> JAB <span class="keycap">K</span> CROSS <span class="keycap">L</span> HOOK <span class="keycap">I</span> UPPERCUT <span class="keycap">O</span> SIGNATURE <span class="hint-divider">|</span><span class="keycap">SPACE</span> BLOCK <span class="keycap">SHIFT</span> DODGE';
    showView("game"); resizeCanvas();
    $("#announcement").innerHTML="<span>THE PEOPLE HAVE SPOKEN</span><b>READY?</b><small>MAKE YOUR POINT IN THE RING</small>";
    lastTime=performance.now(); cancelAnimationFrame(animationFrame); animationFrame=requestAnimationFrame(loop);
  }
  function resizeCanvas() {
    const rect=canvas.getBoundingClientRect(), dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.max(1,Math.floor(rect.width*dpr));canvas.height=Math.max(1,Math.floor(rect.height*dpr));
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function playSound(freq=180,duration=.08,type="triangle",volume=.06) {
    if(!soundOn) return;
    try { audioContext ||= new (window.AudioContext||window.webkitAudioContext)(); if(audioContext.state==="suspended") audioContext.resume();const osc=audioContext.createOscillator(),gain=audioContext.createGain();osc.type=type;osc.frequency.setValueAtTime(freq,audioContext.currentTime);osc.frequency.exponentialRampToValueAtTime(Math.max(55,freq*.55),audioContext.currentTime+duration);gain.gain.setValueAtTime(volume,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);osc.connect(gain);gain.connect(audioContext.destination);osc.start();osc.stop(audioContext.currentTime+duration); } catch {}
  }
  function punch(kind, side="player") {
    if(!game||game.status!=="fight") return;
    const p=game[side], target=side==="player"?game.enemy:game.player, cost={jab:7,cross:11,hook:15,uppercut:19,special:25}[kind]||10;
    if(kind==="special"){
      if((p.special||0)<100){setCommentary("“Signature move needs a full crowd meter first!”");return;}
    }
    if(p.stamina<cost){setCommentary("“Take a breath, champ. Even promises need a pause.”");return;}
    if(kind==="special")p.special=0;
    p.stamina-=cost;p.attack=.38;p.attackKind=kind;p.guard=0;p.dodge=0;
    const reach=kind==="jab"?.37:kind==="cross"?.4:kind==="special"?.46:.43;
    setTimeout(()=>{
      if(!game||game.status!=="fight")return;
      if(Math.abs(p.x-target.x)<reach){
        const attacker=roster[side==="player"?selected:opponent], defender=roster[side==="player"?opponent:selected];
        const damage={jab:5,cross:8,hook:12,uppercut:16,special:24}[kind]*(.85+(attacker.stats[0]-60)*.004)*(1-(defender.stats[3]-60)*.003);
        const guarded=target.guard>0, dodged=target.dodge>0;
        if(!dodged){
          target.health=Math.max(0,target.health-damage*(guarded?.3:1));
          target.hit=.35;game.shake=settings.shake?guarded?2:5:0;p.score+=Math.round(damage);p.special=Math.min(100,(p.special||0)+(kind==="special"?0:kind==="uppercut"?24:kind==="hook"?19:12));
          setCommentary(kind==="special"?`“${attacker.specialty}! A signature move from this fictional game persona!”`:guarded?"“A solid block. The opposition had their homework ready!”":quotes[Math.floor(Math.random()*quotes.length)]);
          playSound(guarded?110:kind==="uppercut"?90:150,.12,"sawtooth",.045);
          if(target.health<=0) finishFight(side);
        }else setCommentary("“A well-timed dodge! That one missed its constituency.”");
      } else setCommentary("“Big swing, bigger campaign promise—no one's buying it!”");
    },kind==="jab"?100:kind==="cross"?180:230);
    setTimeout(()=>{if(game&&p.attackKind===kind){p.attack=0;p.attackKind="";}},400);
  }
  function defend(kind, side="player") {
    if(!game||game.status!=="fight")return;
    const p=game[side];
    if(kind==="block"){p.guard=.55;p.stamina=Math.max(0,p.stamina-.3);}
    else {p.dodge=.48;p.x=side==="player"?Math.max(.16,Math.min(.49,p.x-.055)):Math.max(.51,Math.min(.84,p.x+.055));p.stamina=Math.max(0,p.stamina-4);}
  }
  function movePlayer(dir, side="player") {
    if(game&&game.status==="fight"){const p=game[side],speed=roster[side==="player"?selected:opponent].stats[1],step=.035*(.9+(speed-60)*.006);p.x=side==="player"?Math.max(.17,Math.min(.47,p.x+dir*step)):Math.max(.53,Math.min(.83,p.x+dir*step));}
  }
  const keyActions={j:"jab",k:"cross",l:"hook",i:"uppercut",o:"special"};
  window.addEventListener("keydown",e=>{
    if(["Space","ArrowLeft","ArrowRight"].includes(e.code))e.preventDefault();
    if(e.repeat)return;
    if(e.code==="KeyA")movePlayer(-1);
    if(e.code==="KeyD")movePlayer(1);
    if(e.code==="ArrowLeft")movePlayer(-1,"enemy");
    if(e.code==="ArrowRight")movePlayer(1,"enemy");
    if(keyActions[e.key.toLowerCase()])punch(keyActions[e.key.toLowerCase()]);
    if(game?.mode==="multiplayer"){
      const p2Actions={n:"jab",m:"cross",",":"hook",".":"uppercut","/":"special"};
      if(p2Actions[e.key.toLowerCase()])punch(p2Actions[e.key.toLowerCase()],"enemy");
      if(e.code==="Enter")defend("block","enemy");
      if(e.code==="ShiftRight")defend("dodge","enemy");
    }
    if(e.code==="Space")defend("block");
    if(e.code==="ShiftLeft")defend("dodge");
  });
  window.addEventListener("keyup",e=>{if(e.code==="Space"&&game)game.player.guard=0;if(e.code==="Enter"&&game)game.enemy.guard=0;});
  document.querySelectorAll("[data-action]").forEach(button=>{
    const action=button.dataset.action;
    const down=e=>{e.preventDefault();button.classList.add("pressed");if(["jab","cross","hook","uppercut","special"].includes(action))punch(action);else defend(action);};
    const up=()=>{button.classList.remove("pressed");if(action==="block"&&game)game.player.guard=0;};
    button.addEventListener("pointerdown",down);button.addEventListener("pointerup",up);button.addEventListener("pointerleave",up);
  });
  function aiStep(dt) {
    const e=game.enemy,p=game.player,distance=e.x-p.x;
    e.stamina=Math.min(100,e.stamina+dt*4);
    if(game.mode==="multiplayer")return;
    if(e.attack>0||e.guard>0||e.dodge>0)return;
    if(distance>.41)e.x-=dt*.09;
    game.aiTimer-=dt;
    if(game.aiTimer<=0){
      const factor=settings.difficulty==="hard"?1.25:settings.difficulty==="easy"?.68:1;
      game.aiTimer=(.8+Math.random()*1.25)/factor;
      if(distance<.44&&Math.random()<.77){
        const choices=["jab","cross","hook","uppercut"],roll=Math.random();
        const kind=settings.difficulty==="easy"?"jab":roll>.83?"uppercut":roll>.57?"hook":roll>.31?"cross":"jab";
        if(e.stamina>16){e.stamina-=kind==="uppercut"?18:kind==="hook"?14:8;e.attack=.48;e.attackKind=kind;
          setTimeout(()=>{
            if(!game||game.status!=="fight")return;
            if(Math.abs(game.enemy.x-game.player.x)<.43){
              if(game.player.dodge>0){setCommentary("“A smooth sidestep! The jab finds only air.”");}
              else {const dmg=({jab:5,cross:8,hook:11,uppercut:14}[kind])*(.85+(roster[opponent].stats[0]-60)*.004)*(1-(roster[selected].stats[3]-60)*.003);game.player.health=Math.max(0,game.player.health-dmg*(game.player.guard>0?.27:1));game.player.special=Math.min(100,game.player.special+(kind==="uppercut"?24:kind==="hook"?19:12));game.player.hit=.35;game.shake=settings.shake?3:0;playSound(120,.09,"sawtooth",.035);setCommentary(game.player.guard>0?"“Good defence! A promise kept, for once!”":quotes[Math.floor(Math.random()*quotes.length)]);if(game.player.health<=0)finishFight("opponent");}
            }
          },230);
          setTimeout(()=>{if(game){e.attack=0;e.attackKind="";}},480);
        }
      }else if(Math.random()<.35)e.guard=.45;
      else if(Math.random()<.45)e.dodge=.35;
    }
  }
  function update(dt) {
    if(!game)return;
    game.elapsed+=dt;
    if(game.status==="ready"){
      game.count-=dt;
      if(game.count<=0){game.status="fight";$("#announcement").classList.remove("faded");$("#announcement").innerHTML="<span>THE PEOPLE HAVE SPOKEN</span><b>FIGHT!</b><small>MAKE YOUR POINT IN THE RING</small>";playSound(440,.2,"square",.055);fadeFightAnnouncement();}
    }else if(game.status==="fight"){
      game.time-=dt;if(game.time<=0){game.time=0;finishRound();}
      aiStep(dt);
      game.player.stamina=Math.min(100,game.player.stamina+dt*(game.player.guard>0?1:5+(roster[selected].stats[2]-60)*.05));
      for(const fighter of [game.player,game.enemy]){fighter.hit=Math.max(0,fighter.hit-dt);fighter.attack=Math.max(0,fighter.attack-dt);if(fighter.attack===0)fighter.attackKind="";fighter.guard=Math.max(0,fighter.guard-dt);fighter.dodge=Math.max(0,fighter.dodge-dt);}
      if(game.mode==="multiplayer")game.enemy.stamina=Math.min(100,game.enemy.stamina+dt*(5+(roster[opponent].stats[2]-60)*.05));
      game.commentTimer-=dt;
      if(game.commentTimer<=0){game.commentTimer=5+Math.random()*5;if(Math.random()<.6)setCommentary(quotes[Math.floor(Math.random()*quotes.length)]);}
    }
    game.shake=Math.max(0,game.shake-dt*18);
    $("#roundNumber").textContent=String(game.round).padStart(2,"0");
    $("#roundClock").textContent=Math.ceil(game.time);
    updateBars();
  }
  function updateBars() {
    if(!game)return;
    for(const [side,f] of [["player",game.player],["opponent",game.enemy]]){
      $(`#${side}Health`).style.width=`${f.health}%`;$(`#${side}HealthText`).textContent=Math.ceil(f.health);
      $(`#${side}Stamina`).style.width=`${f.stamina}%`;$(`#${side}StaminaText`).textContent=Math.ceil(f.stamina);
      $(`#${side}Special`).style.width=`${f.special||0}%`;$(`#${side}SpecialText`).textContent=Math.floor(f.special||0);
    }
  }
  function finishRound() {
    if(!game||game.status!=="fight")return;
    if(game.round<3&&game.player.health>0&&game.enemy.health>0){
      game.status="between";$("#announcement").classList.remove("faded");const p=game.player,e=game.enemy;game.round++;
      $("#announcement").innerHTML=`<span>ROUND ${game.round-1} COMPLETE</span><b>${p.health>=e.health?"YOUR ROUND":"THEIR ROUND"}</b><small>SECOND ROUND INCOMING</small>`;
      setTimeout(()=>{if(game&&game.status==="between"){game.status="fight";game.time=60;$("#announcement").classList.remove("faded");$("#announcement").innerHTML=`<span>ROUND ${game.round}</span><b>FIGHT!</b><small>BACK TO BUSINESS</small>`;playSound(420,.15,"square",.05);fadeFightAnnouncement();}},2300);
    }else finishFight(game.player.health>=game.enemy.health?"player":"opponent");
  }
  function finishFight(winner) {
    if(!game||game.status==="done")return;
    game.status="done";game.winner=winner;
    const won=winner==="player"||(game.mode==="multiplayer"&&winner==="enemy");
    const winnerName=winner==="enemy"&&game.mode==="multiplayer"?"PLAYER 2":won?roster[selected].short:roster[opponent].short;
    let campaignNote="";
    if(game.mode==="career"&&won){
      careerWins=Math.min(4,careerWins+1);
      campaignNote=careerWins>=4?" Career complete—you are the National Political Boxing Champion!":` Career progress: ${careerWins}/4 victories. Next stop: ${["DISTRICT","STATE","NATIONAL QUALIFIER","NATIONAL CHAMPIONSHIP"][careerWins]}.`;
    }else if(game.mode==="rivalry"){
      electionSupport=Math.min(100,electionSupport+(won?20:5));
      campaignNote=` Election campaign support: ${electionSupport}%.`;
    }else if(game.mode==="tournament"){
      if(won){
        tournament.pool=tournament.nextPool;
        if(tournament.pool.length===1){
          tournament.complete=true;tournament.roundName="CHAMPION";
          campaignNote=" You win the 20-contender elimination cup!";
        }else{
          prepareTournamentBout();
          campaignNote=` ${tournament.roundName} secured. Next opponent: ${roster[tournament.nextOpponent].name}.`;
        }
      }else{
        tournament.complete=true;
        campaignNote=` Eliminated in the ${tournament.roundName.toLowerCase()}.`;
      }
    }
    $("#resultTitle").textContent=game.mode==="tournament"&&won&&tournament.complete?"TOURNAMENT CHAMPION":won?"VICTORY!":"DEFEAT!";
    $("#resultTitle").style.color=won?"var(--orange)":"#8ec8c2";
    $("#resultCopy").textContent=(game.mode==="multiplayer"?`${winnerName} wins the local match!`:won?`${roster[selected].short} takes the decision! The crowd has spoken—and apparently they liked your footwork.`:`${roster[opponent].short} takes the decision. Your comeback campaign starts now.`)+campaignNote;
    const canAdvance=game.mode==="tournament"&&won&&!tournament.complete;
    $("#nextTournamentBout").hidden=!canAdvance;
    $("#rematchButton").hidden=canAdvance;
    if(canAdvance)$("#nextTournamentBout").querySelector("span").textContent=`NEXT: ${tournament.roundName}`;
    $("#roundResult").classList.add("show");$("#announcement").classList.remove("faded");$("#announcement").innerHTML=won?"<span>THE PEOPLE HAVE SPOKEN</span><b>CHAMPION!</b><small>THE CROWD GOES WILD</small>":"<span>THE FINAL BELL</span><b>DECISION!</b><small>BACK TO THE DRAWING BOARD</small>";
    playSound(won?523:110,.3,won?"triangle":"sawtooth",.07);
  }
  function drawBackground(w,h,arena,t) {
    const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,arena.sky);sky.addColorStop(.58,"#29221b");sky.addColorStop(1,"#17130f");ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
    // Stadium rafters, spotlights, and a warm, shifting arena glow.
    ctx.fillStyle="#151512";ctx.beginPath();ctx.moveTo(0,h*.28);ctx.lineTo(w*.5,h*.12);ctx.lineTo(w,h*.28);ctx.lineTo(w,h*.43);ctx.lineTo(0,h*.43);ctx.fill();
    for(let i=0;i<8;i++){const x=w*(.04+i*.13),beam=ctx.createLinearGradient(x,0,x+(i%2?70:-45),h*.72);beam.addColorStop(0,arena.lights+"55");beam.addColorStop(1,arena.lights+"00");ctx.fillStyle=beam;ctx.beginPath();ctx.moveTo(x-12,h*.02);ctx.lineTo(x+12,h*.02);ctx.lineTo(x+90,h*.73);ctx.lineTo(x-80,h*.73);ctx.fill();ctx.fillStyle="#fff6d8";ctx.beginPath();ctx.arc(x,h*.1,3+(i%3),0,Math.PI*2);ctx.fill();}
    // Crowd silhouette and individual waving pennants.
    ctx.fillStyle="#171714";ctx.fillRect(0,h*.37,w,h*.24);
    for(let i=0;i<Math.floor(w/9);i++){const x=i*9+2,base=h*.49+Math.sin(i*1.9+t*2)*3,head=2.2+(i*7%3)*.4;ctx.fillStyle=["#625243","#54665b","#785548","#51566b","#967750"][i%5];ctx.beginPath();ctx.arc(x,base,head,0,Math.PI*2);ctx.fill();ctx.fillRect(x-2,base+2,4,8+i%6);if(i%13===0){ctx.strokeStyle="#c7a86c";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x,base-3);ctx.lineTo(x,base-14);ctx.stroke();ctx.fillStyle=["#ed8a42","#f3e5b2","#7caa70"][i%3];ctx.fillRect(x,base-14,6,4);}}
    // Tricolour accents on ring signage.
    ctx.fillStyle="#21221e";ctx.fillRect(w*.18,h*.31,w*.64,h*.07);ctx.fillStyle="#dd873d";ctx.fillRect(w*.2,h*.33,w*.6,h*.012);ctx.fillStyle="#ebe0c4";ctx.fillRect(w*.2,h*.344,w*.6,h*.01);ctx.fillStyle="#55936a";ctx.fillRect(w*.2,h*.356,w*.6,h*.012);
    ctx.fillStyle="#e8dcc5";ctx.font=`${Math.max(9,w*.012)}px monospace`;ctx.textAlign="center";ctx.fillText(arena.city+"  •  PEOPLE'S CHAMPIONSHIP",w/2,h*.352);
    // Ring mat and perspective ropes.
    ctx.fillStyle="#25231e";ctx.beginPath();ctx.moveTo(w*.08,h*.61);ctx.lineTo(w*.92,h*.61);ctx.lineTo(w*1.04,h*.99);ctx.lineTo(-w*.04,h*.99);ctx.closePath();ctx.fill();
    ctx.fillStyle="#40372e";ctx.beginPath();ctx.moveTo(w*.16,h*.64);ctx.lineTo(w*.84,h*.64);ctx.lineTo(w*.94,h*.94);ctx.lineTo(w*.06,h*.94);ctx.closePath();ctx.fill();
    ctx.strokeStyle="#cf8060";ctx.lineWidth=2;for(let j=0;j<3;j++){const y=h*(.66+j*.09);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y);ctx.stroke();ctx.strokeStyle="rgba(235,193,142,.45)";ctx.lineWidth=1;}
    ctx.strokeStyle="#8a5b42";ctx.lineWidth=3;ctx.strokeRect(w*.14,h*.61,w*.72,h*.33);
  }
  function drawFighter(f,x,color,accent,t,player,look) {
    const w=canvas.clientWidth,h=canvas.clientHeight,scale=Math.min(w/480,h/480,1.15),cx=x*w,base=h*.86;
    const walk=Math.sin(t*7+(player?0:1))*(f.attack>0?2:3),lean=f.attack>0?(player?-.22:.22):f.hit>0?(player?.2:-.2):0;
    const bodyH=134,headR=28,buildScale={lean:.88,stocky:1.13,broad:1.18,solid:1.08,athletic:.98,compact:.91,average:1}[look.build]||1;
    ctx.save();ctx.translate(cx,base);ctx.scale(scale,scale);if(!player)ctx.scale(-1,1);ctx.scale(buildScale,1);
    if(f.dodge>0)ctx.rotate(-.27);
    ctx.fillStyle="#0a090866";ctx.beginPath();ctx.ellipse(0,0,60,10,0,0,Math.PI*2);ctx.fill();
    ctx.translate(lean*40,0);
    // Legs and boots
    const legSwing=f.attack>0?12:walk;
    ctx.fillStyle="#24201d";ctx.beginPath();ctx.moveTo(-25,-15);ctx.lineTo(-23-legSwing,-83);ctx.lineTo(-7,-88);ctx.lineTo(2,-18);ctx.fill();ctx.beginPath();ctx.moveTo(3,-18);ctx.lineTo(10+legSwing,-86);ctx.lineTo(31,-81);ctx.lineTo(27,-14);ctx.fill();
    ctx.fillStyle="#151411";ctx.fillRect(-36,-12,39,12);ctx.fillRect(14,-12,36,12);
    // Outfit colors and accessories are fictional costume cues, not portraits.
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(-28,-bodyH);ctx.quadraticCurveTo(-43,-bodyH+5,-46,-bodyH+27);ctx.lineTo(-37,-28);ctx.quadraticCurveTo(0,-17,39,-28);ctx.lineTo(46,-bodyH+27);ctx.quadraticCurveTo(41,-bodyH+3,28,-bodyH);ctx.closePath();ctx.fill();
    ctx.fillStyle=accent;ctx.beginPath();ctx.moveTo(0,-bodyH+10);ctx.lineTo(-13,-bodyH+25);ctx.lineTo(-4,-bodyH+61);ctx.lineTo(8,-bodyH+28);ctx.fill();
    ctx.strokeStyle="#ffffff24";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-29,-bodyH+17);ctx.lineTo(-21,-47);ctx.stroke();
    ctx.fillStyle=look.shorts;ctx.beginPath();ctx.moveTo(-36,-44);ctx.lineTo(-3,-40);ctx.lineTo(1,-13);ctx.lineTo(-31,-13);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(3,-40);ctx.lineTo(36,-44);ctx.lineTo(31,-13);ctx.lineTo(0,-13);ctx.closePath();ctx.fill();
    ctx.fillStyle="#ece7d7";ctx.fillRect(-34,-43,68,4);
    if(look.accessory==="kurta"||look.accessory==="tank"){ctx.fillStyle="#eee9dc";ctx.beginPath();ctx.moveTo(-7,-bodyH+8);ctx.lineTo(0,-bodyH+18);ctx.lineTo(7,-bodyH+8);ctx.lineTo(4,-bodyH+51);ctx.lineTo(-4,-bodyH+51);ctx.closePath();ctx.fill();}
    if(look.accessory==="vest"){ctx.fillStyle="#20252c";ctx.beginPath();ctx.moveTo(-19,-bodyH+8);ctx.lineTo(-7,-bodyH+19);ctx.lineTo(-13,-bodyH+69);ctx.lineTo(-25,-bodyH+24);ctx.fill();ctx.beginPath();ctx.moveTo(19,-bodyH+8);ctx.lineTo(7,-bodyH+19);ctx.lineTo(13,-bodyH+69);ctx.lineTo(25,-bodyH+24);ctx.fill();}
    if(["green-scarf","blue-drape","saffron-sash","wrap"].includes(look.accessory)){const sash=look.accessory==="green-scarf"?"#4c9a62":look.accessory==="blue-drape"?"#7192d0":look.accessory==="saffron-sash"?"#efa349":"#e7e1d4";ctx.fillStyle=sash;ctx.beginPath();ctx.moveTo(-26,-bodyH+12);ctx.lineTo(-15,-bodyH+10);ctx.lineTo(25,-bodyH+89);ctx.lineTo(14,-bodyH+95);ctx.closePath();ctx.fill();}
    if(["reflective","cycle-stripe","rally-stripe","disciplined","tech-stripe","woven-trim"].includes(look.accessory)){ctx.fillStyle="#f0d99b";ctx.fillRect(-31,-33,6,3);ctx.fillRect(25,-33,6,3);}
    if(look.accessory==="cycle-stripe"){ctx.strokeStyle="#e9e3ce";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-27,8,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(-8,-27);ctx.lineTo(8,-27);ctx.stroke();}
    // Hair, facial hair, and eyewear are simplified silhouette details.
    const headY=-bodyH-headR*1.4;
    ctx.fillStyle="#aa704f";ctx.beginPath();ctx.ellipse(0,headY,headR,headR*1.13,0,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=look.hairColor;
    if(look.hair==="ponytail"){ctx.beginPath();ctx.ellipse(-headR*.86,headY+8,8,20,-.35,0,Math.PI*2);ctx.fill();}
    if(look.hair!=="shaved"){ctx.beginPath();ctx.moveTo(-headR,headY-5);ctx.quadraticCurveTo(-headR*.8,headY-(look.hair==="swept"?headR*1.42:headR*1.3),headR*.8,headY-headR*.85);ctx.lineTo(headR,headY-2);ctx.lineTo(headR*.3,headY-headR*.35);ctx.lineTo(-headR,headY-headR*.1);ctx.fill();}
    else {ctx.beginPath();ctx.ellipse(0,headY-headR*.78,headR*.85,headR*.24,0,Math.PI,Math.PI*2);ctx.fill();}
    if(look.accessory==="headband"){ctx.fillStyle="#e88a39";ctx.fillRect(-headR,headY-7,headR*2,5);}
    ctx.fillStyle="#251a16";ctx.fillRect(5,headY-3,9,2);ctx.fillStyle="#f1c195";ctx.fillRect(11,headY+8,8,2);
    if(look.face==="beard"){ctx.fillStyle=look.hairColor;ctx.beginPath();ctx.moveTo(-16,headY+14);ctx.quadraticCurveTo(0,headY+20,16,headY+14);ctx.lineTo(12,headY+32);ctx.quadraticCurveTo(0,headY+42,-12,headY+32);ctx.closePath();ctx.fill();}
    if(look.face==="moustache"){ctx.fillStyle=look.hairColor;ctx.beginPath();ctx.ellipse(-5,headY+11,7,3,0,0,Math.PI*2);ctx.ellipse(5,headY+11,7,3,0,0,Math.PI*2);ctx.fill();}
    if(look.face==="glasses"){ctx.strokeStyle="#27241f";ctx.lineWidth=2;ctx.strokeRect(-19,headY+1,15,10);ctx.strokeRect(4,headY+1,15,10);ctx.beginPath();ctx.moveTo(-4,headY+5);ctx.lineTo(4,headY+5);ctx.stroke();}
    // Arms pose with jabs/hooks; block raises both gloves.
    const attacking=f.attack>0,guarding=f.guard>0;
    ctx.strokeStyle="#bb805b";ctx.lineWidth=18;ctx.lineCap="round";
    if(attacking){ctx.beginPath();ctx.moveTo(-31,-bodyH+18);ctx.lineTo(-58,-bodyH+37);ctx.lineTo(-80,-bodyH+33);ctx.stroke();ctx.beginPath();ctx.moveTo(30,-bodyH+19);ctx.lineTo(52,-bodyH+51);ctx.lineTo(68,-bodyH+42);ctx.stroke();}
    else if(guarding){ctx.beginPath();ctx.moveTo(-30,-bodyH+20);ctx.lineTo(-41,-bodyH+58);ctx.lineTo(-18,-bodyH+67);ctx.stroke();ctx.beginPath();ctx.moveTo(30,-bodyH+20);ctx.lineTo(40,-bodyH+57);ctx.lineTo(19,-bodyH+66);ctx.stroke();}
    else {ctx.beginPath();ctx.moveTo(-30,-bodyH+19);ctx.lineTo(-44,-bodyH+61);ctx.lineTo(-34,-bodyH+73);ctx.stroke();ctx.beginPath();ctx.moveTo(30,-bodyH+19);ctx.lineTo(47,-bodyH+54);ctx.lineTo(36,-bodyH+67);ctx.stroke();}
    ctx.fillStyle=color;ctx.beginPath();ctx.roundRect(-47,-bodyH+63,32,31,9);ctx.fill();ctx.beginPath();ctx.roundRect(16,-bodyH+59,34,32,9);ctx.fill();
    ctx.strokeStyle=accent;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-43,-bodyH+70);ctx.lineTo(-22,-bodyH+70);ctx.stroke();ctx.beginPath();ctx.moveTo(20,-bodyH+67);ctx.lineTo(43,-bodyH+67);ctx.stroke();
    if(f.hit>0){ctx.fillStyle="#fff3c8";ctx.globalAlpha=f.hit*2;for(let i=0;i<5;i++){const a=i*1.25;ctx.beginPath();ctx.arc(Math.cos(a)*48,headY+Math.sin(a)*31,3,0,Math.PI*2);ctx.fill();}ctx.globalAlpha=1;}
    ctx.restore();
  }
  function render(t) {
    if(!game)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const s=game.shake>0?(Math.random()-.5)*game.shake:0;
    ctx.save();ctx.translate(s,s);
    drawBackground(w,h,game.arena,t);
    const pColor=roster[selected].color,eColor=roster[opponent].color;
    drawFighter(game.player,game.player.x,pColor,roster[selected].color2,t,true,roster[selected].look);
    drawFighter(game.enemy,game.enemy.x,eColor,roster[opponent].color2,t,false,roster[opponent].look);
    // Ambient floating flecks add a live, warmly lit arena feel.
    for(let i=0;i<16;i++){const x=(i*127+Math.sin(t*.6+i)*16)%w,y=(h*.29+(i*47+t*8)%(h*.42));ctx.fillStyle=`rgba(255,190,115,${.12+(i%4)*.04})`;ctx.fillRect(x,y,2,2);}
    ctx.restore();
    if(game.status==="ready"){const n=Math.ceil(game.count);$("#announcement").querySelector("b").textContent=n>0?String(n):"FIGHT!";}
  }
  function loop(now) {
    if(!game||!views.game.classList.contains("active"))return;
    const dt=Math.min(.05,(now-lastTime)/1000);lastTime=now;update(dt);render(now/1000);animationFrame=requestAnimationFrame(loop);
  }
  document.querySelectorAll("[data-mode]").forEach(button=>button.addEventListener("click",()=>startSelect(button.dataset.mode)));
  document.querySelectorAll("[data-role]").forEach(button=>button.addEventListener("click",()=>{selectionRole=button.dataset.role;renderRoster();}));
  $("#rosterSearch").addEventListener("input",renderRoster);
  document.querySelectorAll("[data-matchup]").forEach(button=>button.addEventListener("click",()=>{
    const [p1,p2]=button.dataset.matchup.split(",");
    selected=Number(p1);opponent=p2==="choose"?(selected+1)%roster.length:Number(p2);
    startSelect("rivalry");
    if(p2==="choose"){selectionRole="opponent";$("#modeContext").textContent="MAMATA OPEN CHALLENGE: CHOOSE ANY FICTIONAL TOURNAMENT CONTENDER.";renderRoster();}
  }));
  $("#startFight").addEventListener("click",()=>startSelect("quick"));
  $("#settingsButton").addEventListener("click",()=>showView("settings"));
  $("#enterRing").addEventListener("click",beginFight);
  $("#quitFight").addEventListener("click",()=>{game=null;cancelAnimationFrame(animationFrame);showView("home");});
  $("#rematchButton").addEventListener("click",beginFight);
  $("#nextTournamentBout").addEventListener("click",beginFight);
  $("#resultHome").addEventListener("click",()=>{game=null;showView("home");});
  document.querySelectorAll("[data-back]").forEach(b=>b.addEventListener("click",()=>showView("home")));
  $("#soundToggle").addEventListener("click",()=>{soundOn=!soundOn;$("#soundToggle span").textContent=soundOn?"SOUND ON":"SOUND OFF";$("#soundToggle").setAttribute("aria-label",soundOn?"Turn sound off":"Turn sound on");if(soundOn)playSound(380,.08);});
  $("#difficultySelect").addEventListener("change",e=>{settings.difficulty=e.target.value;});
  document.querySelectorAll("[data-setting]").forEach(b=>b.addEventListener("click",()=>{const key=b.dataset.setting;settings[key]=!settings[key];b.classList.toggle("active",settings[key]);b.setAttribute("aria-pressed",String(settings[key]));}));
  window.addEventListener("resize",()=>{if(views.game.classList.contains("active"))resizeCanvas();});
  renderRoster();
})();
