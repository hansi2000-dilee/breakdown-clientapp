import React, { useState } from 'react';
import { push, ref, set } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../AuthProvider';


export default function AddReport() {
const { user } = useAuth();
const [title, setTitle] = useState('');
const [description, setDescription] = useState('');
const [error, setError] = useState(null);
const [status, setStatus] = useState('pending');


async function handleSubmit(e) {
e.preventDefault();
setError(null);
try {
const newRef = push(ref(db, 'breakdowns'));
await set(newRef, {
reporterUid: user.uid,
title,
description,
status, // pending by default
technician: null,
createdAt: Date.now()
});
setTitle('');
setDescription('');
alert('Report added');
} catch (err) {
setError(err.message);
}
}


return (
<div className="report-form-container">
  <div className="card">
    <h3>Add Breakdown</h3>
    <form onSubmit={handleSubmit}>
      <label>Title</label>
      <input value={title} onChange={(e) => setTitle(e.target.value)} required />
      <label>Description</label>
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
      <button type="submit">Submit Report</button>
      {error && <div className="error">{error}</div>}
    </form>
  </div>
</div>


);
}