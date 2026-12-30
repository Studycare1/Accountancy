import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js';
import { getFirestore, collection, addDoc, getDocs, query, where, doc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyCjg_Dt86mKEgP5k1gVIKjMCw5BkxJLgf8",
  authDomain: "visitors-26ec7.firebaseapp.com",
  projectId: "visitors-26ec7",
  storageBucket: "visitors-26ec7.firebasestorage.app",
  messagingSenderId: "50480298775",
  appId: "1:50480298775:web:bca72131c17aa19b2d9552",
  measurementId: "G-NC7N8GLH4B"
};

const app = getApps().find(a => a.name === 'visitors26ec7') ? getApp('visitors26ec7') : initializeApp(firebaseConfig, 'visitors26ec7');
const db = getFirestore(app);

async function getDeviceInfo() {
  const ua = navigator.userAgent;
  let model = 'Unknown Device', os = 'Unknown OS', browser = 'Unknown Browser';
  let m = ua.match(/Android[^;]*;\s*([^;)]+?)(?:\s+Build|\))/i);
  if (m && m[1]) model = m[1].trim();
  try {
    if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
      const d = await navigator.userAgentData.getHighEntropyValues(['model', 'platform', 'platformVersion']);
      if (d.model && d.model.trim() !== '') model = d.model.trim();
      if (d.platform) os = d.platform + (d.platformVersion ? ' ' + d.platformVersion : '');
    }
  } catch (e) {}
  if (model === 'Unknown Device') {
    if (/iPhone/.test(ua)) model = 'iPhone';
    else if (/iPad/.test(ua)) model = 'iPad';
    else if (/Windows NT 10/.test(ua)) model = 'Windows 10/11 PC';
    else if (/Macintosh/.test(ua)) model = 'Mac';
    else if (/Linux/.test(ua) && !/Android/.test(ua)) model = 'Linux PC';
  }
  if (os === 'Unknown OS') {
    if (/Android\s*([\d.]+)/i.test(ua)) os = 'Android ' + ua.match(/Android\s*([\d.]+)/i)[1];
    else if (/iPhone OS/.test(ua)) os = 'iOS';
    else if (/Windows NT 10/.test(ua)) os = 'Windows 10/11';
    else if (/Linux/.test(ua)) os = 'Linux';
  }
  if (/Edg\//.test(ua)) browser = 'Edge';
  else if (/Chrome\//.test(ua) && !/Edg/.test(ua)) browser = 'Chrome';
  else if (/Firefox\//.test(ua)) browser = 'Firefox';
  else if (/Safari\//.test(ua) && !/Chrome/.test(ua)) browser = 'Safari';
  return { model, os, browser, platform: navigator.platform || '-', screen: screen.width + 'x' + screen.height, language: navigator.language || '-', timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || '-' };
}

window.SC = {
  db, collection, addDoc, getDocs, query, where, doc, setDoc, serverTimestamp, getDeviceInfo,
  site: document.documentElement.dataset.site || 'unknown',
  async logVisit() {
    let vid = localStorage.getItem('sc_vid');
    if (!vid) {
      vid = crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2);
      localStorage.setItem('sc_vid', vid);
    }
    const info = await getDeviceInfo();
    const name = localStorage.getItem('sc_user_name') || 'Anonymous';
    // Har page load par count badhane ke liye sessionStorage ki jagah direct addDoc
    await addDoc(collection(db, 'visits'), {
      site: this.site, page: location.pathname, visitor_id: vid, user_name: name,
      model: info.model, os: info.os, browser: info.browser, device_info: info, created_at: serverTimestamp()
    });
  },
  async logUser(name) {
    let vid = localStorage.getItem('sc_vid');
    if (!vid) { vid = crypto.randomUUID ? crypto.randomUUID() : Date.now() + '-' + Math.random().toString(36).slice(2); localStorage.setItem('sc_vid', vid); }
    const info = await getDeviceInfo();
    localStorage.setItem('sc_user_name', name);
    await setDoc(doc(db, 'users', vid), { site: this.site, visitor_id: vid, name, model: info.model, device_info: info, updated_at: serverTimestamp() }, { merge: true });
  },
  async logTest(data) {
    const vid = localStorage.getItem('sc_vid') || 'unknown';
    const info = await getDeviceInfo();
    await addDoc(collection(db, 'tests'), {
      site: this.site, visitor_id: vid, name: data.name || localStorage.getItem('sc_user_name') || 'Anonymous',
      chapter: data.chapter, score: data.score, total: data.total, pct: data.pct,
      model: info.model, os: info.os, browser: info.browser, device_info: info, created_at: serverTimestamp()
    });
  },
  async getVisitors() {
    const snap = await getDocs(query(collection(db, 'visits'), where('site', '==', this.site)));
    const arr = []; snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    return arr.sort((a,b) => (b.created_at?.toMillis?.() || 0) - (a.created_at?.toMillis?.() || 0));
  },
  async getTests() {
    const snap = await getDocs(query(collection(db, 'tests'), where('site', '==', this.site)));
    const arr = []; snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    return arr.sort((a,b) => (b.created_at?.toMillis?.() || 0) - (a.created_at?.toMillis?.() || 0));
  },
  async getUsers() {
    const snap = await getDocs(query(collection(db, 'users'), where('site', '==', this.site)));
    const arr = []; snap.forEach(d => arr.push({ id: d.id, ...d.data() }));
    return arr;
  }
};
