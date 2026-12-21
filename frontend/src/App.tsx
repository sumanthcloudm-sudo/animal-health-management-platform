import { useEffect, useState } from 'react';
import { Activity, ArrowUpRight, Cat, Dog, PawPrint, Plus, Search, ShieldCheck, Syringe, Users, X } from 'lucide-react';
import { animalApi, dashboardApi, type Animal, type AnimalInput, type Species } from './api';

const species: Species[] = ['DOG','CAT','CATTLE','HORSE','SHEEP','GOAT','OTHER'];
const label = (s:string) => s[0] + s.slice(1).toLowerCase();

function PatientForm({save,close}:{save:(x:AnimalInput)=>Promise<void>;close:()=>void}) {
  const [data,setData]=useState({name:'',species:'DOG' as Species,breed:'',dateOfBirth:'',ownerName:'',ownerPhone:''});
  const [error,setError]=useState(''); const [busy,setBusy]=useState(false);
  const set=(k:keyof typeof data,v:string)=>setData(p=>({...p,[k]:v}));
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError('');try{await save({...data,dateOfBirth:data.dateOfBirth||undefined,breed:data.breed||undefined,ownerPhone:data.ownerPhone||undefined});close();}catch(x){setError(x instanceof Error?x.message:'Unable to save');}finally{setBusy(false);}}
  return <div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)close();}}><section className="modal" role="dialog" aria-modal="true"><header><div><small>NEW PATIENT</small><h2>Register an animal</h2></div><button className="icon-btn" onClick={close}><X/></button></header><form onSubmit={submit}>
    <label>Animal name<input required value={data.name} onChange={e=>set('name',e.target.value)} placeholder="e.g. Luna"/></label>
    <div className="two"><label>Species<select value={data.species} onChange={e=>set('species',e.target.value)}>{species.map(s=><option key={s}>{s}</option>)}</select></label><label>Breed<input value={data.breed} onChange={e=>set('breed',e.target.value)} placeholder="Breed"/></label></div>
    <label>Date of birth<input type="date" max={new Date().toISOString().slice(0,10)} value={data.dateOfBirth} onChange={e=>set('dateOfBirth',e.target.value)}/></label>
    <hr/><small>OWNER DETAILS</small><label>Owner name<input required value={data.ownerName} onChange={e=>set('ownerName',e.target.value)} placeholder="Full name"/></label>
    <label>Phone<input value={data.ownerPhone} onChange={e=>set('ownerPhone',e.target.value)} placeholder="Optional"/></label>
    {error&&<p className="error">{error}</p>}<footer><button type="button" className="secondary" onClick={close}>Cancel</button><button disabled={busy} className="primary">{busy?'Saving…':'Save patient'} <ArrowUpRight size={16}/></button></footer>
  </form></section></div>;
}

export default function App(){
 const [rows,setRows]=useState<Animal[]>([]); const [stats,setStats]=useState({totalAnimals:0,registeredOwners:0});
 const [query,setQuery]=useState(''); const [modal,setModal]=useState(false); const [error,setError]=useState(''); const [loading,setLoading]=useState(true);
 async function load(q=''){try{setError('');const [a,s]=await Promise.all([animalApi.list(q),dashboardApi.summary()]);setRows(a);setStats(s);}catch(e){setError(e instanceof Error?e.message:'Could not connect to API');}finally{setLoading(false);}}
 useEffect(()=>{void load();},[]);
 useEffect(()=>{const t=setTimeout(()=>void load(query),250);return()=>clearTimeout(t);},[query]);
 async function save(input:AnimalInput){await animalApi.create(input);await load(query);}
 async function remove(id:number){if(window.confirm('Delete this patient record?')){await animalApi.remove(id);await load(query);}}
 return <div className="layout"><aside className="sidebar"><div className="brand"><span><PawPrint/></span><b>carefield<small>ANIMAL HEALTH</small></b></div><p className="nav-label">WORKSPACE</p><div className="nav active"><Activity/> Overview</div><div className="nav"><PawPrint/> Animal patients</div><div className="nav"><Syringe/> Preventive care</div><div className="nav"><Users/> Owners</div><div className="side-bottom"><ShieldCheck/> <span><b>Private workspace</b><small>Use synthetic demo data</small></span></div></aside>
 <main><header className="top"><div><small>WORKSPACE / OVERVIEW</small><h1>Good morning, Doctor <span>✳</span></h1><p>Your animal care workspace at a glance.</p></div><button className="primary" onClick={()=>setModal(true)}><Plus size={17}/> Register patient</button></header>
 <section className="content"><div className="section-title"><div><small>PRACTICE SNAPSHOT</small><h2>Overview</h2></div><span>{new Intl.DateTimeFormat('en',{dateStyle:'medium'}).format(new Date())}</span></div>
 <div className="stats"><article><div>Registered patients <PawPrint/></div><strong>{stats.totalAnimals}</strong><small>Animal profiles</small></article><article><div>Registered owners <Users/></div><strong>{stats.registeredOwners}</strong><small>Unique owners</small></article><article><div>Clinical records <Activity/></div><strong>Coming soon</strong><small>Next development module</small></article><article><div>Preventive care <Syringe/></div><strong>Coming soon</strong><small>Vaccination module roadmap</small></article></div>
 <section className="panel"><div className="panel-head"><div><small>PATIENT DIRECTORY</small><h2>Animal patients</h2></div><button className="link-btn" onClick={()=>setModal(true)}>Add patient <ArrowUpRight size={15}/></button></div><div className="search"><Search/><input aria-label="Search animals" placeholder="Search animal or owner…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
 {error&&<p className="error">{error}</p>}{loading?<p className="empty">Loading patient records…</p>:rows.length===0?<div className="empty"><PawPrint size={30}/><b>No animal records yet</b><span>Register your first patient to begin.</span><button className="secondary" onClick={()=>setModal(true)}>Add patient</button></div>:<div className="table-scroll"><table><thead><tr><th>ANIMAL</th><th>SPECIES</th><th>OWNER</th><th>REGISTERED</th><th></th></tr></thead><tbody>{rows.map(a=><tr key={a.id}><td><div className="animal"><span>{a.species==='CAT'?<Cat/>:<Dog/>}</span><b>{a.name}<small>{a.breed||'Breed not specified'}</small></b></div></td><td>{label(a.species)}</td><td>{a.ownerName}</td><td>{a.createdAt?new Date(a.createdAt).toLocaleDateString():'—'}</td><td><button className="icon-btn" aria-label={'Delete '+a.name} onClick={()=>void remove(a.id)}><X size={16}/></button></td></tr>)}</tbody></table></div>}</section>
 <div className="note"><ShieldCheck/><span><b>Responsible record keeping</b><small>This demo uses synthetic information. It does not provide veterinary diagnosis or treatment recommendations.</small></span></div><footer className="page-foot">CAREFIELD · INDEPENDENT PORTFOLIO PROJECT · NOT AFFILIATED WITH ZOETIS</footer>
 </section></main>{modal&&<PatientForm save={save} close={()=>setModal(false)}/>}</div>;
}