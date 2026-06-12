const modal = document.getElementById('modal');
const closeBtn = document.getElementById('closeBtn');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const profileGrid = document.getElementById('profileGrid');

const stages = {
  stage1: {
    tag: 'STAGE 01 / SWEET SIGNAL',
    title: '第一阶段 · 初恋甜蜜数据库',
    people: [
      { name: '叶伯凯', visual: '?', start: '2016', end: '2018', phrase: '初恋甜蜜' },
      { name: '吴霄汉', visual: '🏸', start: '2019', end: '2019', phrase: '短暂的幸福' },
      { name: '蔡帅杰', visual: '🏎️', start: '2020', end: '2021', phrase: '唯一高质量' },
      { name: '杨家翔', img: 'images/yang.jpg', start: '2005', end: '未知', phrase: '已结婚' }
    ]
  },
  stage2: {
    tag: 'STAGE 02 / COLLEGE MODE',
    title: '第二阶段 · 女大游戏记录',
    people: [
      { name: 'cold', img: 'images/cold.jpg', start: '2022', end: '2024', phrase: '两年之约' },
      { name: 'simp', visual: '🐶', start: '2024', end: '2024', phrase: '不过 simp' },
      { name: '厦门', visual: '🏛️', start: '2025', end: '2025', phrase: '一夜' },
      { name: '抖音', visual: '💋', start: '2025', end: '2025', phrase: '喜欢接吻' }
    ]
  },
  stage3: {
    tag: 'STAGE 03 / DARK ROSE',
    title: '第三阶段 · 烟熏得王档案',
    people: [
      { name: '16', visual: '🏀', start: '2025', end: '2025', phrase: '最爱的一个' },
      { name: '巴黎世家', visual: 'BALENCIAGA', start: '2026', end: '2026', phrase: '假留子人设' }
    ]
  }
};

function cardTemplate(person) {
  const visual = person.img
    ? `<img src="${person.img}" alt="${person.name}">`
    : `<div class="symbol">${person.visual}</div>`;

  return `
    <article class="profile-card">
      <div class="black-box">${visual}</div>
      <div class="profile-info">
        <h4>${person.name}</h4>
        <p><span>恋爱起效</span>${person.start}</p>
        <p><span>恋爱过期</span>${person.end}</p>
        <strong>${person.phrase}</strong>
      </div>
    </article>
  `;
}

function openModal(key) {
  const stage = stages[key];
  modalTag.textContent = stage.tag;
  modalTitle.textContent = stage.title;
  profileGrid.innerHTML = stage.people.map(cardTemplate).join('');
  modal.classList.add('active');
}

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.closest('.stage-card').dataset.stage;
    openModal(key);
  });
});

closeBtn.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', e => { if (e.target === modal) modal.classList.remove('active'); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') modal.classList.remove('active'); });
