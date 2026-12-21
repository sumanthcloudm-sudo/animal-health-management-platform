import { FormEvent, useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Cat, Dog, PawPrint, Plus, Search, ShieldCheck, Syringe, Users, X, ClipboardList, CalendarDays } from 'lucide-react';
import { authApi, animalApi, clinicalApi, vaccinationApi, dashboardApi, type Animal, type AnimalInput, type ClinicalRecord, type ClinicalRecordInput, type Vaccination, type VaccinationInput, type Species } from './api';

type Page = 'overview' | 'animals' | 'animal-profile' | 'clinical' | 'vaccinations';
const species: Species[] = ['DOG','CAT','CATTLE','HORSE','SHEEP','GOAT','OTHER'];
const label=(s:string)=>s[0]+s.slice(1).toLowerCase();
const today=()=>new Date().toISOString().slice(0,10);
const addDays=(days:number)=>{const d=new Date();d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10);};

function Modal({title,close,children}:{title:string;close:()=>void;children:React.ReactNode}){
 return <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}><section className="modal" role="dialog" aria-modal="true"><header><div><small>CAREFIELD WORKSPACE</small><h2>{title}</h2></div><button className="icon-btn" onClick={close} aria-label="Close"><X/></button></header>{children}</section></div>;
}
function PatientForm({save,close}:{save:(x:AnimalInput)=>Promise<void>;close:()=>void}){
 const [data,setData]=useState({name:'',species:'DOG' as Species,breed:'',dateOfBirth:'',ownerName:'',ownerPhone:''});
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 const set=(k:keyof typeof data,v:string)=>setData(p=>({...p,[k]:v}));
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');try{await save({...data,dateOfBirth:data.dateOfBirth||undefined,breed:data.breed||undefined,ownerPhone:data.ownerPhone||undefined});close();}catch(x){setError(x instanceof Error?x.message:'Unable to save');}finally{setBusy(false);}}
 return <Modal title="Register an animal" close={close}><form onSubmit={submit}>
 <label>Animal name<input required value={data.name} onChange={e=>set('name',e.target.value)}/></label>
 <div className="two"><label>Species<select value={data.species} onChange={e=>set('species',e.target.value as Species)}>{species.map(s=><option key={s}>{s}</option>)}</select></label><label>Breed<input value={data.breed} onChange={e=>set('breed',e.target.value)}/></label></div>
 <label>Date of birth<input type="date" max={today()} value={data.dateOfBirth} onChange={e=>set('dateOfBirth',e.target.value)}/></label><hr/><small>OWNER DETAILS</small>
 <label>Owner name<input required value={data.ownerName} onChange={e=>set('ownerName',e.target.value)}/></label><label>Phone<input value={data.ownerPhone} onChange={e=>set('ownerPhone',e.target.value)}/></label>
 {error&&<p className="error">{error}</p>}<footer><button type="button" className="secondary" onClick={close}>Cancel</button><button disabled={busy} className="primary">{busy?'Saving…':'Save patient'}</button></footer></form></Modal>;
}
function ClinicalForm({animals,save,close}:{animals:Animal[];save:(x:ClinicalRecordInput)=>Promise<void>;close:()=>void}){
 const [data,setData]=useState({animalId:'',visitDate:today(),reason:'',clinicalNotes:'',assessment:'',carePlan:'',veterinarian:''});
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 const set=(k:keyof typeof data,v:string)=>setData(p=>({...p,[k]:v}));
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');try{await save({...data,animalId:Number(data.animalId),clinicalNotes:data.clinicalNotes||undefined,assessment:data.assessment||undefined,carePlan:data.carePlan||undefined});close();}catch(x){setError(x instanceof Error?x.message:'Unable to save');}finally{setBusy(false);}}
 return <Modal title="Add clinical visit" close={close}><form onSubmit={submit}>
 <label>Animal patient<select required value={data.animalId} onChange={e=>set('animalId',e.target.value)}><option value="">Select animal</option>{animals.map(a=><option key={a.id} value={a.id}>{a.name} · {label(a.species)}</option>)}</select></label>
 <label>Visit date<input type="date" required value={data.visitDate} onChange={e=>set('visitDate',e.target.value)}/></label>
 <label>Visit reason<input required maxLength={160} value={data.reason} onChange={e=>set('reason',e.target.value)} placeholder="Routine check-up"/></label>
 <label>Clinical notes<textarea rows={3} value={data.clinicalNotes} onChange={e=>set('clinicalNotes',e.target.value)}/></label>
 <label>Assessment<textarea rows={2} value={data.assessment} onChange={e=>set('assessment',e.target.value)}/></label>
 <label>Care plan<textarea rows={2} value={data.carePlan} onChange={e=>set('carePlan',e.target.value)}/></label>
 <label>Veterinarian<input required value={data.veterinarian} onChange={e=>set('veterinarian',e.target.value)}/></label>
 {error&&<p className="error">{error}</p>}<footer><button type="button" className="secondary" onClick={close}>Cancel</button><button disabled={busy||animals.length===0} className="primary">{busy?'Saving…':'Save visit'}</button></footer></form></Modal>;
}
function VaccinationForm({animals,save,close}:{animals:Animal[];save:(x:VaccinationInput)=>Promise<void>;close:()=>void}){
 const [data,setData]=useState({animalId:'',vaccineName:'',administeredOn:today(),nextDueDate:'',batchNumber:'',administeredBy:''});
 const [error,setError]=useState('');const [busy,setBusy]=useState(false);
 const set=(k:keyof typeof data,v:string)=>setData(p=>({...p,[k]:v}));
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');try{await save({...data,animalId:Number(data.animalId),nextDueDate:data.nextDueDate||undefined,batchNumber:data.batchNumber||undefined});close();}catch(x){setError(x instanceof Error?x.message:'Unable to save');}finally{setBusy(false);}}
 return <Modal title="Record vaccination" close={close}><form onSubmit={submit}>
 <label>Animal patient<select required value={data.animalId} onChange={e=>set('animalId',e.target.value)}><option value="">Select animal</option>{animals.map(a=><option key={a.id} value={a.id}>{a.name} · {label(a.species)}</option>)}</select></label>
 <label>Vaccine name<input required value={data.vaccineName} onChange={e=>set('vaccineName',e.target.value)}/></label>
 <div className="two"><label>Administered on<input type="date" required value={data.administeredOn} onChange={e=>set('administeredOn',e.target.value)}/></label><label>Next due date<input type="date" min={data.administeredOn} value={data.nextDueDate} onChange={e=>set('nextDueDate',e.target.value)}/></label></div>
 <label>Batch number<input value={data.batchNumber} onChange={e=>set('batchNumber',e.target.value)}/></label><label>Administered by<input required value={data.administeredBy} onChange={e=>set('administeredBy',e.target.value)}/></label>
 {error&&<p className="error">{error}</p>}<footer><button type="button" className="secondary" onClick={close}>Cancel</button><button disabled={busy||animals.length===0} className="primary">{busy?'Saving…':'Save vaccination'}</button></footer></form></Modal>;
}

function AuthPanel({onLogin}:{onLogin:(token:string)=>void}){
 const [username,setUsername]=useState('');const [password,setPassword]=useState('');
 const [register,setRegister]=useState(false);const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 async function submit(e:FormEvent){e.preventDefault();setBusy(true);setError('');
  try{const result=register?await authApi.register(username,password):await authApi.login(username,password);
   localStorage.setItem('animal-health-token',result.token);localStorage.setItem('animal-health-role',result.role);onLogin(result.token);
  }catch(x){setError(x instanceof Error?x.message:'Authentication failed');}finally{setBusy(false);}
 }
 return <main className="auth-shell"><section className="auth-card"><div className="brand auth-brand"><span><PawPrint/></span><b>carefield<small>ANIMAL HEALTH</small></b></div>
 <small>SECURE PRACTICE WORKSPACE</small><h1>{register?'Create staff account':'Welcome back'}</h1><p>{register?'New registrations receive Staff access.':'Sign in to access animal care records.'}</p>
 <form onSubmit={submit}><label>Username<input required minLength={3} maxLength={80} autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)}/></label>
 <label>Password<input required type="password" minLength={register?12:1} autoComplete={register?'new-password':'current-password'} value={password} onChange={e=>setPassword(e.target.value)}/></label>
 {error&&<p className="error">{error}</p>}<button className="primary" disabled={busy}>{busy?'Please wait…':register?'Create staff account':'Sign in'}</button></form>
 <button className="link-btn auth-toggle" onClick={()=>{setRegister(!register);setError('');}}>{register?'Already registered? Sign in':'New staff member? Create account'}</button>
 <p className="auth-disclaimer">Demo workspace only. Use synthetic records, not real animal-owner or clinical information.</p>
 </section></main>;
}

export default function App(){
 const [token,setToken]=useState(()=>localStorage.getItem('animal-health-token')||'');
 const role=localStorage.getItem('animal-health-role')||'STAFF';
 const canWriteClinical=role==='ADMIN'||role==='VETERINARIAN';
 const isAdmin=role==='ADMIN';
 const [page,setPage]=useState<Page>('overview');
 const [animals,setAnimals]=useState<Animal[]>([]);const [stats,setStats]=useState({totalAnimals:0,registeredOwners:0});
 const [records,setRecords]=useState<ClinicalRecord[]>([]);const [vaccines,setVaccines]=useState<Vaccination[]>([]);
 const [query,setQuery]=useState('');const [selectedAnimalId,setSelectedAnimalId]=useState('ALL');const [selectedProfileId,setSelectedProfileId]=useState<number|null>(null);const [modal,setModal]=useState<'animal'|'clinical'|'vaccination'|null>(null);
 const [error,setError]=useState('');const [loading,setLoading]=useState(true);
 const selectedProfile=animals.find(a=>a.id===selectedProfileId);
  const profileRecords=selectedProfileId===null?[]:records.filter(r=>r.animalId===selectedProfileId).sort((a,b)=>b.visitDate.localeCompare(a.visitDate));
  const profileVaccines=selectedProfileId===null?[]:vaccines.filter(v=>v.animalId===selectedProfileId).sort((a,b)=>b.administeredOn.localeCompare(a.administeredOn));
  const filteredRecords=selectedAnimalId==='ALL'?records:records.filter(r=>String(r.animalId)===selectedAnimalId);
 const filteredVaccines=selectedAnimalId==='ALL'?vaccines:vaccines.filter(v=>String(v.animalId)===selectedAnimalId);
 const overdueVaccines=vaccines.filter(v=>v.nextDueDate&&v.nextDueDate<today());
 const dueSoonVaccines=vaccines.filter(v=>v.nextDueDate&&v.nextDueDate>=today()&&v.nextDueDate<=addDays(30)).sort((a,b)=>(a.nextDueDate||'').localeCompare(b.nextDueDate||''));
 const recentVisits=records.filter(r=>r.visitDate>=addDays(-30)&&r.visitDate<=today());
 const recentClinicalRecords=[...records].sort((a,b)=>b.visitDate.localeCompare(a.visitDate)).slice(0,5);
 async function loadAll(q=''){
  try{setError('');const [a,s,c,v]=await Promise.all([animalApi.list(q),dashboardApi.summary(),clinicalApi.list(),vaccinationApi.list()]);setAnimals(a);setStats(s);setRecords(c);setVaccines(v);}
  catch(e){setError(e instanceof Error?e.message:'Could not connect to API');}
  finally{setLoading(false);}
 }
 useEffect(()=>{
  if(!token)return;
  const timer=window.setTimeout(()=>void loadAll(query),250);
  return()=>window.clearTimeout(timer);
 },[query,token]);
 async function saveAnimal(x:AnimalInput){await animalApi.create(x);await loadAll(query);}
 async function saveClinical(x:ClinicalRecordInput){await clinicalApi.create(x);await loadAll(query);}
 async function saveVaccination(x:VaccinationInput){await vaccinationApi.create(x);await loadAll(query);}
 async function removeAnimal(id:number){if(window.confirm('Delete this patient record?')){await animalApi.remove(id);await loadAll(query);}}
 async function removeClinical(id:number){if(window.confirm('Delete this clinical record?')){await clinicalApi.remove(id);await loadAll(query);}}
 if(!token)return <AuthPanel onLogin={setToken}/>;
 const nav=(p:Page,icon:React.ReactNode,title:string)=><button className={'nav '+(page===p?'active':'')} onClick={()=>setPage(p)}>{icon}{title}</button>;
 return <div className="layout"><aside className="sidebar"><div className="brand"><span><PawPrint/></span><b>carefield<small>ANIMAL HEALTH</small></b></div><p className="nav-label">WORKSPACE</p>
 {nav('overview',<Activity/>,'Overview')}{nav('animals',<PawPrint/>,'Animal patients')}{nav('clinical',<ClipboardList/>,'Clinical records')}{nav('vaccinations',<Syringe/>,'Vaccinations')}
 <div className="side-bottom"><button className="secondary" onClick={()=>{localStorage.removeItem("animal-health-token");localStorage.removeItem("animal-health-role");setToken("");}}>Sign out</button><ShieldCheck/><span><b>Private workspace</b><small>Use synthetic demo data</small></span></div></aside>
 <main><header className="top"><div><small>WORKSPACE / {page.toUpperCase()}</small><h1>{page==='overview'?'Good morning, Doctor':page==='animals'?'Animal patients':page==='animal-profile'?(selectedProfile?.name||'Animal profile'):page==='clinical'?'Clinical records':'Vaccination tracking'} <span>✳</span></h1><p>Manage animal care records in one workspace.</p></div>
 {(page==='clinical'||page==='vaccinations')&&!canWriteClinical?null:<button className="primary" onClick={()=>setModal(page==='clinical'?'clinical':page==='vaccinations'?'vaccination':'animal')}><Plus size={17}/>{page==='clinical'?'Add visit':page==='vaccinations'?'Record vaccination':'Register patient'}</button>}</header>
 <section className="content"><div className="section-title"><div><small>PRACTICE SNAPSHOT</small><h2>{page==='overview'?'Overview':page==='animals'?'Patient directory':page==='animal-profile'?'Animal health profile':page==='clinical'?'Visit history':'Vaccination history'}</h2></div><span>{new Intl.DateTimeFormat('en',{dateStyle:'medium'}).format(new Date())}</span></div>
 {page==='overview'&&<><div className="stats"><article><div>Registered patients <PawPrint/></div><strong>{stats.totalAnimals}</strong><small>Animal profiles</small></article><article><div>Registered owners <Users/></div><strong>{stats.registeredOwners}</strong><small>Unique owners</small></article><article><div>Clinical records <Activity/></div><strong>{records.length}</strong><small>Recorded visits</small></article><article><div>Vaccinations <Syringe/></div><strong>{vaccines.length}</strong><small>Recorded vaccinations</small></article></div>
 <div className="insight-grid"><article className="insight-card"><small>OVERDUE VACCINATIONS</small><strong>{overdueVaccines.length}</strong><p>Past their recorded due date</p></article><article className="insight-card"><small>DUE IN NEXT 30 DAYS</small><strong>{dueSoonVaccines.length}</strong><p>Upcoming preventive-care dates</p></article><article className="insight-card"><small>VISITS IN LAST 30 DAYS</small><strong>{recentVisits.length}</strong><p>Clinical records dated in this period</p></article></div>
 <div className="dashboard-panels"><section className="panel"><div className="panel-head"><div><small>PREVENTIVE CARE</small><h2>Vaccinations due soon</h2></div><button className="link-btn" onClick={()=>setPage('vaccinations')}>View all <ArrowUpRight size={15}/></button></div><div className="table-scroll"><table><thead><tr><th>ANIMAL</th><th>VACCINE</th><th>NEXT DUE</th></tr></thead><tbody>{dueSoonVaccines.slice(0,5).map(v=><tr key={v.id}><td>{v.animalName}</td><td>{v.vaccineName}</td><td>{v.nextDueDate}</td></tr>)}</tbody></table>{dueSoonVaccines.length===0&&<p className="empty">No vaccinations due in the next 30 days.</p>}</div></section><section className="panel"><div className="panel-head"><div><small>RECENT CARE ACTIVITY</small><h2>Latest clinical visits</h2></div><button className="link-btn" onClick={()=>setPage('clinical')}>View all <ArrowUpRight size={15}/></button></div><div className="table-scroll"><table><thead><tr><th>DATE</th><th>ANIMAL</th><th>VISIT REASON</th></tr></thead><tbody>{recentClinicalRecords.map(r=><tr key={r.id}><td>{r.visitDate}</td><td>{r.animalName}</td><td>{r.reason}</td></tr>)}</tbody></table>{recentClinicalRecords.length===0&&<p className="empty">No clinical visits recorded yet.</p>}</div></section></div></>}
 {page==='animals'&&<section className="panel"><div className="panel-head"><div><small>PATIENT DIRECTORY</small><h2>Animal patients</h2></div></div><div className="search"><Search/><input aria-label="Search animals" placeholder="Search animal or owner…" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="table-scroll"><table><thead><tr><th>ANIMAL</th><th>SPECIES</th><th>OWNER</th><th>REGISTERED</th><th></th></tr></thead><tbody>{animals.map(a=><tr key={a.id}><td><div className="animal"><span>{a.species==='CAT'?<Cat/>:<Dog/>}</span><b>{a.name}<small>{a.breed||'Breed not specified'}</small></b></div></td><td>{label(a.species)}</td><td>{a.ownerName}</td><td>{a.createdAt?new Date(a.createdAt).toLocaleDateString():'—'}</td><td><div className="row-actions"><button className="link-btn" onClick={()=>{setSelectedProfileId(a.id);setPage('animal-profile');}}>View profile <ArrowUpRight size={14}/></button>{isAdmin&&<button className="icon-btn" aria-label={'Delete '+a.name} onClick={()=>void removeAnimal(a.id)}><X size={16}/></button>}</div></td></tr>)}</tbody></table>{!loading&&animals.length===0&&<p className="empty">No animal records found. Register your first patient.</p>}</div></section>}
 {page==='animal-profile'&&<section className="profile-page">{selectedProfile?<><div className="profile-heading"><button className="secondary" onClick={()=>setPage('animals')}>← Back to patients</button><div className="profile-identity"><span className="profile-avatar">{selectedProfile.species==='CAT'?<Cat/>:<Dog/>}</span><div><small>ANIMAL PATIENT · #{selectedProfile.id}</small><h2>{selectedProfile.name}</h2><p>{label(selectedProfile.species)}{selectedProfile.breed?' · '+selectedProfile.breed:''}</p></div></div><div className="profile-facts"><article><small>OWNER</small><b>{selectedProfile.ownerName}</b></article><article><small>OWNER PHONE</small><b>{selectedProfile.ownerPhone||'Not provided'}</b></article><article><small>DATE OF BIRTH</small><b>{selectedProfile.dateOfBirth||'Not provided'}</b></article><article><small>REGISTERED</small><b>{selectedProfile.createdAt?new Date(selectedProfile.createdAt).toLocaleDateString():'—'}</b></article></div></div><div className="profile-columns"><section className="panel"><div className="panel-head"><div><small>MEDICAL TIMELINE</small><h2>Clinical history</h2></div><span className="count-pill">{profileRecords.length}</span></div>{profileRecords.length?profileRecords.map(r=><article className="history-card" key={r.id}><div className="history-meta"><b>{r.reason}</b><time>{r.visitDate}</time></div><p className="history-by">Veterinarian: {r.veterinarian}</p>{r.clinicalNotes&&<p><b>Clinical notes</b><br/>{r.clinicalNotes}</p>}{r.assessment&&<p><b>Assessment</b><br/>{r.assessment}</p>}{r.carePlan&&<p><b>Care plan</b><br/>{r.carePlan}</p>}</article>):<p className="empty">No clinical history recorded for this animal.</p>}</section><section className="panel"><div className="panel-head"><div><small>PREVENTIVE CARE</small><h2>Vaccination history</h2></div><span className="count-pill">{profileVaccines.length}</span></div>{profileVaccines.length?profileVaccines.map(v=><article className="history-card vaccine-card" key={v.id}><div className="history-meta"><b><Syringe size={15}/>{v.vaccineName}</b><time>{v.administeredOn}</time></div><p>Next due: <strong>{v.nextDueDate||'Not set'}</strong></p><p>Administered by: {v.administeredBy}</p>{v.batchNumber&&<p>Batch: {v.batchNumber}</p>}</article>):<p className="empty">No vaccination history recorded for this animal.</p>}</section></div></>:<section className="panel"><p className="empty">Select an animal from the patient directory to view its profile.</p><button className="secondary" onClick={()=>setPage('animals')}>Back to patients</button></section>}</section>}
 {page==='clinical'&&<section className="panel"><div className="panel-head"><div><small>CLINICAL HISTORY</small><h2>Veterinary visits</h2></div><label className="history-filter">Animal <select aria-label="Filter clinical records by animal" value={selectedAnimalId} onChange={e=>setSelectedAnimalId(e.target.value)}><option value="ALL">All animals</option>{animals.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label></div><div className="table-scroll"><table><thead><tr><th>VISIT DATE</th><th>ANIMAL</th><th>REASON</th><th>VETERINARIAN</th><th></th></tr></thead><tbody>{filteredRecords.map(r=><tr key={r.id}><td>{r.visitDate}</td><td>{r.animalName}</td><td>{r.reason}</td><td>{r.veterinarian}</td><td>{isAdmin&&<button className="icon-btn" aria-label="Delete clinical record" onClick={()=>void removeClinical(r.id)}><X size={16}/></button>}</td></tr>)}</tbody></table>{!loading&&filteredRecords.length===0&&<p className="empty"><ClipboardList/>{selectedAnimalId==="ALL"?"No clinical visits recorded yet.":"No clinical visits found for this animal."}</p>}</div></section>}
 {page==='vaccinations'&&<section className="panel"><div className="panel-head"><div><small>PREVENTIVE CARE</small><h2>Vaccination history</h2></div><label className="history-filter">Animal <select aria-label="Filter vaccinations by animal" value={selectedAnimalId} onChange={e=>setSelectedAnimalId(e.target.value)}><option value="ALL">All animals</option>{animals.map(a=><option key={a.id} value={a.id}>{a.name}</option>)}</select></label></div><div className="table-scroll"><table><thead><tr><th>ANIMAL</th><th>VACCINE</th><th>ADMINISTERED</th><th>NEXT DUE</th><th>ADMINISTERED BY</th></tr></thead><tbody>{filteredVaccines.map(v=><tr key={v.id}><td>{v.animalName}</td><td>{v.vaccineName}</td><td>{v.administeredOn}</td><td>{v.nextDueDate||'Not set'}</td><td>{v.administeredBy}</td></tr>)}</tbody></table>{!loading&&filteredVaccines.length===0&&<p className="empty"><Syringe/>{selectedAnimalId==="ALL"?"No vaccinations recorded yet.":"No vaccinations found for this animal."}</p>}</div></section>}
 {error&&<p className="error">{error}</p>}{loading&&<p className="empty">Loading workspace data…</p>}
 <div className="note"><ShieldCheck/><span><b>Responsible record keeping</b><small>Use synthetic demo information only. This portfolio application does not provide veterinary diagnosis or treatment recommendations.</small></span></div><div className="page-foot">CAREFIELD · INDEPENDENT PORTFOLIO PROJECT · NOT AFFILIATED WITH ZOETIS</div>
 </section></main>
 {modal==='animal'&&<PatientForm save={saveAnimal} close={()=>setModal(null)}/>}
 {modal==='clinical'&&<ClinicalForm animals={animals} save={saveClinical} close={()=>setModal(null)}/>}
 {modal==='vaccination'&&<VaccinationForm animals={animals} save={saveVaccination} close={()=>setModal(null)}/>}
 </div>;
}
