export const topics = [
  {id:'ai',name:'AI & research',short:'AI & research'},
  {id:'algorithms',name:'Algorithms & simulations',short:'Algorithms'},
  {id:'publications',name:'Publications',short:'Publications'}
];
export const projects = [
  {id:'crash',title:'Crash Lab',category:'ai',kind:'Research tool',description:'Compare market declines, recoveries and warning signals across US and Pakistan markets. Sources are dated, with coverage and method limits shown in the app.',stack:['Time series','Historical comparisons','Data validation'],href:'/crash-lab/',image:'/assets/identities/crash.svg',status:'Exploratory analysis · dated snapshots',action:'Explore data',demo:true},
  {id:'candles',title:'Guess the next close',category:'ai',kind:'Historical chart game',description:'A historical chart game with a hidden next close.',stack:['Historical charts','Browser interaction'],href:'/playground/guess-the-candle/',status:'Historical chart game · local compute',action:'Play',demo:true},
  {id:'chess',title:'Between Moves',category:'algorithms',kind:'Chess engine',description:'Play against an engine built in JavaScript, inspect its search and see the tendencies it learns from your games. Engine computation runs on your device.',stack:['Alpha-beta search','Transposition tables','Web Worker'],href:'/playground/chess/',image:'/assets/identities/chess.svg',status:'Browser compute · currently unrated',action:'Play',demo:true,code:'https://github.com/zulfkicar/between-moves'},
  {id:'fluids',title:'Fluid simulation',category:'algorithms',kind:'Numerical simulation',description:'Paint and stir a numerical fluid field.',stack:['Advection','Pressure solve','Browser canvas'],href:'/playground/paint-with-code/',image:'/assets/collection/fluids.svg',status:'Interactive simulation · local compute',action:'Run simulation',demo:true},
  {id:'boids',title:'Flocking',category:'algorithms',kind:'Agent simulation',description:'Inspect how local steering rules produce collective movement.',stack:['Separation','Alignment','Cohesion'],href:'/playground/boids/',image:'/assets/collection/boids.svg',status:'Interactive simulation · local compute',action:'Run simulation',demo:true},
  {id:'regex',title:'Regex engine',category:'algorithms',kind:'Compiler & automata',description:'Compile a pattern into an NFA and step through matching.',stack:['Recursive descent','Thompson NFA'],href:'/playground/regex-engine/',image:'/assets/collection/regex.svg',status:'Inspectable matching · browser implementation',action:'Try a pattern',demo:true},
  {id:'compression',title:'Huffman coding',category:'algorithms',kind:'Compression',description:'Encode text, inspect the prefix tree and verify decoding.',stack:['Prefix codes','Tree construction'],href:'/playground/compression/',status:'Interactive implementation · local compute',action:'Try encoding',demo:true},
  {id:'algorithms',title:'Algorithm visualizer',category:'algorithms',kind:'Interactive algorithms',description:'Compare pathfinding, sorting, mazes and route optimization.',stack:['Pathfinding','Sorting','Route optimization'],href:'/playground/algorithms/',status:'Interactive implementation · local compute',action:'Explore algorithms',demo:true},
  {id:'reaction',title:'Reaction–diffusion',category:'algorithms',kind:'Pattern formation',description:'Explore patterns from the Gray–Scott model.',stack:['Gray–Scott model','Diffusion','Browser canvas'],href:'/playground/reaction-diffusion/',status:'Interactive simulation · local compute',action:'Run simulation',demo:true},
  {id:'airdraw',title:'Hand-tracked drawing',category:'algorithms',kind:'Browser vision',description:'Draw with camera-based hand tracking. Camera access is optional.',stack:['Hand tracking','Browser canvas'],href:'/playground/air-draw/',status:'Camera access is opt-in',action:'Open drawing tool',demo:true}
];
export const byId = Object.fromEntries(projects.map(project=>[project.id,project]));
export const topicById = Object.fromEntries(topics.map(topic=>[topic.id,topic]));
export const contact = {name:'Zulfiqar Ali',role:'Software engineer · Applied AI',email:'mzulfiqarali261@gmail.com',github:'https://github.com/zulfkicar',linkedin:'https://www.linkedin.com/in/ZulfiqarAli261/'};
export const escape = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function projectFromHash(hash) { const id=hash.replace(/^#/,'');return Object.hasOwn(byId,id)?byId[id]:projects[0]; }
export function searchProjects(query) {
  const terms=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return projects.filter(project=>terms.every(term=>`${project.id} ${project.title} ${project.kind} ${topicById[project.category].name} ${project.stack.join(' ')} ${project.description}`.toLowerCase().includes(term)));
}
