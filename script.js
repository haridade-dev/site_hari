const DISCORD = 'https://discord.gg/CpnfSSn4Ex';
const PIX_KEY = '14991921433';
const PIX_NAME = 'Diego Peral';
const PIX_BANK = 'Neon';

const glow = document.querySelector('.cursor-glow');
document.addEventListener('mousemove', e => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

function buyPlan(name, price) {
  const valor = 'R$ ' + price + ',00';
  document.getElementById('modalTitle').innerText = 'Plano ' + name;
  document.getElementById('modalPrice').innerText = 'Valor do plano: ' + valor;
  document.getElementById('selectedPlan').innerText = name + ' - ' + valor;
  document.getElementById('modal').classList.add('show');
}

function closeModal(){
  document.getElementById('modal').classList.remove('show');
}

async function copyText(text){
  try {
    await navigator.clipboard.writeText(text);
  } catch(e) {
    const input = document.createElement('textarea');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  showToast();
}

function copyPix(){
  copyText(PIX_KEY);
}

function copyDiscord(){
  copyText(document.getElementById('discordText').innerText);
}

function showToast(){
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('active');
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
