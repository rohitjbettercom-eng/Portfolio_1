(function(){
 'use strict';
 const projects=window.rohitProjects||[];
 const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const asset=f=>'assets/images/portfolio/'+f;
 const params=new URLSearchParams(location.search);
 const category=params.get('category');
 const catalog=document.querySelector('.project1 .row.g-0');
 if(catalog){
   let list=projects.filter(p=>!category||p.slug===category);
   if(!list.length)list=projects;
   catalog.innerHTML=list.map((p,i)=>`<div class="col-md-6 project1-padding ${i%2===0?'bor-right':''} bor-top ${i>=list.length-2?'bor-bottom':''}"><div class="project1-card ${i%2===0?'return':'return-2'}"><div class="project1-card-meta"><div class="project1-card-meta__item">${esc(p.brand)}</div><div class="project1-card-meta__item">${esc(p.category)}</div><div class="project1-card-meta__item">Visual Design</div></div><div class="project1-card__thumb" data-mask-src="assets/images/project/project-musk-thumb.png"><img src="${asset(p.cover)}" alt="${esc(p.title)}" loading="lazy"><div class="project1-card__thumb-link"><a href="project-details.html?case=${encodeURIComponent(p.id)}" aria-label="View ${esc(p.title)}"><img class="svg" src="assets/images/icon/projectArrowLInk.svg" alt=""></a></div></div><div class="project1-card-content"><a href="project-details.html?case=${encodeURIComponent(p.id)}"><h6 class="project1-card-content__title">${esc(p.title)}</h6></a><div class="project1-card-content__button">${esc(p.category)}</div></div></div></div>`).join('');
   const title=document.querySelector('.breadcumb1-title');
   if(title&&category){const names={'brand-identity':'Brand identity','fintech-campaigns':'Fintech campaigns','social-media':'Social media','packaging-print':'Packaging & print','digital-advertising':'Digital advertising','ui-visual-design':'UI visual design'};title.innerHTML=`<span class="breadcumb1-title__one text-fill">${esc(names[category]||'Selected work')}</span><span class="breadcumb1-title__three justify-content-center gsap-char-animation">Selected projects</span>`;}
   const lead=document.querySelector('.breadcumb1__thumb img');if(lead)lead.src=asset(list[0].cover);
 }
 const details=document.querySelector('.project-details');
 if(details){
   const p=projects.find(x=>x.id===params.get('case'))||projects[0];
   document.title=p.title+' | Rohit Jambhale';
   const bread=document.querySelector('.breadcumb1-title');
   if(bread)bread.innerHTML=`<span class="breadcumb1-title__one text-fill">${esc(p.brand)}</span><span class="breadcumb1-title__three justify-content-center gsap-char-animation">${esc(p.category)}</span>`;
   const bimg=document.querySelector('.breadcumb1__thumb img');if(bimg)bimg.src=asset(p.cover);
   const info=document.querySelector('.project-details-info-list');
   if(info){const rows=[['Brand / project',p.brand],['Discipline',p.category],['My role',p.role],['Tools','Photoshop · Illustrator · Premiere Pro · Figma']];info.innerHTML=rows.map((r,i)=>`${i?'<div class="project-details-info-list__line"></div>':''}<div class="project-details-info-list__item"><div class="project-details-info-list__item-title">${esc(r[0])}:</div><div class="project-details-info-list__item-text">${esc(r[1])}</div></div>`).join('');}
   const gallery=p.gallery.map((img,i)=>`<figure class="project-details-gallery__thumb"><img src="${asset(img)}" alt="${esc(p.title)} — portfolio image ${i+1}" loading="lazy"><figcaption>${esc(p.category)} · ${String(i+1).padStart(2,'0')}</figcaption></figure>`).join('')+(p.videos||[]).map((file,i)=>`<figure class="project-details-gallery__thumb rj-video"><video controls preload="metadata" playsinline poster="${asset(p.cover)}"><source src="assets/videos/portfolio/character-animation/${encodeURIComponent(file)}" type="video/mp4">Your browser does not support video playback.</video><figcaption>Character animation clip · ${String(i+1).padStart(2,'0')}</figcaption></figure>`).join('');
   details.innerHTML=`<div class="container"><section class="rj-case-intro"><p class="rj-eyebrow">THE BRIEF</p><h2>${esc(p.title)}</h2><p>${esc(p.brief)}</p></section><section class="rj-case-block"><div class="rj-case-label">(01)<br>MY ROLE</div><div><h3>What I contributed</h3><p>${esc(p.role)}.</p></div></section><section class="rj-case-block rj-case-process"><div class="rj-case-label">(02)<br>DESIGN PROCESS</div><div><h3>From brief to presentation</h3><p>${esc(p.process)}</p><p class="rj-process-note">Mockup presentation is illustrative where applicable. Production artwork should be checked against the final client or printer specifications.</p></div></section><section class="rj-case-block"><div class="rj-case-label">(03)<br>OUTCOME</div><div><h3>Result</h3><p>${esc(p.outcome)}</p><a class="rj-external" href="project.html?category=${encodeURIComponent(p.slug)}">Explore more ${esc(p.category)} work <span aria-hidden="true">↗</span></a></div></section><div class="project-details-gallery rj-case-gallery">${gallery}</div></div>`;
 }
})();
