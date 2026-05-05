// Fonctions utilitaires globales

function showToast(message, isError = false) {
    const old = document.querySelector('.toast');
    if (old) old.remove();
    const toast = document.createElement('div');
    toast.className = `toast${isError ? ' error' : ''}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 3500);
}

function typeIcon(type) {
    const icons = { 'Sujet': '📋', 'Corrigé': '✅', 'Cours': '📖' };
    return icons[type] || '📄';
}

function starsHtml(rating) {
    if (!rating) return '<span class="text-muted text-xs">Non noté</span>';
    const full = Math.round(rating);
    return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function createDocCard(doc) {
    const isPending = doc.status !== 'approved';
    const pendingBadge = isPending ? `<span class="badge badge-pending">En attente</span>` : '';
    return `
        <div class="doc-item animate-in">
            <div class="flex justify-between items-center">
                <span style="font-size:1.8rem">${typeIcon(doc.type)}</span>
                ${pendingBadge}
            </div>
            <div>
                <h3 style="margin-bottom:10px">${doc.title}</h3>
                <div class="doc-tags">
                    <span class="tag">${doc.subject}</span>
                    <span class="tag">${doc.level}</span>
                    <span class="tag">${doc.type}</span>
                </div>
            </div>
            <div class="flex justify-between items-center" style="margin-top:auto">
                <div>
                    <div class="star-rating" style="font-size:.95rem">${starsHtml(doc.rating)}</div>
                    <span class="text-xs text-muted">${doc.downloads} téléchargements</span>
                </div>
            </div>
            <div class="flex gap-2">
                <a href="document-detail.html?id=${doc.id}" class="btn btn-outline btn-sm" style="flex:1;text-align:center">Voir</a>
                <button onclick="downloadDoc(${doc.id})" class="btn btn-primary btn-sm" style="flex:1">Télécharger</button>
            </div>
        </div>
    `;
}

function downloadDoc(docId) {
    const user = getCurrentUser();
    if (!user) {
        showToast("Veuillez vous connecter pour télécharger", true);
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }
    const docs = getDocs();
    const idx = docs.findIndex(d => d.id === docId);
    if (idx > -1) {
        docs[idx].downloads += 1;
        saveDocs(docs);
        showToast(`"${docs[idx].title}" téléchargé avec succès !`);
    }
}

function renderRecentDocs() {
    const container = document.getElementById('recent-docs-container');
    if (!container) return;
    const docs = getDocs().filter(d => d.status === 'approved').sort((a,b) => new Date(b.date)-new Date(a.date)).slice(0, 3);
    if (docs.length === 0) {
        container.innerHTML = '<div class="empty-state"><div class="empty-icon">📭</div><p>Aucun document disponible.</p></div>';
        return;
    }
    container.innerHTML = docs.map(createDocCard).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('recent-docs-container')) renderRecentDocs();
});
