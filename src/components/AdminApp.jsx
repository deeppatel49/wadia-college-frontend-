'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  FileText,
  Image,
  LayoutDashboard,
  LogOut,
  Mail,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';

const TOKEN_KEY = 'zfwadia_admin_token';
const resources = [
  { id: 'notices', label: 'Notices', icon: Bell, fields: [['title', 'Notice title', 'text', true], ['summary', 'Short description', 'textarea'], ['category', 'Notice type', 'select', false, ['student_update', 'latest_update', 'exam', 'live_notice', 'scholarship']], ['notice_date', 'Notice date', 'date'], ['attachment_url', 'Attachment PDF / link', 'file'], ['external_url', 'External link', 'url']] },
  { id: 'hero-slides', label: 'Homepage banners', icon: Image, fields: [['title', 'Headline', 'text', true], ['subtitle', 'Supporting text', 'textarea'], ['badge_text', 'Eyebrow', 'text'], ['image_url', 'Banner image', 'file'], ['cta_label', 'Button label', 'text'], ['cta_url', 'Button link', 'text']] },
  { id: 'page-sections', label: 'Pages & messages', icon: FileText, fields: [['slug', 'Section ID', 'text', true], ['module', 'Website section', 'text', true], ['title', 'Heading', 'text', true], ['subtitle', 'Subheading', 'text'], ['content_html', 'Description', 'textarea'], ['image_url', 'Section image', 'file'], ['attachment_url', 'Document link', 'file']] },
  { id: 'documents', label: 'Documents & PDFs', icon: FileText, fields: [['title', 'Document title', 'text', true], ['module', 'Website section', 'text', true], ['sub_category', 'Document type', 'text'], ['academic_year', 'Academic year', 'text'], ['description', 'Short description', 'textarea'], ['file_url', 'PDF document', 'file'], ['cover_image_url', 'Cover image', 'file']] },
  { id: 'staff', label: 'Staff profiles', icon: Users, fields: [['name', 'Full name', 'text', true], ['staff_type', 'Staff type', 'select', true, ['teaching', 'non_teaching']], ['category', 'Appointment category', 'select', true, ['GIA', 'SFI', 'ADHOC', 'VISITING', 'NON_TEACHING']], ['designation', 'Designation', 'text'], ['department', 'Department', 'text', true], ['qualification', 'Qualifications', 'text'], ['experience_years', 'Total experience', 'text'], ['experience_type', 'Experience basis', 'text'], ['books_published', 'Books published', 'number'], ['research_papers', 'Research papers', 'number'], ['phd_guideship', 'Ph.D. guideship (true/false)', 'text'], ['phd_students_count', 'Ph.D. students', 'number'], ['email', 'Email', 'email'], ['photo_url', 'Profile image', 'file'], ['bio', 'Profile summary', 'textarea']] },
  { id: 'courses', label: 'Courses', icon: BookOpen, fields: [['name', 'Course name', 'text', true], ['short_name', 'Short name', 'text'], ['level', 'Course level', 'text'], ['stream', 'Stream', 'text'], ['duration', 'Duration', 'text'], ['eligibility', 'Eligibility', 'textarea'], ['description', 'Description', 'textarea'], ['syllabus_pdf_url', 'Syllabus PDF', 'file']] },
  { id: 'fee-structures', label: 'Fee structures', icon: FileText, fields: [['course_name', 'Course name', 'text', true], ['academic_year', 'Academic year', 'text', true], ['category', 'Category (GIA/SFI)', 'text'], ['semester_or_year', 'Semester / year', 'text'], ['total_fee', 'Total fee', 'text', true], ['notes', 'Notes', 'textarea'], ['pdf_url', 'Fee document', 'file']] },
  { id: 'committees', label: 'Cells & committees', icon: ShieldCheck, fields: [['name', 'Committee name', 'text', true], ['slug', 'Section ID', 'text', true], ['category', 'Committee type', 'text'], ['coordinator_name', 'Coordinator', 'text'], ['coordinator_email', 'Coordinator email', 'email'], ['objectives', 'Purpose & objectives', 'textarea'], ['report_pdf_url', 'Report document', 'file']] },
  { id: 'gallery', label: 'Gallery & campus', icon: Image, fields: [['title', 'Photo / video title', 'text', true], ['caption', 'Caption', 'textarea'], ['media_type', 'Media type', 'select', true, ['photo', 'reel', 'video']], ['category', 'Gallery category', 'text'], ['media_url', 'Image or video', 'file'], ['thumbnail_url', 'Thumbnail', 'file'], ['event_date', 'Event date', 'date']] },
  { id: 'achievements', label: 'Achievements', icon: BarChart3, fields: [['title', 'Achievement', 'text', true], ['category', 'Achievement type', 'select', true, ['Exam', 'Competition', 'Youth Festival', 'Sports']], ['student_name', 'Student / team', 'text'], ['department', 'Department', 'text'], ['academic_year', 'Academic year', 'text'], ['award_rank', 'Award / rank', 'text'], ['description', 'Description', 'textarea'], ['image_url', 'Photo', 'file']] },
  { id: 'recruitments', label: 'Recruitment', icon: Users, fields: [['post_title', 'Position title', 'text', true], ['post_type', 'Post type', 'select', true, ['Junior Clerk', 'Senior Clerk']], ['publish_date', 'Publish date', 'date'], ['last_date', 'Closing date', 'date'], ['qualification', 'Qualifications', 'textarea'], ['description', 'Details', 'textarea'], ['notification_pdf_url', 'Recruitment notice', 'file'], ['apply_url', 'Application link', 'url']] },
  { id: 'statistics', label: 'Homepage highlights', icon: BarChart3, fields: [['label', 'Highlight label', 'text', true], ['value', 'Highlight value', 'text', true], ['sublabel', 'Supporting text', 'text'], ['icon', 'Icon name', 'text']] },
  { id: 'navigation', label: 'Navigation menu', icon: LayoutDashboard, fields: [['label', 'Menu label', 'text', true], ['url', 'Link / section', 'text', true], ['parent_id', 'Parent item ID (optional)', 'text'], ['target', 'Open in', 'select', false, ['_self', '_blank']]] },
  { id: 'library-arrivals', label: 'Library new arrivals', icon: BookOpen, fields: [['title', 'Book title', 'text', true], ['author', 'Author', 'text'], ['publisher', 'Publisher', 'text'], ['subject_department', 'Subject / department', 'text'], ['isbn', 'ISBN', 'text'], ['arrival_date', 'Arrival date', 'date']] },
  { id: 'seminars', label: 'Seminars & events', icon: Users, fields: [['title', 'Event title', 'text', true], ['event_type', 'Event type', 'text'], ['speaker_name', 'Speaker', 'text'], ['department', 'Department', 'text'], ['event_date', 'Event date', 'date'], ['venue', 'Venue', 'text'], ['description', 'Description', 'textarea'], ['image_url', 'Event image', 'file'], ['reel_url', 'Reel link', 'url'], ['report_pdf_url', 'Event report', 'file']] },
];

const contentKeys = ['college_info', 'contact_info'];
const settingsLists = [
  { key: 'social_links', title: 'Social media', fields: [['platform', 'Platform'], ['url', 'Profile URL'], ['handle', 'Account handle']] },
  { key: 'feedback_links', title: 'Feedback forms', fields: [['title', 'Form title'], ['audience', 'Audience'], ['google_form_url', 'Google Form URL'], ['button_label', 'Button label']] },
  { key: 'vnsgu_links', title: 'Important VNSGU links', fields: [['title', 'Link title'], ['url', 'Website URL'], ['description', 'Short description']] },
];

async function request(path, { method = 'GET', body, token, file } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body && !file) headers['Content-Type'] = 'application/json';
  const response = await fetch(path, {
    method,
    headers,
    body: file ? file : body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed (${response.status}).`);
  return data;
}

function SettingsListEditor({ title, fields, value = [], onChange }) {
  const rows = Array.isArray(value) ? value : [];
  return (
    <div className="settings-card">
      <div className="settings-list-heading"><div><h3>{title}</h3><p>Update links shown on the public website.</p></div><button type="button" onClick={() => onChange([...rows, Object.fromEntries(fields.map(([key]) => [key, '']))])}><Plus size={14} /> Add link</button></div>
      <div className="settings-list-items">{rows.map((row, index) => <div className="settings-list-item" key={`${row.id || row.platform || row.title || index}-${index}`}><div className="settings-list-fields">{fields.map(([key, label]) => <label key={key}>{label}<input value={row[key] || ''} onChange={(event) => onChange(rows.map((item, rowIndex) => rowIndex === index ? { ...item, [key]: event.target.value } : item))} /></label>)}</div><button type="button" className="settings-remove" onClick={() => onChange(rows.filter((_, rowIndex) => rowIndex !== index))} aria-label={`Remove ${title} link`}><Trash2 size={15} /></button></div>)}</div>
      {!rows.length && <p className="settings-list-empty">No links added yet.</p>}
    </div>
  );
}

function makeDefaultForm(resource) {
  return Object.fromEntries(resource.fields.map(([key]) => [key, '']));
}

function AdminApp() {
  const [token, setToken] = useState('');
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [loginBusy, setLoginBusy] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [selected, setSelected] = useState('overview');
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState({});
  const [settings, setSettings] = useState({});
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [published, setPublished] = useState(true);
  const [settingsForm, setSettingsForm] = useState({});

  const resource = useMemo(() => resources.find((item) => item.id === selected), [selected]);

  useEffect(() => {
    const saved = window.localStorage.getItem(TOKEN_KEY) || '';
    setToken(saved);
    if (!saved) {
      setChecking(false);
      return;
    }
    request('/api/auth/me', { token: saved })
      .then((result) => setUser(result.user))
      .catch(() => {
        window.localStorage.removeItem(TOKEN_KEY);
        setToken('');
      })
      .finally(() => setChecking(false));
  }, []);

  const loadOverview = useCallback(async () => {
    if (!token) return;
    setBusy(true);
    try {
      const [stats, settingsResult] = await Promise.all([
        request('/api/cms/dashboard-stats', { token }),
        request('/api/cms/settings', { token }),
      ]);
      setCounts(stats.counts || {});
      setSettings(settingsResult.settings || {});
      const initial = {};
      contentKeys.forEach((key) => { initial[key] = settingsResult.settings?.[key] || {}; });
      settingsLists.forEach(({ key }) => { initial[key] = settingsResult.settings?.[key] || []; });
      setSettingsForm(initial);
      setError('');
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setBusy(false);
    }
  }, [token]);

  const loadItems = useCallback(async () => {
    if (!token || !resource) return;
    setBusy(true);
    try {
      const response = await request(`/api/cms/${resource.id}`, { token });
      setItems(response.items || []);
      setError('');
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setBusy(false);
    }
  }, [resource, token]);

  useEffect(() => {
    if (user && selected === 'overview') loadOverview();
    else if (user && resource) loadItems();
  }, [user, selected, resource, loadItems, loadOverview]);

  async function handleLogin(event) {
    event.preventDefault();
    setLoginBusy(true);
    setError('');
    try {
      const result = await request('/api/auth/login', { method: 'POST', body: { email, password } });
      window.localStorage.setItem(TOKEN_KEY, result.token);
      setToken(result.token);
      setUser(result.user);
      setPassword('');
    } catch (loginError) {
      setError(loginError.message);
    } finally {
      setLoginBusy(false);
    }
  }

  function signOut() {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken('');
    setUser(null);
    setSelected('overview');
  }

  function startCreate() {
    setEditing(null);
    setForm(makeDefaultForm(resource));
    setPublished(true);
    setModal(true);
  }

  function startEdit(item) {
    setEditing(item);
    setForm(Object.fromEntries(resource.fields.map(([key]) => [key, item[key] ?? ''])));
    setPublished(item.is_published !== false);
    setModal(true);
  }

  async function uploadAsset(file) {
    const data = new FormData();
    data.append('file', file);
    const response = await fetch('/api/upload', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: data });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || 'File upload failed.');
    return result.url;
  }

  async function saveItem(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const values = { ...form, is_published: published };
      for (const [key, value] of Object.entries(values)) {
        if (value === '' || value === null || value === undefined) delete values[key];
      }
      const formElement = event.currentTarget;
      for (const [key, value] of Object.entries(form)) {
        const fileInput = formElement.elements.namedItem(`upload_${key}`);
        const file = fileInput?.files?.[0];
        if (file) values[key] = await uploadAsset(file);
        else if (value !== '' && !key.endsWith('_url') && key !== 'image_url') values[key] = value;
      }
      const path = editing ? `/api/cms/${resource.id}/${editing.id}` : `/api/cms/${resource.id}`;
      await request(path, { method: editing ? 'PUT' : 'POST', body: values, token });
      setModal(false);
      await loadItems();
      await loadOverview();
    } catch (saveError) {
      setError(saveError.message);
      setBusy(false);
    }
  }

  async function removeItem(item) {
    if (!window.confirm(`Delete “${item.title || item.name || item.post_title || 'this item'}”? This cannot be undone.`)) return;
    setBusy(true);
    try {
      await request(`/api/cms/${resource.id}/${item.id}`, { method: 'DELETE', token });
      await loadItems();
      await loadOverview();
    } catch (removeError) {
      setError(removeError.message);
      setBusy(false);
    }
  }

  async function saveSettings(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await request('/api/cms/settings', { method: 'PUT', body: settingsForm, token });
      setSettings((current) => ({ ...current, ...settingsForm }));
    } catch (settingsError) {
      setError(settingsError.message);
    } finally {
      setBusy(false);
    }
  }

  const filteredItems = items.filter((item) => JSON.stringify(item).toLowerCase().includes(query.toLowerCase()));

  if (checking) return <div className="admin-loading"><span className="admin-spinner" />Checking admin session…</div>;

  if (!user) {
    return (
      <main className="admin-login-page">
        <a className="admin-return" href="/"><ArrowLeft size={15} /> Back to college website</a>
        <div className="admin-login-card">
          <div className="login-crest"><ShieldCheck size={25} /></div>
          <span className="admin-overline">VIDYAMANDIR SOCIETY</span>
          <h1>Welcome back.</h1>
          <p>Sign in to manage college website content.</p>
          <form onSubmit={handleLogin}>
            <label>Email address<input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
            <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
            {error && <p className="admin-error" role="alert">{error}</p>}
            <button type="submit" className="admin-primary-button" disabled={loginBusy}>{loginBusy ? 'Signing in…' : 'Sign in to dashboard'}<ArrowUpRight size={15} /></button>
          </form>
          <small className="login-footnote">For authorised college administrators only.</small>
        </div>
      </main>
    );
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/"><span className="admin-brand-mark">Z</span><span><strong>Wadia College</strong><small>CONTENT STUDIO</small></span></a>
        <div className="sidebar-label">Workspace</div>
        <button className={`sidebar-link ${selected === 'overview' ? 'selected' : ''}`} onClick={() => { setSelected('overview'); setError(''); }}><LayoutDashboard size={17} /> Overview</button>
        <div className="sidebar-label">Manage website</div>
        <div className="resource-menu">{resources.map((item) => {
          const Icon = item.icon;
          return <button key={item.id} className={`sidebar-link ${selected === item.id ? 'selected' : ''}`} onClick={() => { setSelected(item.id); setQuery(''); setError(''); }}><Icon size={16} /><span>{item.label}</span><small>{counts[item.id] ?? '—'}</small></button>;
        })}</div>
        <div className="sidebar-bottom">
          <button className={`sidebar-link ${selected === 'settings' ? 'selected' : ''}`} onClick={() => { setSelected('settings'); setError(''); }}><Settings size={16} /> Site settings</button>
          <a className="sidebar-link" href="/"><ArrowUpRight size={16} /> View live website</a>
          <div className="admin-user"><span>{(user.name || user.email || 'A').slice(0, 1).toUpperCase()}</span><div><strong>{user.name || user.email}</strong><small>{String(user.role || 'editor').replace('_', ' ')}</small></div><button onClick={signOut} aria-label="Sign out"><LogOut size={15} /></button></div>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">        <div><span className="admin-topbar-label">WEBSITE MANAGEMENT</span><h1>{selected === 'overview' ? 'Overview' : selected === 'settings' ? 'Site settings' : resource?.label || 'Content'}</h1></div><select className="admin-mobile-nav" aria-label="Select content area" value={selected} onChange={(event) => { setSelected(event.target.value); setError(''); }}><option value="overview">Overview</option><option value="settings">Site settings</option>{resources.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select><a href="/" className="view-site-link">View website <ArrowUpRight size={14} /></a></header>
        <div className="admin-content">
          {error && <div className="admin-error-banner" role="alert"><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss error"><X size={15} /></button></div>}

          {selected === 'overview' && <section className="overview-panel">
            <div className="dashboard-welcome"><div><span className="admin-overline">CONTENT CONTROL CENTER</span><h2>Good to see you, {user.name?.split(' ')[0] || 'there'}.</h2><p>Keep your college website current, accurate, and welcoming.</p></div><a href="/" className="welcome-link">Open public website <ArrowUpRight size={15} /></a></div>
            <div className="dashboard-stats">{[
              ['notices', 'Notices', Bell],
              ['documents', 'Documents', FileText],
              ['staff', 'Staff profiles', Users],
              ['gallery', 'Gallery items', Image],
              ['courses', 'Courses', BookOpen],
              ['inquiriesNew', 'New enquiries', Mail],
            ].map(([key, label, Icon]) => <article className="dashboard-stat" key={key}><span><Icon size={18} /></span><small>{label}</small><strong>{counts[key] ?? 0}</strong></article>)}</div>
            <div className="dashboard-lower">
              <article className="dashboard-shortcuts"><div className="panel-title"><h3>Quick actions</h3><span>Make a quick update</span></div>{[['notices', 'Publish a student notice', Bell], ['hero-slides', 'Update homepage banner', Image], ['documents', 'Add a college document', FileText], ['gallery', 'Add a gallery image', Image]].map(([id, label, Icon]) => <button key={id} onClick={() => { setSelected(id); setTimeout(() => { const match = resources.find((item) => item.id === id); if (match) { setEditing(null); setForm(makeDefaultForm(match)); setPublished(true); setModal(true); } }, 0); }}><span><Icon size={16} /></span>{label}<ArrowUpRight size={14} /></button>)}</article>
              <article className="dashboard-guidance"><span className="guidance-icon"><ShieldCheck size={19} /></span><span className="admin-overline">CONTENT TIP</span><h3>Keep your updates useful.</h3><p>Use a clear title, include a date where relevant, and attach the official document before publishing.</p><button onClick={() => setSelected('notices')}>Manage notices <ArrowUpRight size={14} /></button></article>
            </div>
            <div className="overview-links"><a href="#admin" onClick={(event) => { event.preventDefault(); setSelected('page-sections'); }}><FileText size={16} /> Update institutional messages <ArrowUpRight size={14} /></a><a href="#admin" onClick={(event) => { event.preventDefault(); setSelected('committees'); }}><Users size={16} /> Manage cells & committees <ArrowUpRight size={14} /></a><a href="#admin" onClick={(event) => { event.preventDefault(); setSelected('settings'); }}><Settings size={16} /> Edit college contact details <ArrowUpRight size={14} /></a></div>
          </section>}

          {selected === 'settings' && <section className="settings-panel">
            <div className="panel-intro"><span className="admin-overline">INSTITUTION PROFILE</span><h2>Keep your college information up to date.</h2><p>These details appear across the public website in the header, contact section, and footer.</p></div>
            <form onSubmit={saveSettings}>
              {contentKeys.map((key) => {
                const values = settingsForm[key] || {};
                const fieldList = key === 'college_info'
                  ? [['trust_name', 'Trust / society name'], ['college_name', 'College name'], ['short_name', 'Short name'], ['motto', 'College motto'], ['affiliation', 'Affiliation & recognition'], ['logo_url', 'College logo URL']]
                  : [['address', 'Postal address'], ['phone', 'College phone'], ['secondary_phone', 'Secondary phone'], ['email', 'College email'], ['principal_email', 'Principal email'], ['office_hours', 'Office hours'], ['map_embed_url', 'Google Maps link']];
                return <div className="settings-card" key={key}><h3>{key === 'college_info' ? 'College identity' : 'Contact details'}</h3><div className="settings-fields">{fieldList.map(([field, label]) => <label key={field}>{label}<input value={values[field] || ''} onChange={(event) => setSettingsForm((current) => ({ ...current, [key]: { ...(current[key] || {}), [field]: event.target.value } }))} /></label>)}</div></div>;
              })}
              {settingsLists.map(({ key, title, fields }) => <SettingsListEditor key={key} title={title} fields={fields} value={settingsForm[key]} onChange={(value) => setSettingsForm((current) => ({ ...current, [key]: value }))} />)}
              <button type="submit" className="admin-primary-button" disabled={busy}>{busy ? 'Saving…' : 'Save site settings'}<Check size={15} /></button>
            </form>
          </section>}

          {resource && <section className="content-manager">
            <div className="manager-intro"><div><span className="admin-overline">CONTENT LIBRARY</span><h2>{resource.label}</h2><p>Create, update, publish, and organise this website content.</p></div><button className="admin-primary-button" onClick={startCreate}><Plus size={16} /> Add new</button></div>
            <div className="manager-toolbar"><div className="admin-search"><Search size={16} /><input placeholder={`Search ${resource.label.toLowerCase()}…`} value={query} onChange={(event) => setQuery(event.target.value)} /></div><span>{filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'}</span></div>
            <div className="content-table-wrap"><table className="content-table"><thead><tr><th>Title</th><th>Category / details</th><th>Visibility</th><th>Actions</th></tr></thead><tbody>
              {filteredItems.map((item) => <tr key={item.id}><td><strong>{item.title || item.name || item.post_title || item.course_name || item.label || 'Untitled item'}</strong><small>{item.subtitle || item.summary || item.description || item.slug || item.department || ''}</small></td><td>{item.category || item.module || item.academic_year || item.department || item.event_type || '—'}</td><td><span className={`status-chip ${item.is_published === false || item.is_active === 0 ? 'status-draft' : ''}`}><i />{item.is_published === false || item.is_active === 0 ? 'Draft' : 'Published'}</span></td><td><div className="table-actions"><button onClick={() => startEdit(item)} aria-label="Edit item">Edit</button><button onClick={() => removeItem(item)} aria-label="Delete item"><Trash2 size={15} /></button></div></td></tr>)}
              {!filteredItems.length && <tr><td colSpan="4"><div className="table-empty">{busy ? 'Loading content…' : 'No content yet. Add the first item to publish it on the website.'}</div></td></tr>}
            </tbody></table></div>
          </section>}
        </div>
      </main>

      {modal && resource && <div className="admin-modal-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(false); }}><section className="admin-modal" role="dialog" aria-modal="true" aria-labelledby="modal-heading"><header><div><span className="admin-overline">{editing ? 'EDIT CONTENT' : 'NEW CONTENT'}</span><h2 id="modal-heading">{editing ? 'Update item' : `Add ${resource.label.toLowerCase()}`}</h2></div><button onClick={() => setModal(false)} aria-label="Close dialog"><X size={20} /></button></header><form onSubmit={saveItem}><div className="modal-fields">{resource.fields.map(([key, label, type, required, options]) => <label className={type === 'textarea' ? 'field-wide' : ''} key={key}>{label}{type === 'textarea' ? <textarea value={form[key] || ''} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} rows="3" required={required} /> : type === 'select' ? <select value={form[key] || options?.[0] || ''} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} required={required}>{options?.map((option) => <option key={option} value={option}>{option}</option>)}</select> : type === 'file' ? <div className="upload-field">{form[key] && <a href={form[key]} target="_blank" rel="noreferrer">Current file <ArrowUpRight size={12} /></a>}<input type="file" name={`upload_${key}`} accept="image/*,application/pdf,video/mp4,video/webm" />{!editing && <input aria-label={`${label} URL`} placeholder="Or paste a file URL" value={form[key] || ''} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} />}</div> : <input type={type === 'url' ? 'url' : type} value={form[key] || ''} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} required={required} />}</label>)}</div><label className="publish-toggle"><input type="checkbox" checked={published} onChange={(event) => setPublished(event.target.checked)} /><span><strong>Publish on the website</strong><small>Turn off to save this item as a draft.</small></span></label><div className="modal-actions"><button className="modal-cancel" type="button" onClick={() => setModal(false)}>Cancel</button><button className="admin-primary-button" type="submit" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Create item'}<Check size={15} /></button></div></form></section></div>}
    </div>
  );
}

export default AdminApp;
