import { useEffect, useState } from 'react';
import { appConfig } from '../../config/app.js';
import './AdminTeam.css';

const emptyForm = { name: '', role: '', bio: '', active: true, imageData: '' };
async function api(path, options = {}) {
  const response = await fetch(`${appConfig.apiBaseUrl}${path}`, { credentials: 'same-origin', ...options, headers: { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...options.headers } });
  const payload = response.status === 204 ? null : await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload?.error || 'Request failed.');
  return payload;
}

export default function AdminTeam() {
  const [authenticated, setAuthenticated] = useState(false);
  const [checking, setChecking] = useState(true);
  const [password, setPassword] = useState('');
  const [team, setTeam] = useState([]);
  const [editing, setEditing] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  async function loadTeam() {
    const data = await api('/team/admin/employees');
    setTeam(data.team || []);
  }
  useEffect(() => {
    api('/team/admin/session')
      .then(async data => {
        if (!data.authenticated) return;
        setAuthenticated(true);
        await loadTeam();
      })
      .catch(error => setNotice(`Could not load team profiles: ${error.message}`))
      .finally(() => setChecking(false));
  }, []);
  async function signIn(event) {
    event.preventDefault(); setBusy(true); setNotice('');
    try { await api('/team/admin/session', { method: 'POST', body: JSON.stringify({ password }) }); setAuthenticated(true); setPassword(''); await loadTeam(); }
    catch (error) { setNotice(error.message); }
    finally { setBusy(false); }
  }
  function editProfile(person) { setEditing(person.id); setForm({ name: person.name, role: person.role, bio: person.bio, active: person.active, imageData: '' }); setNotice(''); }
  function chooseImage(file) {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) { setNotice('Select a JPG, PNG or WebP image up to 5 MB.'); return; }
    const reader = new FileReader(); reader.onload = () => setForm(current => ({ ...current, imageData: String(reader.result) })); reader.readAsDataURL(file);
  }
  async function save(event) {
    event.preventDefault(); setBusy(true); setNotice('');
    try {
      const payload = { name: form.name, role: form.role, bio: form.bio, active: form.active };
      if (form.imageData) payload.imageData = form.imageData;
      await api(editing ? `/team/admin/employees/${editing}` : '/team/admin/employees', { method: editing ? 'PATCH' : 'POST', body: JSON.stringify(payload) });
      setForm(emptyForm); setEditing(''); await loadTeam(); setNotice('Profile saved and visible in the current list. It is now shared by the About and Home pages.');
    } catch (error) { setNotice(error.message); }
    finally { setBusy(false); }
  }
  async function remove(person) {
    if (!window.confirm(`Delete ${person.name}'s profile and uploaded photo?`)) return;
    try { await api(`/team/admin/employees/${person.id}`, { method: 'DELETE' }); await loadTeam(); setNotice('Profile deleted.'); }
    catch (error) { setNotice(error.message); }
  }
  async function signOut() { await api('/team/admin/session', { method: 'DELETE' }).catch(() => {}); setAuthenticated(false); setTeam([]); }
  const editingPhoto = team.find(person => person.id === editing)?.image;
  if (checking) return <main className="admin-team"><p>Checking admin session…</p></main>;
  if (!authenticated) return <main className="admin-team"><section className="admin-login"><span className="admin-eyebrow">VEMSIO / TEAM CONTENT</span><h1>Team profile<br /><em>manager.</em></h1><p>Sign in to update the people carousel shown on About and Home.</p><form onSubmit={signIn}><label>Admin password<input type="password" autoComplete="current-password" value={password} onChange={event => setPassword(event.target.value)} required /></label><button disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button></form>{notice && <p className="admin-notice" role="status">{notice}</p>}</section></main>;
  return <main className="admin-team"><header className="admin-top"><div><span className="admin-eyebrow">VEMSIO / TEAM CONTENT</span><h1>People behind<br /><em>the work.</em></h1></div><button className="admin-signout" onClick={signOut}>Sign out</button></header><div className="admin-columns"><form className="admin-form" onSubmit={save}><div className="admin-form-head"><h2>{editing ? 'Edit profile' : 'Add a profile'}</h2>{editing && <button type="button" className="admin-text-button" onClick={() => { setEditing(''); setForm(emptyForm); }}>Cancel edit</button>}</div><label>Name<input maxLength="100" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} required /></label><label>Role<input maxLength="100" value={form.role} onChange={event => setForm({ ...form, role: event.target.value })} required /></label><label>Short bio<textarea maxLength="700" rows="5" value={form.bio} onChange={event => setForm({ ...form, bio: event.target.value })} required /></label><label>Profile image <small>JPG, PNG or WebP · up to 5 MB</small><input type="file" accept="image/jpeg,image/png,image/webp" onChange={event => chooseImage(event.target.files?.[0])} required={!editing && !form.imageData} /></label>{(form.imageData || editingPhoto) && <div className="admin-preview-wrap"><img className="admin-preview" src={form.imageData || editingPhoto} alt={form.imageData ? "Selected profile preview" : "Current profile image"} /><small>{form.imageData ? "Selected replacement image" : "Current profile image"}</small></div>}<label className="admin-check"><input type="checkbox" checked={form.active} onChange={event => setForm({ ...form, active: event.target.checked })} /> Show this profile on the website</label><button disabled={busy}>{busy ? 'Saving…' : editing ? 'Save profile' : 'Add to carousel'}</button>{notice && <p className="admin-notice" role="status">{notice}</p>}</form><section className="admin-list"><div className="admin-form-head"><h2>Current profiles</h2><div className="admin-list-actions"><button type="button" className="admin-text-button" onClick={() => loadTeam().catch(error => setNotice(error.message))}>Refresh list</button><span>{team.length} total</span></div></div>{team.length ? team.map(person => <article className="admin-person" key={person.id}><img src={person.image} alt="" /><div><strong>{person.name}</strong><span>{person.role} · {person.active ? 'Visible' : 'Hidden'}{person.demo ? ' · Demo profile' : ''}</span></div><div className="admin-person-actions"><button type="button" onClick={() => editProfile(person)}>Edit</button><button type="button" className="admin-delete" onClick={() => remove(person)}>Delete</button></div></article>) : <p>No profiles yet.</p>}<p className="admin-help">Changes are stored in the server team data file. Uploaded photos are saved under the client uploads folder. Demo profiles are illustrative placeholders; replace them with approved employee details.</p></section></div></main>;
}



