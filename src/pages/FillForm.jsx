import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getDeviceFP } from '../utils/fingerprint';
import { useParams } from 'react-router-dom';
export default function FillForm(){
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState('loading');
  useEffect(()=>{
    axios.get(`${import.meta.env.VITE_API_BASE}/api/forms/${id}`).then(r=>{ setForm(r.data); setStatus('ready'); }).catch(()=>setStatus('notfound'));
  },[]);
  async function handleSubmit(e){
    e.preventDefault();
    setStatus('submitting');
    const device_fp = await getDeviceFP();
    try{
      await axios.post(`${import.meta.env.VITE_API_BASE}/api/responses/${id}`, { answers, device_fp });
      setStatus('submitted');
    }catch(err){
      if (err.response && err.response.status === 409) setStatus('already');
      else setStatus('error');
    }
  }
  if (status === 'loading') return <div>Loading...</div>;
  if (status === 'notfound') return <div>Form not found</div>;
  if (status === 'submitted') return <div>Thank you — response recorded.</div>;
  if (status === 'already') return <div>Already submitted.</div>;
  return (<div><h2>{form?.title}</h2><form onSubmit={handleSubmit}><button type="submit">Submit</button></form>{status === 'error' && <div>Error</div>}</div>);
}