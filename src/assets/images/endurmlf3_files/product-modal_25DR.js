import{r as m}from"./_focus.PPcZROwu.js?v=26c26717ad";import{M as p}from"./modal-dialog.js?v=57bdb02257";import"./media-controls.js?v=e7ebf3287d";customElements.get("product-modal")||customElements.define("product-modal",class extends p{constructor(){super();const e=this.querySelector('script[type="application/json"]');e&&(this.mediaData=JSON.parse(e.innerHTML),this.observerEnabled=!1)}show(e){super.show(e),this.showActiveMedia()}initializeIntersectionObserver(e){const s=this.querySelector(`[data-media-id="${e}"]`);if(!s)return;const i={root:this.querySelector(".product-media-modal__content"),rootMargin:"0px 0px 0px 0px",threshold:.5},o=r=>{r.forEach(t=>{if(!this.observerEnabled||!t.isIntersecting)return;const a=t.target.getAttribute("data-media-id"),d=this.mediaData.media.findIndex(l=>l.id===a),n=this.mediaData.media[d+1];n&&!this.querySelector(`[data-media-id="${n.id}"]`)&&this.createMedia(n,!1).then(()=>{requestAnimationFrame(()=>{const l=this.querySelector(`[data-media-id="${n.id}"]`);l&&this.observer&&this.observerEnabled&&this.observer.observe(l)})});const c=this.mediaData.media[d-1];c&&!this.querySelector(`[data-media-id="${c.id}"]`)&&this.createMedia(c,!1,!0).then(()=>{requestAnimationFrame(()=>{const l=this.querySelector(`[data-media-id="${c.id}"]`);l&&this.observer&&this.observerEnabled&&this.observer.observe(l)})})})};this.observer||(this.observer=new IntersectionObserver(o,i)),requestAnimationFrame(()=>{requestAnimationFrame(()=>{s&&this.observer&&this.observer.observe(s)})})}createMedia(e,s=!1,i=!1){const o=document.createElement("div");o.classList.add("product-media-modal__image","product-media-modal__appended-image"),o.setAttribute("data-media-id",e.id);const r=this.querySelector(".product-media-modal__content");if(i?r.prepend(o):r.appendChild(o),o.innerHTML=`
          <div class="media-loading" style="
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 400px;
            background: #f5f5f5;
          ">
            <div class="spinner" style="
              width: 50px;
              height: 50px;
              border: 4px solid #e0e0e0;
              border-top-color: #333;
              border-radius: 50%;
              animation: spin 0.8s linear infinite;
            "></div>
          </div>
        `,!document.getElementById("modal-spinner-styles")){const t=document.createElement("style");t.id="modal-spinner-styles",t.textContent=`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `,document.head.appendChild(t)}if(e.type==="image"){const t=new Image;t.alt=e.alt,t.style.cssText="width: 100%; height: auto; display: block;",t.onload=()=>{o.innerHTML="",o.appendChild(t)},t.onerror=()=>{o.innerHTML='<p style="text-align: center; padding: 2rem; color: #666;">Failed to load image</p>'},window.matchMedia("(max-width: 1024px)").matches?t.src=e.src_mobile:t.src=e.src}else if(e.type==="video"){const t=document.createElement("video");t.setAttribute("playsinline","playsinline"),t.setAttribute("controls","controls"),t.setAttribute("autoplay","autoplay"),t.setAttribute("preload","metadata"),t.setAttribute("muted","muted"),t.style.cssText="width: 100%; height: auto; display: block;",t.innerHTML=`
            <source src="${e.src}" type="video/mp4">
            Your browser does not support the video tag.
          `,o.innerHTML="",o.appendChild(t)}return s&&this.observer.observe(o),Promise.resolve()}hide(){super.hide(),document.body.classList.remove("overflow-hidden"),document.body.dispatchEvent(new CustomEvent("modalClosed")),this.removeAttribute("open"),m(this.openedBy.closest(".swiper.swiper-initialized")||this.openedBy),this.observerEnabled=!1;const e=this.querySelectorAll(".product-media-modal__appended-image");e.forEach(s=>{s.remove()}),document.activeElement.blur(),this.observer&&e.length>0&&this.observer.unobserve(e[e.length-1])}showActiveMedia(){const e=this.openedBy.getAttribute("data-media-id");if(e){const s=this.mediaData.media.findIndex(i=>i.id===e);if(s!==-1){const i=this.querySelector(".product-media-modal__content"),o=[this.mediaData.media[s],...this.mediaData.media.slice(s+1),...this.mediaData.media.slice(0,s)];if(!document.getElementById("modal-spinner-styles")){const r=document.createElement("style");r.id="modal-spinner-styles",r.textContent=`
                @keyframes spin-modal {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `,document.head.appendChild(r)}o.forEach((r,t)=>{const a=document.createElement("div");a.classList.add("product-media-modal__image","product-media-modal__appended-image"),a.setAttribute("data-media-id",r.id),a.innerHTML=`
                <div class="media-loading" style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  min-height: 400px;
                  background: #f5f5f5;
                ">
                  <div class="spinner" style="
                    width: 50px;
                    height: 50px;
                    border: 4px solid #e0e0e0;
                    border-top-color: #333;
                    border-radius: 50%;
                    animation: spin-modal 0.8s linear infinite;
                    display: block;
                  "></div>
                </div>
              `,i.appendChild(a),t===0&&(a.classList.add("active"),this.loadMediaContent(r,a))}),i.scrollTop=0,setTimeout(()=>{this.loadVisibleMedia(),this.observerEnabled=!0,this.initializeScrollObserver()},100)}}}loadVisibleMedia(){const e=this.querySelector(".product-media-modal__content");if(!e)return;const s=e.getBoundingClientRect();this.querySelectorAll(".product-media-modal__image").forEach(o=>{if(o.querySelector("img, video"))return;const r=o.getBoundingClientRect();if(r.top<s.bottom+100&&r.bottom>s.top-100){const a=o.getAttribute("data-media-id"),d=this.mediaData.media.find(n=>n.id===a);d&&this.loadMediaContent(d,o)}})}loadMediaContent(e,s){if(e.type==="image"){const i=new Image;i.alt=e.alt,i.style.cssText="width: 100%; height: auto; display: block;",i.onload=()=>{s.innerHTML="",s.appendChild(i)},i.onerror=()=>{s.innerHTML='<p style="text-align: center; padding: 2rem; color: #666;">Failed to load image</p>'},window.matchMedia("(max-width: 1024px)").matches?i.src=e.src_mobile:i.src=e.src}else if(e.type==="video"){const i=document.createElement("video");i.setAttribute("playsinline","playsinline"),i.setAttribute("controls","controls"),i.setAttribute("autoplay","autoplay"),i.setAttribute("preload","metadata"),i.setAttribute("muted","muted"),i.style.cssText="width: 100%; height: auto; display: block;",i.innerHTML=`
            <source src="${e.src}" type="video/mp4">
            Your browser does not support the video tag.
          `,s.innerHTML="",s.appendChild(i)}}initializeScrollObserver(){const e={root:this.querySelector(".product-media-modal__content"),rootMargin:"100px 0px 100px 0px",threshold:.01},s=o=>{o.forEach(r=>{if(!this.observerEnabled||!r.isIntersecting)return;const t=r.target,a=t.getAttribute("data-media-id");if(t.querySelector("img, video"))return;const d=this.mediaData.media.find(n=>n.id===a);d&&(this.loadMediaContent(d,t),this.observer.unobserve(t))})};this.observer||(this.observer=new IntersectionObserver(s,e)),this.querySelectorAll(".product-media-modal__image").forEach(o=>{this.observer.observe(o)})}});
