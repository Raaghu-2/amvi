// Evidence layer: question-number topic tags derived from the official 2019 AMVI papers.
// We intentionally do NOT reproduce the copyrighted question text here.
// Each record points back to the official APPSC PDF and stores only analytical metadata.
export const officialPyqSources={
  '2019-I':'https://psc.ap.gov.in/Documents/KEYS/AO_AMVI_AEI_28_06_2019/FINAL_KEY_GS_MA_AMVI_AEI_AO.pdf',
  '2019-II':'https://psc.ap.gov.in/Documents/KEYS/AO_AMVI_AEI_28_06_2019/PaperIIAutomobileEngineering17042019_210624.pdf',
  '2023-I':'https://psc.ap.gov.in/Documents/KEYS/082023_122022/FinalKeys/AMVI_Final_key_Paper_I_082023_122022_04122023.pdf',
  '2023-II':'https://psc.ap.gov.in/Documents/KEYS/082023_122022/FinalKeys/AMVIFinalkeyAutomobileEnggPaper_II_082023_122022_04122023.pdf'
};
const make=(year,paper,start,end,topic,subtopic,priority='P1',status='verified-topic')=>Array.from({length:end-start+1},(_,i)=>({id:`PYQ-${year}-${paper}-${String(start+i).padStart(3,'0')}`,year,paper,question:start+i,topic,subtopic,priority,status,source:officialPyqSources[`${year}-${paper}`]}));

export const pyq2019=[
 ...make('2019','I',1,5,'Polity / Current Affairs','Constitution, Parliament, current national events','P1'),
 ...make('2019','I',6,8,'Mental Ability','Number series and ranking','P1'),
 ...make('2019','I',9,10,'Modern History','British land revenue and Maratha history','P1'),
 ...make('2019','I',11,11,'Culture','Indian philosophy','P2'),
 ...make('2019','I',12,12,'Environment','Air pollution / PM2.5','P1'),
 ...make('2019','I',13,14,'Economy','GST and taxation','P1'),
 ...make('2019','I',15,15,'Modern History','Colonial economic critique','P1'),
 ...make('2019','I',16,18,'Geography','AP rivers, atmosphere, geology','P1'),
 ...make('2019','I',19,20,'AP History & Geography','AP culture and districts','P0'),
 ...make('2019','I',21,24,'Polity & Economy','Citizenship, constitutional amendments, planning, NITI Aayog','P1'),
 ...make('2019','I',25,30,'Current Affairs','National/international current events','P1'),
 ...make('2019','I',31,31,'AP Governance','Amaravati development','P0'),
 ...make('2019','I',32,37,'Current Affairs & Science','Health, science, space and current events','P1'),
 ...make('2019','I',38,40,'Modern History & Polity','Subhas Bose, industrial policy, Parliament','P1'),
 ...make('2019','I',41,53,'Current Affairs','Sports, economy, transport, energy, science and technology','P1'),
 ...make('2019','I',54,58,'Science & Technology','Computers, engineering, research and supercomputers','P1'),
 ...make('2019','I',59,67,'History & Culture','States, AP culture, freedom movement, classical arts','P1'),
 ...make('2019','I',68,68,'AP Geography','Census / AP literacy','P0'),
 ...make('2019','I',69,72,'Polity','Constitution, Eighth Schedule, Article 1, Article 371D','P0'),
 ...make('2019','I',73,74,'AP Governance & Economy','Bhudaar and agricultural support','P0'),
 ...make('2019','I',75,81,'Polity & Economy','Election Commission, state formation, GST','P0'),
 ...make('2019','I',82,87,'Science & AP Current Affairs','ISRO, energy, biodiversity, AP science/industry','P1'),
 ...make('2019','I',88,91,'Geography','Indian/AP rivers, protected areas and AP institutions','P0'),
 ...make('2019','I',93,97,'Geography','Hills, disasters, dams, ports and rivers','P0'),
 ...make('2019','I',98,106,'Mental Ability','Ranking, arrangement, series, coding and comprehension','P0'),
 ...make('2019','I',107,130,'Economy','Planning, poverty, agriculture, employment, GST, institutions','P1'),
 ...make('2019','I',131,145,'AP Economy & Governance','Health, irrigation, energy, ports, governance, industry','P0'),
 ...make('2019','I',146,146,'AP Reorganisation','Deleted question','P3','deleted'),
 ...make('2019','I',147,148,'AP Reorganisation & Economy','Tax succession and debt/GSDP','P0'),
 ...make('2019','I',149,150,'Mental Ability','Blood relation and Venn diagram','P0'),

 ...make('2019','II',1,10,'Thermodynamics','Systems, processes, gas properties, pressure, enthalpy','P0'),
 ...make('2019','II',11,20,'IC Engines','Scavenging, swirl, injection, cetane, volumetric efficiency, Morse test','P0'),
 ...make('2019','II',21,27,'Gears','Gear applications, pitch, module, contact ratio, worm/mitre gears','P0'),
 ...make('2019','II',28,32,'Fuels & Friction','Octane, lubrication friction, coefficient, screw threads','P0'),
 ...make('2019','II',33,35,'Brakes & Engine Performance','Brake capacity, brake efficiency, IP/BP','P0'),
 ...make('2019','II',36,41,'IC Engines','Displacement, calorific value, firing order, second law, lube oil, torque','P0'),
 ...make('2019','II',42,47,'Emissions & Fuel Systems','Permeation, NOx, TBI, catalytic converter, DPF','P0'),
 ...make('2019','II',48,59,'Thermodynamics & Cycles','Processes, stress/strain, gas relations, efficiency, engine cycles, AFR','P0'),
 ...make('2019','II',60,64,'Materials','Cast iron, ductility, crankshaft material, plasticity, toughness','P0'),
 ...make('2019','II',65,77,'Automobile Systems & Emissions','Carburettor, piston pin, camber, tyres, battery, smoke, NOx','P0'),
 ...make('2019','II',78,88,'Cycles & Thermodynamics','Cycle matching, Zeroth law, cycle comparison, throttling, units, gases, Carnot, Brayton','P0'),
 ...make('2019','II',89,98,'IC Engines & Fuels','SI/CI charging, combustion, cloud point, scavenging, firing order, emissions and power units','P0'),
 ...make('2019','II',99,109,'Friction & Materials','Friction, factor of safety, elasticity, moduli, shaft scaling, section modulus, resilience, metallurgy','P0'),
 ...make('2019','II',110,121,'Fuel Systems & Vehicle Systems','Carburettor path, SAE, friction power, lubrication, NOx control, EGR, additives, suction, choke, damper, ignition','P0'),
 ...make('2019','II',122,122,'Steering','Ackermann mechanism','P1','deleted'),
 ...make('2019','II',123,130,'Brakes & Vehicle Systems','Brake power, suspension, transmission, lubrication, cooling, diesel fuel system, relay, fuel cells','P0'),
 ...make('2019','II',131,131,'Electrical','Ignition transformer question','P2','deleted'),
 ...make('2019','II',132,140,'Electrical, Emissions & AC','Ignition timing, injector pulse, combustion products, MPFI, NOx, catalyst, gauges, refrigeration','P0'),
 ...make('2019','II',141,150,'Fuels, Clutch, Vehicle Dynamics & Tyres','NMHC, hydrocarbons, cooling/ignition delay, clutch, road resistance, gearbox ratio span, tyre wear/balancing/contact patch','P0')
];

export const pyq2019Summary={
 paperI:{total:150,active:148,deleted:2},
 paperII:{total:150,active:148,deleted:2},
 note:'Topic tags are analytical classifications of the official question records. They do not reproduce the question text. Frequencies should be computed from active question records only.'
};

pyq2019.push({id:'PYQ-2019-I-092',year:'2019',paper:'I',question:92,topic:'Geography / Census',subtopic:'Deleted question',priority:'P3',status:'deleted',source:officialPyqSources['2019-I']});
