// Données mockées pour la base de données locale

const initialUsers = [
    { id: 1, name: "Admin (Modérateur)", email: "admin@univ.fr", password: "admin", role: "admin" },
    { id: 2, name: "Professeur Tournesol", email: "prof@univ.fr", password: "prof", role: "member" },
    { id: 3, name: "Etudiant Modèle", email: "etu@univ.fr", password: "etu", role: "member" }
];

const initialDocs = [
    { id: 1, title: "Examen Mathématiques L1", subject: "Mathématiques", level: "L1", year: "2023", type: "Sujet", authorId: 2, status: "approved", downloads: 120, rating: 4.8, date: "2023-05-10" },
    { id: 2, title: "Corrigé Examen Math L1", subject: "Mathématiques", level: "L1", year: "2023", type: "Corrigé", authorId: 2, status: "approved", downloads: 250, rating: 5.0, date: "2023-05-15" },
    { id: 3, title: "Cours Programmation Web", subject: "Informatique", level: "L2", year: "2022", type: "Cours", authorId: 1, status: "approved", downloads: 80, rating: 4.2, date: "2022-09-20" },
    { id: 4, title: "TD Physique Quantique", subject: "Physique", level: "Master 1", year: "2023", type: "Sujet", authorId: 3, status: "pending", downloads: 0, rating: 0, date: "2023-10-05" }
];

function initData() {
    if (!localStorage.getItem('acad_users')) {
        localStorage.setItem('acad_users', JSON.stringify(initialUsers));
    }
    if (!localStorage.getItem('acad_docs')) {
        localStorage.setItem('acad_docs', JSON.stringify(initialDocs));
    }
}

function getUsers() { return JSON.parse(localStorage.getItem('acad_users') || '[]'); }
function saveUsers(users) { localStorage.setItem('acad_users', JSON.stringify(users)); }

function getDocs() { return JSON.parse(localStorage.getItem('acad_docs') || '[]'); }
function saveDocs(docs) { localStorage.setItem('acad_docs', JSON.stringify(docs)); }

initData();
