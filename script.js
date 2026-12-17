/* REVERDECE — Interacciones de la página */

// 1. Menú adaptable para celulares.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu() {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menú');
}
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    closeMenu();
    menuButton.focus();
  }
});
window.addEventListener('resize', () => { if (window.innerWidth > 760) closeMenu(); });

// 2. Filtrar tarjetas por tipo de residuo.
const filters = document.querySelectorAll('.filter');
const materials = document.querySelectorAll('.material');
filters.forEach(button => {
  button.addEventListener('click', () => {
    const category = button.dataset.filter;
    filters.forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    materials.forEach(material => {
      material.hidden = category !== 'all' && material.dataset.category !== category;
    });
  });
});

// 3. Reto verde con progreso guardado únicamente en el navegador.
const storageKey = 'reverdece-reto-v1';
const habitInputs = Array.from(document.querySelectorAll('.challenge-card input'));
const progress = document.querySelector('#progress');
const progressText = document.querySelector('#progress-text');
const progressPercent = document.querySelector('#progress-percent');
const challengeMessage = document.querySelector('#challenge-message');
let savedHabits = [];
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(stored)) savedHabits = stored;
} catch (error) {
  // La página sigue funcionando si el navegador bloquea el almacenamiento.
}
habitInputs.forEach(input => { input.checked = savedHabits.includes(input.value); });
function updateChallenge(save = true) {
  const selected = habitInputs.filter(input => input.checked).map(input => input.value);
  const count = selected.length;
  progress.max = habitInputs.length;
  progress.value = count;
  progressText.textContent = `${count} de ${habitInputs.length} hábitos`;
  progressPercent.textContent = `${Math.round(count / habitInputs.length * 100)}%`;
  challengeMessage.textContent = count === habitInputs.length ? '¡Felicidades! Completaste el reto verde. 🌱' : count > 0 ? '¡Vas muy bien! Cada acción cuenta.' : 'Tu primera acción empieza hoy.';
  if (save) {
    try { localStorage.setItem(storageKey, JSON.stringify(selected)); }
    catch (error) { /* El progreso funciona durante la sesión. */ }
  }
}
habitInputs.forEach(input => input.addEventListener('change', () => updateChallenge()));
document.querySelector('#reset-challenge').addEventListener('click', () => {
  habitInputs.forEach(input => { input.checked = false; });
  updateChallenge();
});
updateChallenge(false);

// 4. Artículos del blog. El contenido es educativo y no requiere conexión a internet.
const posts = {
  errores: {
    title: '5 errores comunes al reciclar',
    body: `<p>Separar correctamente ayuda a mantener los materiales recuperables en mejores condiciones.</p><ol><li><strong>Mezclar residuos húmedos y secos:</strong> separa papel y cartón de los restos de comida.</li><li><strong>Dejar envases llenos:</strong> vacía los líquidos y retira los restos.</li><li><strong>Incluir cualquier tipo de plástico:</strong> verifica qué acepta tu centro de acopio.</li><li><strong>Mezclar vidrio con cerámica:</strong> no son materiales equivalentes para el reciclaje.</li><li><strong>Tirar pilas con los reciclables:</strong> requieren un programa de acopio adecuado.</li></ol><p>Consulta siempre las reglas de recolección de tu localidad.</p>`
  },
  composta: {
    title: 'Cómo empezar a hacer composta',
    body: `<p>La composta permite aprovechar residuos orgánicos mediante su descomposición controlada.</p><ol><li>Elige un recipiente ventilado o un espacio apropiado en el jardín.</li><li>Combina residuos vegetales frescos con hojas secas o cartón sin recubrimiento.</li><li>Mantén una humedad moderada y permite que circule el aire.</li><li>Evita carne, lácteos, grasas y heces de mascotas en una composta doméstica convencional.</li><li>Utilízala cuando esté madura y tenga una textura y olor similares a la tierra.</li></ol><p>El tiempo necesario depende del método, la temperatura y los materiales.</p>`
  },
  plastico: {
    title: 'Menos plástico, más alternativas',
    body: `<p>Reducir los residuos desde el origen suele ser preferible a generarlos para luego reciclarlos.</p><ul><li>Lleva una bolsa reutilizable al supermercado.</li><li>Usa una botella rellenable y recipientes que ya tengas en casa.</li><li>Compra productos con menos empaques cuando sea posible.</li><li>Reutiliza los objetos mientras sean adecuados para su uso.</li><li>Rechaza cubiertos o popotes desechables cuando no los necesites.</li></ul><p>No necesitas comprar todo nuevo: empieza aprovechando lo que ya tienes.</p>`
  }
};
const dialog = document.querySelector('#post-dialog');
let lastPostButton = null;
document.querySelectorAll('.read-post').forEach(button => {
  button.addEventListener('click', () => {
    const post = posts[button.dataset.post];
    if (!post) return;
    lastPostButton = button;
    document.querySelector('#dialog-title').textContent = post.title;
    // Solo se inserta contenido fijo definido en este archivo, no entradas de usuarios.
    document.querySelector('#dialog-content').innerHTML = post.body;
    dialog.showModal();
    dialog.querySelector('.close-dialog').focus();
  });
});
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { if (lastPostButton) lastPostButton.focus(); });

// 5. Año del pie de página.
document.querySelector('#year').textContent = new Date().getFullYear();
