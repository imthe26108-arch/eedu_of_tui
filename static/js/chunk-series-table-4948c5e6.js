System.register([],function(h){"use strict";return{execute:function(){function o(i="Error loading data",e="Unable to render chart."){return`<div class="blankslate color-bg-tertiary rounded-1 d-flex flex-column flex-items-center flex-justify-center height-full">
  <svg
    aria-hidden="true"
    height="24"
    viewBox="0 0 24 24"
    version="1.1"
    width="24"
    class="octicon octicon-graph blankslate-icon"
  >
    <path d="M2.5 2.75a.75.75 0 00-1.5 0v18.5c0 .414.336.75.75.75H20a.75.75 0 000-1.5H2.5V2.75z"></path>
    <path
      d="M22.28 7.78a.75.75 0 00-1.06-1.06l-5.72 5.72-3.72-3.72a.75.75 0 00-1.06 0l-6 6a.75.75 0 101.06 1.06l5.47-5.47 3.72 3.72a.75.75 0 001.06 0l6.25-6.25z"
    ></path>
  </svg>

  <h3 class="mb-1">${i}</h3>

  <p>${e}</p>
</div>`}class r extends HTMLElement{connectedCallback(){this.render()}static get observedAttributes(){return["series","error","loading"]}attributeChangedCallback(){this.handleAttributeChanged()}handleAttributeChanged(){this.render()}render(){if(this.error)return void(this.innerHTML=o(void 0,this.error));if(this.loading)return void(this.innerHTML=`<div class="blankslate color-bg-tertiary rounded-1 d-flex flex-column flex-items-center flex-justify-center height-full">
  <svg
    aria-hidden="true"
    height="24"
    viewBox="0 0 24 24"
    version="1.1"
    width="24"
    class="octicon octicon-graph blankslate-icon"
  >
    <path d="M2.5 2.75a.75.75 0 00-1.5 0v18.5c0 .414.336.75.75.75H20a.75.75 0 000-1.5H2.5V2.75z"></path>
    <path
      d="M22.28 7.78a.75.75 0 00-1.06-1.06l-5.72 5.72-3.72-3.72a.75.75 0 00-1.06 0l-6 6a.75.75 0 101.06 1.06l5.47-5.47 3.72 3.72a.75.75 0 001.06 0l6.25-6.25z"
    ></path>
  </svg>

  <h3 class="my-2">Loading <span class="AnimatedEllipsis"></span></h3>
</div>`);const e=this.series;if(!e)return void(this.innerHTML=`<div class="blankslate color-bg-tertiary rounded-1 d-flex flex-column flex-items-center flex-justify-center height-full">
  <svg
    aria-hidden="true"
    height="24"
    viewBox="0 0 24 24"
    version="1.1"
    width="24"
    class="octicon octicon-graph blankslate-icon"
  >
    <path d="M2.5 2.75a.75.75 0 00-1.5 0v18.5c0 .414.336.75.75.75H20a.75.75 0 000-1.5H2.5V2.75z"></path>
    <path
      d="M22.28 7.78a.75.75 0 00-1.06-1.06l-5.72 5.72-3.72-3.72a.75.75 0 00-1.06 0l-6 6a.75.75 0 101.06 1.06l5.47-5.47 3.72 3.72a.75.75 0 001.06 0l6.25-6.25z"
    ></path>
  </svg>

  <h3 class="mb-1">No data available</h3>

  <p>No results were returned.</p>
</div>`);if(!this.validateInput())throw this.innerHTML=o(void 0,Array.isArray(e)&&e.filter(t=>t[1]===null).length>0?"Data cannot contain null values":void 0),new d("Malformed input. Failed to render component");const n=e[0].reduce((t,a,l)=>`${t}<th>${a}</th>${l===e[0].length-1?"</tr>":""}`,"<tr>");e.shift();const s=e.reduce((t,a,l)=>t+a.reduce((c,u,g)=>`${c}<td>${u}</td>${g===e[l].length-1?"</tr>":""}`,"<tr>"),"");this.innerHTML=`<table>${n}${s}</table>`}get series(){const e=this.getAttribute("series");return e?JSON.parse(decodeURI(e)):null}set series(e){e?this.setAttribute("series",encodeURI(JSON.stringify(e))):this.removeAttribute("series")}get error(){const e=this.getAttribute("error");return e?decodeURI(e):null}set error(e){e?this.setAttribute("error",encodeURI(e)):this.removeAttribute("error")}get loading(){return this.hasAttribute("loading")}set loading(e){e?this.setAttribute("loading",""):this.removeAttribute("loading")}validateInput(){let e=!0;const n=this.series;if(!n)return e;const s=n.slice(1);for(const t of s)if(t.length===0&&(e=!1),t.length!==n[0].length){e=!1;break}return e}}h("default",r);class d extends Error{constructor(e){super(e),this.name="SeriesTableError"}}window.customElements.get("series-table")||(window.SeriesTableElement=r,window.SeriesTableError=d,window.customElements.define("series-table",r))}}});
//# sourceMappingURL=chunk-series-table-ec79a022.js.map
