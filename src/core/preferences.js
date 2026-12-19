export function readPreference(e){try{return localStorage.getItem(e)}catch{return null}}export function savePreference(e,t){try{localStorage.setItem(e,t)}catch{}}
