// These are source-backed architecture walkthroughs with illustrative payloads.
// The app demos remain the place to execute the actual algorithms and adapters.
const n = (id,label,type,x,y,layer,does,input,output,evidence) => ({id,label,type,x,y,layer,does,input,output,evidence});
const e = (from,to,label='',kind='data') => ({from,to,label,kind});
const s = (node,caption,payload,state='complete') => ({node,caption,payload,state});
export const architectures = {
 chess:{
  title:'Between Moves',eyebrow:'A legal position becomes a chosen move',color:'#ad835b',width:1170,height:670,
  layers:['Board & game state','Worker decision order','Search & evaluation','Local opponent memory','Explanation'],
  boundary:'The engine is unrated. This architecture walkthrough is illustrative; the game exposes real bounded search traces. Pruned, cached and omitted nodes are different cases.',
  nodes:[
   n('board','Board + legal state','interface',30,60,0,'The application validates moves and sends game state, history and search options with a job ID.',{state:'legal position',history:[]},{jobId:1,depth:5,timeMs:1000},'playground/chess/app.js'),
   n('worker','Browser worker','process',290,60,1,'Keeps search off the UI thread and reports progress, completion or errors.',{jobId:1},{decision:'table → book → search'},'playground/chess/worker.js'),
   n('table','Eligible KQK / KRK?','decision',550,60,1,'A supported exact three-piece table is checked first in play mode, with load and integrity checks.',{pieces:'eligible three-piece state'},{exact:'when available'},'playground/chess/tablebase.js · loadTablebase / tablebaseDecision'),
   n('book','Opening repertoire?','decision',810,60,1,'If there is no direct exact-table move, play mode can use the opening repertoire. Analyze mode bypasses direct table/book selection.',{opening:'known position'},{move:'book choice or null'},'playground/chess/worker.js / book.js'),
   n('search','Iterative deepening','process',810,270,2,'Search completes a root iteration before adopting it. If time expires, the last completed iteration remains usable.',{depth:1},{completedIteration:true},'playground/chess/search.js'),
   n('tt','Transposition table','store',550,270,2,'Stores search bounds with fifty-move and repetition context. A cache hit is not a freshly explored subtree.',{positionKey:'…',repetitionContext:'…'},{bound:'exact / lower / upper'},'playground/chess/search.js'),
   n('alpha','Negamax / alpha-beta','process',290,270,2,'Orders legal children and prunes branches that cannot improve the current bound.',{alpha:'lower bound',beta:'upper bound'},{score:'searched bound'},'playground/chess/search.js'),
   n('quiet','Quiescence + evaluation','process',30,270,2,'Extends captures, promotions and check evasions, with a safety cap. Static evaluation covers material, activity, pawns and king safety.',{unstableLeaf:true},{score:'centipawn evaluation'},'playground/chess/search.js / engine.js'),
   n('memory','Validated game memory','store',290,500,3,'Stored games are replayed and checked. Reply patterns require repeated observations and only affect eligible close-score decisions.',{observedReplies:3},{tieBreakWindowCp:25},'playground/chess/opponent.js'),
   n('result','Chosen move + PV','process',550,500,4,'Final candidate selection preserves forced mates and separates objective evaluation from eligible personalization.',{candidateScores:'completed iteration'},{move:'chosen continuation'},'playground/chess/search.js'),
   n('explain','Board / search explorer','interface',810,500,4,'Renders actual bounded visits, alternatives, counters and continuations. Trace sampling does not claim to show every searched node.',{nodes:'bounded trace'},{views:['board','search','profile']},'playground/chess/explorer.js / profile-panel.js'),
  ],
  edges:[e('board','worker','state + job ID'),e('worker','table','play mode'),e('table','book','no exact move'),e('book','search','no repertoire move'),e('table','result','exact move'),e('book','result','book move'),e('search','tt','lookup / store'),e('tt','alpha','bounds'),e('alpha','quiet','depth leaf'),e('quiet','alpha','leaf score'),e('alpha','result','finished root scores'),e('board','memory','completed game','optional'),e('memory','search','ordering','optional'),e('memory','result','close-score tie-break','optional'),e('result','explain','move + bounded trace'),e('explain','board','apply move')],
  scenarios:[
   {name:'Search a middlegame',steps:[s('board','A legal position is sent with a search budget.',{jobId:1,depth:5}),s('worker','The UI stays responsive while the worker decides.',{thread:'worker'}),s('table','This is not an eligible exact-table position.',{eligible:false}),s('book','No repertoire move matches.',{bookMove:null}),s('search','Complete progressively deeper iterations.',{iteration:1}),s('tt','Probe stored bounds with rule context.',{key:'position + rule context'}),s('alpha','Explore ordered candidates and prune by bounds.',{method:'negamax / alpha-beta'}),s('quiet','Extend unstable leaves and evaluate.',{terms:['material','activity','pawns','king safety']}),s('result','Keep a finished root result.',{source:'search'}),s('explain','Expose candidates and the sampled search trace.',{trace:'bounded actual visits'})]},
   {name:'Exact supported endgame',steps:[s('board','A supported three-piece position is supplied.',{material:'KQK'}),s('worker','The worker loads the relevant local table.',{load:'size / checksum checks'}),s('table','An eligible exact result supplies the move.',{source:'tablebase'}),s('result','No opponent tie-break changes this table move.',{personalization:false}),s('explain','The interface identifies the exact-table source.',{source:'tablebase'})]},
   {name:'Learn a reply tendency',steps:[s('board','A completed standard game is stored locally.',{completed:true}),s('memory','Replay and validate recent games before counting replies.',{validation:'legality + outcome'}),s('search','Repeated replies may improve search ordering.',{minimumObservations:3}),s('result','Only an eligible close-score tie can use personalization.',{windowCp:25,forcedMateUnchanged:true})]},
  ],
 },
 crash:{
  title:'Crash Lab',eyebrow:'Dated snapshots → analysis → explorable evidence',color:'#7f8fb7',width:1170,height:650,
  layers:['Dated sources','Build & validation','Analysis paths','Interactive workspace'],
  boundary:'Browser views read built snapshots. Refreshing source data is a separate maintenance process. Missing observations and incomplete future horizons stay unavailable or censored.',
  nodes:[
   n('raw','US raw snapshots','input',30,65,0,'Raw series and a manifest retain source coverage and observation dates.',{series:['prices','VIX','curve','stress']},{coverage:'source-specific'},'crash-lab/scripts/build_data.py'),
   n('build','Build + validate','process',290,65,1,'The maintenance path validates schema, freshness and coverage before replacing the derived snapshot last.',{raw:'staged files'},{file:'snapshot.json'},'crash-lab/scripts/refresh_data.py'),
   n('snapshot','snapshot.json','store',550,65,1,'The browser fetches the derived US snapshot rather than downloading live source feeds.',{source:'derived snapshot'},{observations:'dated values'},'crash-lab/app.js · Promise.all fetch'),
   n('episodes','episodes.json','store',810,65,0,'Declared episode windows are prepared for historical analysis. The all-time-high catalogue is a separate method.',{windows:'declared episodes'},{peak:'local episode peak'},'crash-lab/app.js · prepareEpisodes'),
   n('metrics','Episode / signal analysis','process',810,280,2,'Computes drawdown, recovery and warning-signal outcomes. Features at t−lag are separated from future labels at t+1…t+H.',{lag:1,horizon:12},{counts:'available-pair denominator'},'crash-lab/analysis.js'),
   n('health','Current health analysis','process',550,280,2,'Uses dated current readings and matched historical offsets. The current path stops at month zero.',{observationAge:'explicit'},{comparison:'matched offsets'},'crash-lab/health-analysis.js'),
   n('pak','Pakistan aggregates','store',30,280,0,'An approved derived PakMarkets snapshot supplies cohort breadth and macro context, not a continuous KSE-100 index history.',{snapshot:'pakistan.json'},{eligible:'supported cohort'},'crash-lab/data/pakistan.json'),
   n('breadth','Breadth validation','process',290,280,2,'Counts supported observations against an eligible denominator. Missing data is not turned into a negative signal.',{threshold:'chosen stress level'},{breadth:'supported / eligible'},'crash-lab/pakistan-analysis.js'),
   n('views','Charts + comparisons','interface',550,500,3,'Connects Health, Episodes, Compare, Signals, Data and Pakistan views without hiding source limits.',{metrics:'analysis outputs'},{view:'selected tab'},'crash-lab/app.js / charts.js'),
   n('csv','CSV export','output',810,500,3,'Exports the selected analysis with its dates and parameters for inspection outside the page.',{selected:'analysis table'},{file:'CSV'},'crash-lab/analysis.js / health.js / pakistan.js'),
  ],
  edges:[e('raw','build','maintenance'),e('build','snapshot','replace last'),e('snapshot','metrics','dated observations'),e('episodes','metrics','episode windows'),e('snapshot','health','current readings'),e('pak','breadth','cohort aggregates'),e('metrics','views','metrics / counts'),e('health','views','matched comparisons'),e('breadth','views','supported breadth'),e('views','csv','chosen result')],
  scenarios:[
   {name:'Test a warning signal',steps:[s('snapshot','Read a fixed dated snapshot.',{source:'snapshot.json'}),s('episodes','Prepare the declared history.',{windows:'configured episodes'}),s('metrics','Use only features available at the lagged decision date.',{featureDate:'t − lag'}),s('metrics','Label future outcomes and censor incomplete horizons.',{labelWindow:'t+1 … t+H',incomplete:'censored'}),s('views','Show signal counts and base rate with available support.',{denominator:'available pairs'}),s('csv','Export the selected evidence.',{format:'CSV'})]},
   {name:'Current health',steps:[s('snapshot','Read the latest dated values in the built snapshot.',{liveFeed:false}),s('health','Check observation age and matched episode offsets.',{currentPathStopsAt:0}),s('views','Render current readings beside historical paths.',{missing:'unavailable'})]},
   {name:'Pakistan breadth',steps:[s('pak','Read derived cohort summaries.',{continuousIndexHistory:false}),s('breadth','Apply the selected threshold to supported observations.',{metric:'supported / eligible'}),s('views','Show breadth and macro context together.',{view:'Pakistan'}),s('csv','Export the selected cohort view.',{format:'CSV'})]},
  ],
 },
 fluids:{
  title:'Paint with code',eyebrow:'A continuous numerical simulation',color:'#649f9b',width:1120,height:620,layers:['Input splats','Velocity field','Pressure projection','Dye & display'],
  boundary:'The live project runs a collocated-grid solver with typed arrays. This walkthrough diagrams one frame; its illustration does not execute the fluid solver.',
  nodes:[
   n('pointer','Pointer / idle stirrer','input',30,65,0,'Drag adds pigment and momentum; hover stirs without pigment. Long strokes are subdivided.',{stroke:'cursor segment'},{splats:'continuous ribbon'},'playground/paint-with-code/index.html · input handlers'),
   n('splat','Gaussian splats','process',290,65,0,'Adds momentum and RGB pigment into grid cells.',{x:0.4,y:0.5},{velocity:'impulse',dye:'RGB'},'playground/paint-with-code/index.html · splat'),
   n('advect','Velocity advection','process',550,65,1,'Backtraces through the field and uses bilinear sampling.',{u:'velocity X',v:'velocity Y'},{velocity:'advected'},'playground/paint-with-code/index.html · advect'),
   n('curl','Vorticity confinement','process',810,65,1,'Restores rotational detail to the advected field.',{velocity:'advected'},{curl:'local rotation'},'playground/paint-with-code/index.html · vorticity'),
   n('pressure','24 pressure sweeps','process',810,280,2,'Jacobi pressure sweeps project the field toward reduced divergence, using swap buffers.',{divergence:'grid field'},{pressure:'iterative solve'},'playground/paint-with-code/index.html · project'),
   n('velocity','Corrected velocity','store',550,280,2,'The pressure gradient corrects the velocity field before transporting dye.',{pressure:'solved field'},{velocity:'divergence-reduced'},'playground/paint-with-code/index.html · project'),
   n('dye','RGB dye advection','process',290,280,3,'Carries dye through the corrected velocity field.',{rgb:'pigment arrays'},{dye:'advected RGB'},'playground/paint-with-code/index.html · advect'),
   n('image','Tone map → ImageData','output',30,280,3,'Tone maps the fields, renders to an offscreen canvas and smoothly upscales to the display.',{dye:'RGB fields'},{display:'canvas frame'},'playground/paint-with-code/index.html · render'),
  ],edges:[e('pointer','splat','stroke samples'),e('splat','advect','field update'),e('advect','curl','advected velocity'),e('curl','pressure','velocity + divergence'),e('pressure','velocity','pressure gradient'),e('velocity','dye','transport field'),e('dye','image','RGB fields'),e('image','advect','next frame','loop')],
  scenarios:[{name:'Follow one frame',steps:[s('pointer','A drag creates a ribbon of splats.',{input:'drag'}),s('splat','Momentum and RGB pigment enter the grid.',{fields:['velocity','RGB']}),s('advect','Backtrace velocity through the current field.',{sampling:'bilinear'}),s('curl','Apply vorticity confinement.',{output:'rotational detail'}),s('pressure','Run 24 Jacobi pressure sweeps.',{sweeps:24}),s('velocity','Correct velocity using the pressure gradient.',{divergence:'reduced'}),s('dye','Advect RGB dye through the corrected flow.',{transport:'corrected velocity'}),s('image','Tone map and upscale the image.',{next:'another frame'})]}],
 },
 boids:{
  title:'Boids & flocking',eyebrow:'Local observations become collective motion',color:'#8b9c64',width:1120,height:610,layers:['Agent state','Local steering','Integration & rendering'],
  boundary:'The live simulation uses an all-pairs O(N²) neighbour scan and sequential updates. Position wrap does not imply shortest toroidal neighbour distances.',
  nodes:[
   n('agents','220 agents','store',30,65,0,'Each boid has a position and velocity. There is no central flock planner.',{count:220},{state:'positions + velocities'},'playground/boids/index.html · N / loop'),
   n('scan','Local neighbour scan','process',290,65,1,'Scans agents to identify nearby neighbours. Distances scale with device pixel ratio.',{perception:55},{neighbours:'within radius'},'playground/boids/index.html · neighbour loop'),
   n('separate','Separation','process',550,65,1,'Pushes away from close neighbours inside the smaller separation radius.',{radius:22},{steer:'avoid crowding'},'playground/boids/index.html · SEP'),
   n('align','Alignment','process',550,265,1,'Matches local headings.',{neighbourVelocities:'…'},{steer:'shared heading'},'playground/boids/index.html · alignment'),
   n('cohere','Cohesion','process',550,465,1,'Steers toward the nearby centre of mass.',{neighbourPositions:'…'},{steer:'local centre'},'playground/boids/index.html · cohesion'),
   n('cursor','Cursor avoidance','input',30,465,1,'Nearby boids flee the pointer; moving away removes that disturbance.',{cursor:'nearby'},{steer:'flee'},'playground/boids/index.html · pointer flee'),
   n('sum','Clamp + integrate','process',810,265,2,'Combines steering, caps force and speed, and updates velocity and position sequentially.',{steering:'sum of rules'},{position:'next state'},'playground/boids/index.html · integration'),
   n('draw','Wrap + draw trails','output',810,465,2,'Wraps positions at the viewport edge and draws heading-coloured triangles with fading trails.',{position:'updated'},{frame:'flock'},'playground/boids/index.html · draw'),
  ],edges:[e('agents','scan','local observations'),e('scan','separate','close neighbours'),e('scan','align','headings'),e('scan','cohere','positions'),e('separate','sum','repulsion'),e('align','sum','heading'),e('cohere','sum','centre'),e('cursor','sum','flee force'),e('sum','draw','updated state'),e('draw','agents','next frame','loop')],
  scenarios:[{name:'One local decision',steps:[s('agents','Start with one agent among the flock.',{agents:220}),s('scan','Observe nearby positions and velocities.',{perceptionPx:55}),s('separate','Avoid agents that are too close.',{separationPx:22}),s('align','Match nearby headings.',{rule:'alignment'}),s('cohere','Steer toward the local centre.',{rule:'cohesion'}),s('sum','Combine and cap steering, then update state.',{centralPlanner:false}),s('draw','Wrap edges and draw the new heading.',{next:'local observations again'})]}],
 },
 regex:{
  title:'A regex engine',eyebrow:'Pattern → AST → NFA → active frontier',color:'#b18c56',width:1120,height:620,layers:['Recursive-descent parsing','Thompson compilation','Set-of-states execution'],
  boundary:'No native RegExp performs matching. Anchored simulation is O(input × states); the current unanchored findAll can be quadratic. Invalid edits keep the last valid graph visible.',
  nodes:[
   n('pattern','Pattern + input text','input',30,65,0,'The supported pattern language is parsed independently of JavaScript RegExp matching.',{pattern:'a(b|c)*',text:'abcb'},{tokens:'supported syntax'},'playground/regex-engine/index.html · parser'),
   n('parse','Recursive-descent parser','process',290,65,0,'Alternation, concatenation, repetition and atoms become an abstract syntax tree.',{pattern:'a(b|c)*'},{ast:'concat(a, repeat(or(b,c)))'},'playground/regex-engine/index.html · parsing functions'),
   n('ast','Syntax tree','store',550,65,0,'Keeps structure so each repetition can receive private fragment states.',{type:'concat'},{children:['a','repeat']},'playground/regex-engine/index.html · AST'),
   n('compile','Thompson construction','process',810,65,1,'Recursively joins fragments with character and epsilon transitions.',{ast:'syntax tree'},{nfa:'states + edges'},'playground/regex-engine/index.html · compile'),
   n('nfa','NFA + epsilon edges','store',810,280,1,'The state machine includes accepting state and epsilon transitions. Closure uses visited bits to terminate cycles.',{transitions:['character','epsilon']},{start:'state 0'},'playground/regex-engine/index.html · NFA'),
   n('frontier','Advance active frontier','process',550,280,2,'Consumes a character, follows matching edges and takes epsilon closure. Unanchored tracing reseeds the start state.',{character:'b',active:[0,1]},{active:'next set'},'playground/regex-engine/index.html · trace'),
   n('ranges','Leftmost-longest ranges','process',290,280,2,'findAll reruns from successive starts to collect non-overlapping matches.',{text:'abcb'},{ranges:[[0,4]]},'playground/regex-engine/index.html · findAll'),
   n('view','Step / graph / highlights','interface',30,280,2,'The scrubber shows active states, current character and matched ranges. Invalid patterns report errors while preserving the last good machine.',{step:2},{view:'active frontier'},'playground/regex-engine/index.html · UI'),
  ],edges:[e('pattern','parse','pattern'),e('parse','ast','syntax structure'),e('ast','compile','recursive fragments'),e('compile','nfa','states + transitions'),e('nfa','frontier','machine'),e('pattern','frontier','input characters'),e('frontier','ranges','acceptance'),e('ranges','view','match ranges'),e('frontier','view','active states'),e('view','frontier','next prefix','loop')],
  scenarios:[{name:'Compile and match',steps:[s('pattern','Read a pattern and a short input.',{pattern:'a(b|c)*',text:'abcb'}),s('parse','Separate concatenation, alternation and repetition.',{ast:'concat(a, repeat(or(b,c)))'}),s('ast','Preserve the syntax structure.',{repetition:'private fragments'}),s('compile','Emit Thompson fragments.',{edges:['character','epsilon']}),s('nfa','Connect fragments to the accepting state.',{machine:'NFA'}),s('frontier','Advance a set of active states for each prefix.',{inputPrefix:'ab'}),s('ranges','Collect non-overlapping leftmost-longest ranges.',{range:[0,4]}),s('view','Show the machine and current frontier.',{nativeMatching:false})]}],
 },
};

export function validateArchitecture(graph) {
 const ids=new Set(graph.nodes.map(node=>node.id));
 if(ids.size!==graph.nodes.length)throw Error(`Duplicate architecture node: ${graph.title}`);
 for(const edge of graph.edges)if(!ids.has(edge.from)||!ids.has(edge.to))throw Error(`Broken architecture edge: ${graph.title}`);
 for(const scenario of graph.scenarios)for(const step of scenario.steps)if(!ids.has(step.node))throw Error(`Unknown trace node: ${graph.title}`);
 return graph;
}
Object.values(architectures).forEach(validateArchitecture);
