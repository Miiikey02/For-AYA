// Shared by every holiday page: paragraphs fade in, 中文 / English switch
{
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll('.nl').forEach(p=>io.observe(p));
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.lang button').forEach(o=>o.setAttribute('aria-pressed',o===b));
  document.querySelectorAll('[data-lang]').forEach(d=>{d.hidden=d.dataset.lang!==b.dataset.l})}));
}
