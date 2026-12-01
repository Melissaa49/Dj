import { agendaEvents, availability } from '~/data/agenda'
import { publicExperiences } from '~/data/experiences'
export function useStudioContent(){
  return useFetch('/api/studio',{key:'studio-public',default:()=>({events:agendaEvents.filter(e=>!e.preview&&e.visibility==='public'),stories:publicExperiences,dates:availability})})
}
