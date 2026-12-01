"use strict";(()=>{var j="[data-lightbox-template], [data-newsletter-lightbox-template]";var R="krb-lightbox-css",z=/\.(jpe?g|png|webp|gif|avif)(\?.*)?$/i;function C(t){let{root:e,imagesSelector:n="img",template:i=J(e),label:a="Image gallery",initialisedKey:r="lightboxInitialised",imageIndexAttribute:d="lightboxIndex",overlayAttribute:p="data-lightbox",bodyOpenClass:b="lightbox-open",triggerImages:y=!0,showCaption:E=!0}=t;if(e.dataset[r]==="true")return;let u=W(e,n);if(!u.length)return;let m=u.map((o,g)=>(o.dataset[d]=String(g),y&&(o.setAttribute("tabindex","0"),o.setAttribute("role","button"),o.setAttribute("aria-label",o.alt?`Open image: ${o.alt}`:"Open image")),{img:o,src:te(o),alt:o.alt||"",caption:ne(o)}));K();let l=i?i.cloneNode(!0):Q();l instanceof HTMLElement&&(l.removeAttribute("data-lightbox-template"),l.removeAttribute("data-newsletter-lightbox-template"),l.setAttribute(p,""),l.setAttribute("role","dialog"),l.setAttribute("aria-modal","true"),l.setAttribute("aria-label",a),l.setAttribute("aria-hidden","true"),E||l.querySelector("[data-lightbox-caption]")?.remove(),i&&l.style.removeProperty("display"),document.body.appendChild(l),Z(l,m,{bodyOpenClass:b,triggerImages:y}),e.dataset[r]="true")}function W(t,e){return Array.from(t.querySelectorAll(e)).filter(n=>n.currentSrc||n.src).filter((n,i,a)=>a.indexOf(n)===i)}function J(t){return t.querySelector(j)}function K(){if(document.getElementById(R))return;let t=document.createElement("style");t.id=R,t.textContent=`
    .newsletter_rich-text img[data-newsletter-lightbox-index] {
      cursor: zoom-in;
    }

    body.lightbox-open,
    body.newsletter-lightbox-open {
      overflow: hidden;
    }

    [data-lightbox-template],
    [data-newsletter-lightbox-template] {
      display: none !important;
    }

    .newsletter-lightbox,
    [data-lightbox],
    [data-newsletter-lightbox] {
      position: fixed;
      inset: 0;
      z-index: 9999;
      opacity: 0;
      pointer-events: none;
    }

    .newsletter-lightbox.is-open,
    [data-lightbox].is-open,
    [data-newsletter-lightbox].is-open {
      opacity: 1;
      pointer-events: auto;
    }

    .newsletter-lightbox__image,
    [data-lightbox-image] {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }
  `,document.head.appendChild(t)}function Q(){let t=document.createElement("div");return t.className="newsletter-lightbox",t.setAttribute("data-lightbox",""),t.innerHTML=`
    <button class="newsletter-lightbox__button newsletter-lightbox__close" type="button" data-lightbox-close aria-label="Close image gallery">\xD7</button>
    <button class="newsletter-lightbox__button newsletter-lightbox__prev" type="button" data-lightbox-prev aria-label="Previous image">\u2039</button>
    <div class="newsletter-lightbox__stage" data-lightbox-stage>
      <img class="newsletter-lightbox__image" data-lightbox-image alt="">
    </div>
    <button class="newsletter-lightbox__button newsletter-lightbox__next" type="button" data-lightbox-next aria-label="Next image">\u203A</button>
    <div class="newsletter-lightbox__meta">
      <p class="newsletter-lightbox__caption" data-lightbox-caption></p>
      <p class="newsletter-lightbox__counter" data-lightbox-counter></p>
    </div>
  `,t}function Z(t,e,n){let i=t.querySelector("[data-lightbox-image]")||t.querySelector("img"),a=t.querySelector("[data-lightbox-caption]"),r=Array.from(t.querySelectorAll("[data-lightbox-counter]")),d=Array.from(t.querySelectorAll("[data-lightbox-counter], [data-lightbox-pagination]")),p=t.querySelectorAll("[data-lightbox-close]"),b=t.querySelectorAll("[data-lightbox-prev]"),y=t.querySelectorAll("[data-lightbox-next]"),E=t.querySelector("[data-lightbox-stage]")||i?.parentElement||t;if(!i)return{open:()=>{},close:()=>{}};let u=e.length>1;ee([...b,...y,...d],!u);let m=0,l=null,o=0,g=0,T=()=>{let s=e[m];s&&(i.src=s.src,i.alt=s.alt||s.caption||"Image",a&&(a.textContent=s.caption,a.hidden=!s.caption),r.forEach(c=>{c.textContent=`${m+1} / ${e.length}`}))},S=(s=0)=>{m=w(s,e.length),l=document.activeElement,T(),document.body.classList.add(n.bodyOpenClass),t.classList.add("is-open"),t.setAttribute("aria-hidden","false"),(t.querySelector("[data-lightbox-close]")||t.querySelector("button")||t).focus()},f=()=>{t.classList.remove("is-open"),t.setAttribute("aria-hidden","true"),document.body.classList.remove(n.bodyOpenClass),l instanceof HTMLElement&&l.focus()},x=()=>{u&&(m=w(m-1,e.length),T())},v=()=>{u&&(m=w(m+1,e.length),T())};return n.triggerImages&&e.forEach((s,c)=>{s.img.addEventListener("click",h=>{h.preventDefault(),S(c)}),s.img.addEventListener("keydown",h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),S(c))})}),p.forEach(s=>s.addEventListener("click",f)),b.forEach(s=>s.addEventListener("click",x)),y.forEach(s=>s.addEventListener("click",v)),t.addEventListener("click",s=>{let c=s.target;if(!(c instanceof Element))return;!c.closest("[data-lightbox-close], [data-lightbox-prev], [data-lightbox-next], [data-lightbox-image], [data-lightbox-caption], [data-lightbox-counter], [data-lightbox-pagination], button, a, img, video, iframe")&&t.contains(c)&&f()}),E.addEventListener("touchstart",s=>{let c=s.changedTouches[0];o=c.clientX,g=c.clientY},{passive:!0}),E.addEventListener("touchend",s=>{let c=s.changedTouches[0],h=c.clientX-o,V=c.clientY-g;Math.abs(h)>45&&Math.abs(h)>Math.abs(V)&&(h>0?x():v())},{passive:!0}),document.addEventListener("keydown",s=>{t.classList.contains("is-open")&&(s.key==="Escape"&&f(),s.key==="ArrowLeft"&&x(),s.key==="ArrowRight"&&v())}),{open:S,close:f}}function w(t,e){return e?(t%e+e)%e:0}function ee(t,e){t.forEach(n=>{n.hidden=e,n.setAttribute("aria-hidden",String(e)),e?n.style.setProperty("display","none","important"):n.style.removeProperty("display")})}function te(t){let e=t.closest("a[href]"),n=e?.getAttribute("href")||"";return z.test(n)?e?.href||"":t.currentSrc||t.src}function ne(t){return(t.closest("figure")?.querySelector("figcaption")?.textContent||t.alt||"").trim()}var U='[data-history-timeline="component"], .history-timeline_component',ie=".section_history-timeline",re=".history-timeline_swiper.swiper",$=".history-timeline_slide.swiper-slide",ae=".history-timeline_nav-swiper.swiper",N=".history-timeline_nav-swiper-wrapper.swiper-wrapper",oe='[data-history-timeline="nav-template"], .history-timeline_nav-swiper-slide.swiper-slide',se="history-timeline_nav-swiper-slide swiper-slide",le='[data-slider-el="nav-prev"]',ce='[data-slider-el="nav-next"]',de="[data-history-year], .history-timeline_slide-overlay_number",ue="[data-lightbox-gallery]",me="[data-lightbox-template], [data-newsletter-lightbox-template]",he=".history-timeline_slide-image",pe='[data-history-timeline="read-more"]',ge='[data-history-timeline="read-more-text"]',Ee=".button_text",O="history-timeline-read-more-styles",q=4,F=400,P="https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js",be=700,ye=3500,k="historyTimelineInitialised",L="is-active",B="is-previous",D="is-next",Te="is-disabled",fe="historyTimelineDuration",Le="historyTimelineImageDuration",A=class{component;section;slides;speed;imageRotationDelay;mainSwiper=null;navSwiper=null;imageRotationTimer=null;constructor(e){this.component=e,this.section=e.closest(ie)||e,this.slides=this.getSlides(),this.speed=G(e.dataset[fe],be),this.imageRotationDelay=G(e.dataset[Le],ye)}init(){if(this.component.dataset[k]==="true")return;let e=this.component.querySelector(re),n=this.section.querySelector(ae),i=this.section.querySelector(N);if(!e||!n||!i||!this.slides.length){console.warn("Skipping invalid history timeline component",this.component);return}this.component.dataset[k]="true",this.buildYearNavigation(i),this.initNavigationEvents(i),this.initLightboxGalleries(),this.initReadMoreControls(),this.initImageStates(),this.initSwipers(e,n),this.syncToSlide(0,0)}getSlides(){return Array.from(this.component.querySelectorAll($)).map(e=>({el:e,year:Se(e),images:Array.from(e.querySelectorAll(he)),imageIndex:0}))}buildYearNavigation(e){let n=e.querySelector(oe),i=this.slides.map((a,r)=>this.createNavSlide(a.year,r,n));e.replaceChildren(...i)}createNavSlide(e,n,i){let a=i?i.cloneNode(!0):document.createElement("button");return a.className=i?.className||se,a.removeAttribute("data-history-timeline"),a.dataset.historyYear=e,a.dataset.historyIndex=String(n),a.setAttribute("role","button"),a.setAttribute("tabindex","0"),a.setAttribute("aria-label",`Go to ${e}`),xe(a,e),a}initNavigationEvents(e){let n=i=>{let a=i.target;if(!(a instanceof Element))return;let r=a.closest(".swiper-slide[data-history-index]");if(!r||!e.contains(r))return;let d=Number(r.dataset.historyIndex);Number.isInteger(d)&&this.mainSwiper?.slideTo(d,this.speed)};e.addEventListener("click",n),e.addEventListener("keydown",i=>{i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),n(i))})}initLightboxGalleries(){let e=this.section.querySelector(me);this.slides.forEach(n=>{n.el.querySelectorAll(ue).forEach(i=>{C({root:i,template:e,label:i.getAttribute("aria-label")||`${n.year} history image gallery`})})})}initReadMoreControls(){let e=Array.from(this.component.querySelectorAll(pe)).map(r=>ve(r)).filter(r=>!!r);if(!e.length)return;let n=0,i=()=>e.forEach(r=>r()),a=()=>{window.cancelAnimationFrame(n),n=window.requestAnimationFrame(i)};a(),document.fonts?.ready.then(a),window.addEventListener("resize",a)}initImageStates(){this.slides.forEach(e=>{e.images.forEach((n,i)=>n.classList.toggle(L,i===0)),e.imageIndex=0})}initSwipers(e,n){let i=this.section.querySelector(le),a=this.section.querySelector(ce);this.navSwiper=new Swiper(n,{loop:!1,slidesPerView:"auto",centeredSlides:!1,slideToClickedSlide:!1,spaceBetween:0,speed:this.speed,watchSlidesProgress:!0,slidePrevClass:B,slideNextClass:D,a11y:{enabled:!0}}),this.mainSwiper=new Swiper(e,{loop:!1,speed:this.speed,spaceBetween:0,slidesPerView:1,navigation:i&&a?{nextEl:a,prevEl:i,disabledClass:Te}:!1,slideActiveClass:L,slidePrevClass:B,slideNextClass:D,a11y:{enabled:!0}}),this.mainSwiper.on("slideChange",()=>this.syncToSlide(this.mainSwiper?.realIndex||0));let r=this.navSwiper,d=null;r.on("sliderFirstMove",()=>{d=r.realIndex}),r.on("touchEnd",()=>{let p=d;d=null,p!==null&&window.requestAnimationFrame(()=>{r.realIndex!==p&&this.syncMainToNav()})})}syncMainToNav(){if(!this.navSwiper||!this.mainSwiper)return;let e=this.navSwiper.realIndex;this.updateNavState(e),this.mainSwiper.realIndex!==e&&this.mainSwiper.slideTo(e,this.speed)}syncToSlide(e,n=this.speed){this.updateNavState(e),this.syncNavRail(e,n),this.resetImageRotation(e)}syncNavRail(e,n){!this.navSwiper||!this.slides.length||this.navSwiper.slideTo(e,n,!1)}updateNavState(e){this.section.querySelectorAll(`${N} > .swiper-slide`).forEach(n=>{let i=Number(n.dataset.historyIndex)===e;n.classList.toggle(L,i),n.setAttribute("aria-current",i?"true":"false")})}resetImageRotation(e){this.imageRotationTimer&&(window.clearInterval(this.imageRotationTimer),this.imageRotationTimer=null);let n=this.slides[e];!n||n.images.length<2||(n.imageIndex=0,this.setActiveImage(n,0),this.imageRotationTimer=window.setInterval(()=>{n.imageIndex=(n.imageIndex+1)%n.images.length,this.setActiveImage(n,n.imageIndex)},this.imageRotationDelay))}setActiveImage(e,n){e.images.forEach((i,a)=>i.classList.toggle(L,a===n))}};function G(t,e){let n=Number(t);return Number.isFinite(n)&&n>0?n:e}function Se(t){let e=t.dataset.historyYear?.trim(),n=t.querySelector(de)?.textContent?.trim();return e||n||""}function xe(t,e){let n=t.querySelector("[data-history-year]");if(n){n.textContent=e,n.dataset.historyYear=e;return}let i=Array.from(t.children).find(a=>a instanceof HTMLElement&&!!a.textContent?.trim());if(i){i.textContent=e;return}t.textContent=e}var Y=0;function ve(t){let e=t instanceof HTMLButtonElement?t:t.querySelector("button");if(!e||e.dataset.historyReadMoreInitialised==="true")return null;let n=e.closest($),i=e.closest(".button_component")||e,r=n?.querySelector(ge)||i.previousElementSibling;if(!(r instanceof HTMLElement))return console.warn("Skipping history read more control without adjacent text",e),null;let d=e.querySelector(Ee),p=d?.textContent?.trim()||"Read more",b=e.dataset.historyReadMoreExpandedLabel?.trim()||"Read less",y=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,E=0,u=0;Y+=1,r.id||=`history-read-more-${Y}`,r.dataset.historyReadMoreText="true",i.dataset.historyReadMoreContainer="true",e.dataset.historyReadMoreInitialised="true",e.type="button",e.setAttribute("aria-controls",r.id);let m=o=>{e.setAttribute("aria-expanded",String(o)),e.setAttribute("aria-label",o?b:p),d&&(d.textContent=o?b:p)},l=o=>{r.dataset.historyReadMoreExpanded=String(o),m(o)};return l(!1),e.addEventListener("click",()=>{let o=e.getAttribute("aria-expanded")!=="true";if(window.clearTimeout(u),y||!E){r.style.maxHeight="",r.style.overflow="",l(o);return}let g=r.getBoundingClientRect().height;r.style.maxHeight=`${g}px`,r.style.overflow="hidden",o?l(!0):m(!1);let T=o?r.scrollHeight:E;r.getBoundingClientRect(),window.requestAnimationFrame(()=>{r.style.maxHeight=`${T}px`}),u=window.setTimeout(()=>{o||(r.dataset.historyReadMoreExpanded="false"),r.style.maxHeight="",r.style.overflow="",u=0},F)}),()=>{let o=e.getAttribute("aria-expanded")==="true";window.clearTimeout(u),u=0,r.style.maxHeight="",r.style.overflow="",l(!1),i.hidden=!1;let g=r.scrollHeight>r.clientHeight+1;E=r.clientHeight,i.hidden=!g,l(g&&o)}}function we(){if(document.getElementById(O))return;let t=document.createElement("style");t.id=O,t.textContent=`
    [data-history-read-more-text="true"] {
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: ${q};
      line-clamp: ${q};
      overflow: hidden;
      transition: max-height ${F}ms cubic-bezier(0.19, 1, 0.22, 1);
    }

    [data-history-read-more-text="true"][data-history-read-more-expanded="true"] {
      display: block;
      -webkit-line-clamp: unset;
      line-clamp: unset;
      overflow: visible;
    }

    [data-history-read-more-container="true"][hidden] {
      display: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      [data-history-read-more-text="true"] {
        transition: none;
      }
    }
  `,document.head.appendChild(t)}function M(){return!!document.querySelector(U)}var _=null;function H(){return typeof Swiper<"u"}function I(){!M()||!H()||(we(),document.querySelectorAll(U).forEach(t=>new A(t).init()))}function _e(t,e){return H()?Promise.resolve():new Promise((n,i)=>{let a=document.createElement("script");a.src=t,a.defer=!0,a.onload=()=>{e&&document.dispatchEvent(new CustomEvent(`scriptLoaded:${e}`,{detail:{url:t,name:e,scriptName:e}})),n()},a.onerror=()=>i(new Error(`Failed to load script: ${t}`)),document.head.appendChild(a)})}function X(){if(H()){I();return}_=_||(window.loadScript?window.loadScript(P,{placement:"head",scriptName:"swiper"}):_e(P,"swiper")),_.then(I).catch(t=>{console.error("Failed to load Swiper JS for history timeline",t)})}document.addEventListener("scriptLoaded:swiper",I);document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{M()&&X()}):M()&&X();})();
