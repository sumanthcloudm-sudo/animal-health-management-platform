export type Species = 'DOG' | 'CAT' | 'CATTLE' | 'HORSE' | 'SHEEP' | 'GOAT' | 'OTHER';
export interface Animal { id:number; name:string; species:Species; breed?:string; dateOfBirth?:string; ownerName:string; ownerPhone?:string; createdAt:string; }
export type AnimalInput = Omit<Animal,'id'|'createdAt'>;
export interface ClinicalRecord { id:number; animalId:number; animalName:string; visitDate:string; reason:string; clinicalNotes?:string; assessment?:string; carePlan?:string; veterinarian:string; }
export type ClinicalRecordInput = Omit<ClinicalRecord,'id'|'animalName'>;
export interface Vaccination { id:number; animalId:number; animalName:string; vaccineName:string; administeredOn:string; nextDueDate?:string; batchNumber?:string; administeredBy:string; }
export type VaccinationInput = Omit<Vaccination,'id'|'animalName'>;
const API = import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api';
export interface AuthResponse { token:string; username:string; role:string; }
export const authApi={
 login:(username:string,password:string)=>request<AuthResponse>('/auth/login',{method:'POST',body:JSON.stringify({username,password})}),
 register:(username:string,password:string)=>request<AuthResponse>('/auth/register',{method:'POST',body:JSON.stringify({username,password})})
};
async function request<T>(path:string, init?:RequestInit):Promise<T>{
 const token=localStorage.getItem('animal-health-token');
 const response=await fetch(`${API}${path}`,{...init,headers:{'Content-Type':'application/json',...(token?{Authorization:`Bearer ${token}`}:{}),...init?.headers}});

 if(!response.ok){const body=await response.json().catch(()=>({}));const fieldErrors=body.fields?Object.values(body.fields).join(', '):'';throw new Error(body.message||fieldErrors||body.error||'Request failed. Is the API running?');}
 if(response.status===204)return undefined as T;
 return response.json() as Promise<T>;
}
export const animalApi={
 list:(q='')=>request<Animal[]>(`/animals${q?`?q=${encodeURIComponent(q)}`:''}`),
 create:(input:AnimalInput)=>request<Animal>('/animals',{method:'POST',body:JSON.stringify(input)}),
 remove:(id:number)=>request<void>(`/animals/${id}`,{method:'DELETE'})
};
export const clinicalApi={
 list:(animalId?:number)=>request<ClinicalRecord[]>(`/clinical-records${animalId? `?animalId=${animalId}`:''}`),
 create:(input:ClinicalRecordInput)=>request<ClinicalRecord>('/clinical-records',{method:'POST',body:JSON.stringify(input)}),
 remove:(id:number)=>request<void>(`/clinical-records/${id}`,{method:'DELETE'})
};
export const vaccinationApi={
 list:(animalId?:number,upcoming=false)=>request<Vaccination[]>(`/vaccinations?${upcoming?'upcoming=true':animalId?`animalId=${animalId}`:''}`),
 create:(input:VaccinationInput)=>request<Vaccination>('/vaccinations',{method:'POST',body:JSON.stringify(input)})
};
export const dashboardApi={summary:()=>request<{totalAnimals:number;registeredOwners:number}>('/dashboard/summary')};
