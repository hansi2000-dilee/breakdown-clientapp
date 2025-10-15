import React, { useEffect, useState } from 'react';
import { ref, onValue, query, orderByChild } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../AuthProvider';


export default function ReportsList() {
const { user } = useAuth();
const [reports, setReports] = useState([]);
const [filter, setFilter] = useState('all');


useEffect(() => {
if (!user) return;
const breakdownsRef = ref(db, 'breakdowns');
// Listen to all breakdowns and then filter client-side by reporterUid
const unsub = onValue(breakdownsRef, (snap) => {
const data = snap.val() || {};
const arr = Object.keys(data).map((k) => ({ id: k, ...data[k] }));
// only reporter's reports
const mine = arr.filter((r) => r.reporterUid === user.uid);
setReports(mine.sort((a,b) => (b.createdAt || 0) - (a.createdAt || 0)));
});


return () => unsub();
}, [user]);


const shown = reports.filter(r => filter === 'all' ? true : r.status === filter);


return (
<div>
<div style={{marginBottom:10}}>
<label>Filter: </label>
<select value={filter} onChange={(e) => setFilter(e.target.value)}>
<option value="all">All</option>
<option value="pending">Pending</option>
<option value="approved">Approved</option>
</select>
</div>


{shown.length === 0 ? <div>No reports</div> : (
<ul className="reports">
  {shown.map(r => (
    <li key={r.id} className="report-item">
      <strong>{r.title}</strong> — <em>{r.status}</em>
      <div>{new Date(r.createdAt).toLocaleString()}</div>
      <div>{r.description}</div>
    </li>
  ))}
</ul>

)}
</div>
);
}