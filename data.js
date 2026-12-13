const T0=new Date();T0.setHours(0,0,0,0);
const addD=n=>{const d=new Date(T0);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const dleft=s=>Math.round((new Date(s+'T00:00:00')-T0)/864e5);
let uid=20;
let S={inv:[
{id:1,n:'Jogurtas',e:'🥛',c:'Šaldytuvas',d:addD(1)},{id:2,n:'Pomidorai',e:'🍅',c:'Šaldytuvas',d:addD(2)},
{id:3,n:'Pienas',e:'🥛',c:'Šaldytuvas',d:addD(3)},{id:4,n:'Morkos',e:'🥕',c:'Šaldytuvas',d:addD(6)},
{id:5,n:'Kiaušiniai',e:'🥚',c:'Šaldytuvas',d:addD(9)},{id:6,n:'Sūris',e:'🧀',c:'Šaldytuvas',d:addD(12)},
{id:7,n:'Vištienos filė',e:'🍗',c:'Šaldiklis',d:addD(40)},{id:8,n:'Makaronai',e:'🍝',c:'Spinta',d:addD(200)}],used:3,wasted:1,shop:[{id:90,n:'Sviestas',x:0},{id:91,n:'Duona',x:0}],nt:{on:1,days:2,at:'18:00'},log:['Ūla pridėjo: Sūris (vakar)','Gabija pažymėjo suvartota: Duona (vakar)']};
let ME={n:'',av:'🙂',th:'auto',diet:'all'};const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const applyTheme=()=>{const r=document.documentElement;if(ME.th=='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',ME.th)};
const NM={'kiaušin':'Kiaušiniai','pien':'Pienas','pomidor':'Pomidorai','sūr':'Sūris','makaron':'Makaronai','vištien':'Vištienos filė','morkos':'Morkos','jogurt':'Jogurtas','špinat':'Špinatai'};
const OB=[['📷','Pridėkite produktus per kelias sekundes','Nuskaitykite brūkšninį kodą arba įveskite produktą ranka.'],['🚦','Matykite, kas netrukus baigs galioti','Spalvos ir žodžiai parodo, ką suvartoti pirmiausia.'],['🍳','Gaukite receptų iš to, ką turite','Pirmi siūlomi receptai, kurie sunaudoja skubančius produktus.']];
const DB=[{n:'Varškė',e:'🥣',c:'Šaldytuvas'},{n:'Špinatai',e:'🥬',c:'Šaldytuvas'},{n:'Pomidorų padažas',e:'🥫',c:'Spinta'},{n:'Svogūnai',e:'🧅',c:'Spinta'}];
const SHELF={'Šaldytuvas':7,'Šaldiklis':90,'Spinta':180};
const REC=[
{t:'Daržovių omletas',m:20,e:'🍳',i:['kiaušin','pien','pomidor','sūr'],s:['Išplakite kiaušinius su pienu.','Supjaustykite pomidorus ir sūrį.','Kepkite keptuvėje po dangčiu 6–8 min.']},
{t:'Makaronai su pomidorais ir sūriu',m:25,e:'🍝',i:['makaron','pomidor','sūr'],s:['Išvirkite makaronus.','Pakepinkite pomidorus 5 min.','Sumaišykite ir pabarstykite tarkuotu sūriu.']},
{t:'Morkų ir jogurto salotos',m:10,e:'🥗',i:['morkos','jogurt'],s:['Sutarkuokite morkas.','Užpilkite jogurtu ir pagardinkite druska.']},
{t:'Vištienos troškinys su morkomis',m:35,e:'🍲',i:['vištien','morkos','pomidor'],s:['Supjaustykite vištieną ir daržoves.','Apkepkite mėsą 5 min.','Troškinkite su daržovėmis 20 min.']},
{t:'Špinatų makaronai',m:20,e:'🥬',i:['makaron','špinat','sūr'],s:['Išvirkite makaronus.','Pakepinkite špinatus.','Sumaišykite su sūriu.']}];
let V={s:'login',f:'Visi',draft:null,rec:null,msg:null,undo:null,err:''};
