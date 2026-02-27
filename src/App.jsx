import { useState } from 'react'
import './App.css'
import logoInfn from './assets/logo.png' 

function App() {
  const [user, setUser] = useState(null) 
  if (!user) return <AuthScreen onLogin={(u) => setUser(u)} />
  return <Dashboard user={user} onLogout={() => setUser(null)} />
}

// --- LOGIN ---
function AuthScreen({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [pseudo, setPseudo] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!pseudo || !password) return alert("Remplissez tous les champs !")
    onLogin({ id: Date.now(), name: pseudo, avatar: pseudo.charAt(0).toUpperCase() })
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src={logoInfn} alt="Logo" className="auth-logo"/>
        <h2>{isRegister ? "Créer un compte" : "Connexion Campus"}</h2>
        <p className="auth-subtitle">INFN DIJON</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input type="text" placeholder="Identifiant" value={pseudo} onChange={e => setPseudo(e.target.value)} required style={{width:'100%', padding:'12px', marginBottom:'10px'}}/>
          </div>
          <div className="input-group">
            <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required style={{width:'100%', padding:'12px'}}/>
          </div>
          <button type="submit" className="btn-auth" style={{marginTop:'20px'}}>{isRegister ? "S'inscrire" : "Se connecter"}</button>
        </form>
        <p className="auth-switch"><button onClick={() => setIsRegister(!isRegister)}>{isRegister ? "J'ai déjà un compte" : "Créer un compte"}</button></p>
      </div>
    </div>
  )
}

// --- DASHBOARD ---
function Dashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('home') 
  const [search, setSearch] = useState('')
  const [filtreActif, setFiltreActif] = useState('Tous')
  
  // Données
  const [listeMatieres, setListeMatieres] = useState(["Droit de la famille", "Droit immobilier", "Comptabilité", "Droit des affaires"])
  const [cours, setCours] = useState([
    { id: 1, titre: "Fiche synthèse : Régimes matrimoniaux", matiere: "Droit de la famille", date: "Il y a 2h", type: "PDF", author: "Thomas L.", fileUrl: "#" },
    { id: 2, titre: "Le bilan comptable simplifié", matiere: "Comptabilité", date: "Hier", type: "DOCX", author: "Sarah B.", fileUrl: "#" }
  ])
  const [events, setEvents] = useState([
    { id: 1, title: "Partiel Droit Civil", date: "2024-03-15", type: "Exam", author: "Admin" },
    { id: 2, title: "Rendu Mémoire", date: "2024-04-02", type: "Devoir", author: "Prof" }
  ])
  const [newEvent, setNewEvent] = useState({ title: "", date: "", type: "Devoir" })

  // Admin & Chat & Upload
  const [codeSecret, setCodeSecret] = useState("")
  const [isAdmin, setIsAdmin] = useState(false)
  const [nouvelleMatiereInput, setNouvelleMatiereInput] = useState("")
  const [messages, setMessages] = useState([{ id: 1, author: "Thomas L.", text: "Salut la promo !", isMe: false }])
  const [newMessage, setNewMessage] = useState("")
  const [nouveauTitre, setNouveauTitre] = useState("")
  const [matiereSelect, setMatiereSelect] = useState(listeMatieres[0])
  const [fichierSelectionne, setFichierSelectionne] = useState(null)

  // Fonctions
  const ajouterCours = (e) => {
    e.preventDefault(); if (!nouveauTitre || !fichierSelectionne) return
    const ext = fichierSelectionne.name.split('.').pop().toUpperCase()
    setCours([{ id: Date.now(), titre: nouveauTitre, matiere: matiereSelect, date: "À l'instant", type: ext, author: user.name, fileUrl: URL.createObjectURL(fichierSelectionne), fileName: fichierSelectionne.name }, ...cours])
    setNouveauTitre(""); setFichierSelectionne(null); document.getElementById('fileInput').value = ""
  }
  const ajouterEvent = (e) => { e.preventDefault(); if(!newEvent.title || !newEvent.date) return; setEvents([...events, { ...newEvent, id: Date.now(), author: user.name }]); setNewEvent({ title: "", date: "", type: "Devoir" }) }
  const supprimerCours = (id) => { if(confirm("Supprimer ?")) setCours(cours.filter(c => c.id !== id)) }
  const supprimerEvent = (id) => { if(confirm("Supprimer ?")) setEvents(events.filter(e => e.id !== id)) }
  const ajouterMatiere = () => { if (nouvelleMatiereInput) { setListeMatieres([...listeMatieres, nouvelleMatiereInput]); setNouvelleMatiereInput("") } }
  const supprimerMatiere = (m) => { if(confirm("Supprimer ?")) setListeMatieres(listeMatieres.filter(item => item !== m)) }
  const envoyerMessage = (e) => { e.preventDefault(); if (!newMessage) return; setMessages([...messages, { id: Date.now(), author: user.name, text: newMessage, isMe: true }]); setNewMessage("") }

  const eventsTries = [...events].sort((a,b) => new Date(a.date) - new Date(b.date))
  const coursAffiches = cours.filter(c => (c.titre.toLowerCase().includes(search.toLowerCase()) || c.matiere.toLowerCase().includes(search.toLowerCase())) && (filtreActif === 'Tous' || c.matiere === filtreActif))

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="brand"><img src={logoInfn} alt="Logo" /><div className="brand-text"><span>CAMPUS</span><strong>DIJON</strong></div></div>
        <nav className="nav-menu">
          <button onClick={() => setActiveTab('home')} className={activeTab === 'home' ? 'active' : ''}>🏠 Documents</button>
          <button onClick={() => setActiveTab('agenda')} className={activeTab === 'agenda' ? 'active' : ''}>📅 Agenda</button>
          <button onClick={() => setActiveTab('chat')} className={activeTab === 'chat' ? 'active' : ''}>💬 Messagerie</button>
          <button onClick={() => setActiveTab('admin')} className={activeTab === 'admin' ? 'active' : ''}>⚙️ Administration</button>
        </nav>
        <div className="user-mini-profile"><div className="avatar">{user.avatar}</div><div className="user-info"><span className="name">{user.name}</span><button onClick={onLogout} className="logout-link">Déconnexion</button></div></div>
      </aside>

      {/* CENTRE */}
      <main className="main-feed">
        {activeTab === 'home' && (
          <>
            <header className="feed-header"><div className="search-bar">🔍 <input type="text" placeholder="Rechercher..." value={search} onChange={(e) => setSearch(e.target.value)} /></div></header>
            <div className="filters-row"><button className={filtreActif === 'Tous' ? 'filter-pill active' : 'filter-pill'} onClick={() => setFiltreActif('Tous')}>Tout</button>{listeMatieres.map(m => <button key={m} className={filtreActif === m ? 'filter-pill active' : 'filter-pill'} onClick={() => setFiltreActif(m)}>{m}</button>)}</div>
            <div className="feed-list"><h3 className="section-label">Documents récents</h3>{coursAffiches.map(c => (
              <div key={c.id} className="feed-card"><div className={`card-icon-box type-${c.type}`}>{c.type === 'PDF' ? '📕' : '📄'}</div><div className="card-content"><div className="card-header"><span className="card-title">{c.titre}</span><span className="card-date">{c.date}</span></div><div className="card-meta"><span className="meta-tag">{c.matiere}</span><span>• Par <strong>{c.author}</strong></span></div></div><a href={c.fileUrl} download={c.fileName} className="btn-icon">⬇️</a></div>
            ))}</div>
          </>
        )}

        {activeTab === 'agenda' && (
          <div className="agenda-container">
            <div className="agenda-header"><h2>📅 Agenda Collaboratif</h2><p>Événements à venir pour la promo.</p></div>
            <div className="agenda-form-card"><h3>Ajouter une date</h3><form onSubmit={ajouterEvent} className="agenda-form"><input type="text" placeholder="Titre..." value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} required /><input type="date" value={newEvent.date} onChange={e => setNewEvent({...newEvent, date: e.target.value})} required /><select value={newEvent.type} onChange={e => setNewEvent({...newEvent, type: e.target.value})}><option value="Devoir">Devoir</option><option value="Exam">Examen</option><option value="Autre">Autre</option></select><button type="submit" className="btn-add">Ajouter</button></form></div>
            <div className="events-list">{eventsTries.map(ev => { const d = new Date(ev.date); return (
              <div key={ev.id} className="event-card"><div className={`event-date-box type-${ev.type}`}><span className="ev-day">{d.getDate()}</span><span className="ev-month">{d.toLocaleDateString('fr-FR', {month:'short'})}</span></div><div className="event-info"><h4>{ev.title}</h4><p className="ev-meta">{ev.type} • {ev.author}</p></div><button className="btn-close-tag" onClick={() => supprimerEvent(ev.id)}>×</button></div>
            )})}</div>
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="chat-container">
            <div className="chat-header"><h2>Discussion Promo</h2></div>
            <div className="chat-messages">{messages.map(msg => (<div key={msg.id} className={`message-bubble ${msg.isMe ? 'me' : 'other'}`}>{!msg.isMe && <div className="msg-author">{msg.author}</div>}<div className="msg-text">{msg.text}</div></div>))}</div>
            <form onSubmit={envoyerMessage} className="chat-input-area"><input type="text" placeholder="Message..." value={newMessage} onChange={e => setNewMessage(e.target.value)} /><button type="submit">Envoyer</button></form>
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="admin-zone">
            <h2>Administration</h2>
            {!isAdmin ? (
              <div className="login-card">
                <h3>🔒 Accès Admin</h3>
                <input type="password" placeholder="Code secret..." value={codeSecret} onChange={e => setCodeSecret(e.target.value)} />
                <button className="btn-unlock" onClick={() => {if(codeSecret==="INFN2024") setIsAdmin(true)}}>Déverrouiller</button>
              </div>
            ) : (
              <div className="admin-dashboard">
                <div className="admin-panel-card">
                  <h3>🏷️ Modifier les matières</h3>
                  <div className="add-matiere-row">
                    <input type="text" placeholder="Nouvelle matière..." value={nouvelleMatiereInput} onChange={e => setNouvelleMatiereInput(e.target.value)} />
                    {/* BOUTON AJOUTER MODIFIÉ */}
                    <button className="btn-add" onClick={ajouterMatiere}>+ Ajouter</button>
                  </div>
                  <div className="tags-cloud">{listeMatieres.map(m => (
                    <span key={m} className="admin-tag">{m} 
                      {/* BOUTON SUPPRIMER TAG MODIFIÉ */}
                      <button className="btn-tag-close" onClick={() => supprimerMatiere(m)}>×</button>
                    </span>))}
                  </div>
                </div>
                <div className="admin-panel-card">
                  <h3>🗑️ Gestion Fichiers</h3>
                  <table className="admin-table">
                    <thead><tr><th>Titre</th><th>Auteur</th><th>Action</th></tr></thead>
                    <tbody>{cours.map(c => <tr key={c.id}><td>{c.titre}</td><td>{c.author}</td><td>
                      {/* BOUTON SUPPRIMER FICHIER MODIFIÉ */}
                      <button className="btn-delete-red" onClick={() => supprimerCours(c.id)}>Supprimer</button>
                    </td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      <aside className="right-panel">
        <div className="widget-card upload-widget"><h3>📤 Déposer</h3><form onSubmit={ajouterCours}><label>Titre</label><input type="text" value={nouveauTitre} onChange={e => setNouveauTitre(e.target.value)} required /><label>Matière</label><select value={matiereSelect} onChange={e => setMatiereSelect(e.target.value)}>{listeMatieres.map(m => <option key={m} value={m}>{m}</option>)}</select><label>Fichier</label><input id="fileInput" type="file" className="file-input" onChange={e => setFichierSelectionne(e.target.files[0])} required /><button type="submit" className="btn-upload">Publier</button></form></div>
      </aside>
    </div>
  )
}

export default App