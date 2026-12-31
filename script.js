// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const menu = document.getElementById('menu');
menuBtn.addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Animated counters
document.querySelectorAll('[data-count]').forEach(el => {
  const target = Number(el.dataset.count);
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 60));
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString() + '+';
  }, 25);
});

// BMI calculator
document.getElementById('bmiForm').addEventListener('submit', e => {
  e.preventDefault();
  const weight = Number(document.getElementById('weight').value);
  const heightCm = Number(document.getElementById('height').value);
  const result = document.getElementById('bmiResult');
  if (!weight || !heightCm) { result.textContent = 'Please enter weight and height.'; return; }
  const bmi = weight / Math.pow(heightCm / 100, 2);
  let label = 'Healthy weight';
  if (bmi < 18.5) label = 'Underweight';
  else if (bmi >= 25 && bmi < 30) label = 'Overweight';
  else if (bmi >= 30) label = 'Obese';
  result.textContent = 'Your BMI is ' + bmi.toFixed(1) + ' — ' + label + '.';
});

// Contact form (demo)
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  document.getElementById('contactResult').textContent =
    'Thanks, ' + name + '! Your message has been received.';
  e.target.reset();
});

document.getElementById('year').textContent = new Date().getFullYear();
