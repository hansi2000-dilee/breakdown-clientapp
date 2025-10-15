import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { ref, onValue } from 'firebase/database';
import { auth, db } from './firebase';


const AuthContext = createContext();


export function useAuth() {
return useContext(AuthContext);
}


export default function AuthProvider({ children }) {
const [user, setUser] = useState(null);
const [profile, setProfile] = useState(null); // user record from database
const [loading, setLoading] = useState(true);


useEffect(() => {
const unsub = onAuthStateChanged(auth, (u) => {
setUser(u);
if (!u) {
setProfile(null);
setLoading(false);
return;
}
// read users/{uid}
const userRef = ref(db, `users/${u.uid}`);
onValue(userRef, (snap) => {
setProfile(snap.exists() ? snap.val() : null);
setLoading(false);
});
});
return () => unsub();
}, []);


const value = { user, profile, loading };
return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}