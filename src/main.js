import './style.css'


const menuBtn = document.getElementById('menuBtn');
const dropdown = document.getElementById('dropdown');

menuBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  dropdown.classList.toggle('max-h-0');
  dropdown.classList.toggle('opacity-0');
  dropdown.classList.toggle('max-h-96');
  dropdown.classList.toggle('opacity-100');
})

dropdown.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    dropdown.classList.add('max-h-0', 'opacity-0');
    dropdown.classList.remove('max-h-96', 'opacity-100');
  })
})

document.addEventListener('click', () => {
  dropdown.classList.add('max-h-0', 'opacity-0');
  dropdown.classList.remove('max-h-96', 'opacity-100');
})