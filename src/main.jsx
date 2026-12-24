import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';

const collections=[
 {name:'Bridal Banarasi',desc:'Rich zari, wedding reds & heirloom weaves',img:'images/hero.jpg'},
 {name:'Pure Silk',desc:'Katan & soft silk with golden borders',img:'images/saree4.jpg'},
 {name:'Festive Edit',desc:'Bright colours for every celebration',img:'images/saree3.jpg'},
 {name:'Designer Drapes',desc:'Modern drapes, traditional soul',img:'images/saree6.jpg'},
];
const products=[
 {name:'Vermilion Banarasi Silk Saree',cat:'Bridal Banarasi',price:'₹12,499',old:'₹16,999',img:'images/hero.jpg',tag:'Bestseller'},
 {name:'Wedding Red Katan Silk Saree',cat:'Pure Silk',price:'₹9,999',old:'₹13,499',img:'images/saree2.jpg',tag:'New Arrival'},
 {name:'Scarlet Zari Border Saree',cat:'Festive Edit',price:'₹6,499',old:'₹8,999',img:'images/saree3.jpg',tag:''},
 {name:'Pastel Dual-Tone Silk Saree',cat:'Designer Drapes',price:'₹7,899',old:'₹10,499',img:'images/saree4.jpg',tag:'Trending'},
 {name:'Royal Purple Brocade Saree',cat:'Pure Silk',price:'₹8,499',old:'₹11,999',img:'images/saree5.jpg',tag:''},
 {name:'Rose Pink Kanjivaram Style Saree',cat:'Bridal Banarasi',price:'₹10,999',old:'₹14,999',img:'images/saree6.jpg',tag:'Premium'},
 {name:'Lavender Floral Zari Saree',cat:'Designer Drapes',price:'₹5,999',old:'₹7,999',img:'images/saree7.jpg',tag:''},
 {name:'Crimson Paisley Silk Saree',cat:'Festive Edit',price:'₹7,499',old:'₹9,999',img:'images/saree8.jpg',tag:'New Arrival'},
];
const reviews=[
 {text:'Wedding mate Banarasi saree lidhi — quality ane zari work banne ekdam premium. Rajula ma aavi collection bija kyaay nathi mali.',name:'Priya Patel',place:'Rajula'},
 {text:'Mummy mate silk saree leva gaya hata, staff e badha options shanti thi batavya. Price pan bilkul reasonable.',name:'Kajal Shah',place:'Amreli'},
 {text:'Festival collection bahu j saras chhe. Darek var navu design male chhe, etle amaru family ahiya thi j le chhe.',name:'Meera Desai',place:'Rajula'},
];
const wa='#'; // WhatsApp number to be added by store

function App(){
 const [menu,setMenu]=useState(false);
 const [filter,setFilter]=useState('All');
 const cats=['All',...new Set(products.map(p=>p.cat))];
 const shown=filter==='All'?products:products.filter(p=>p.cat===filter);
 return <div>
  <div className="topbar">✦ Festive Collection Now Live &nbsp;•&nbsp; Premium Sarees in Rajula ✦</div>
  <header>
    <a className="logo" href="#"><span className="mark">જ</span><span>Jalaram <em>Selection</em><small>PREMIUM SAREE STORE • RAJULA</small></span></a>
    <nav className={menu?'open':''}>
      {['Collections','Shop','About','Reviews','Visit Us'].map(x=><a key={x} href={'#'+x.toLowerCase().replace(' ','-')} onClick={()=>setMenu(false)}>{x}</a>)}
      <a className="btn small" href={wa}>WhatsApp Order</a>
    </nav>
    <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu">☰</button>
  </header>

  <section className="hero">
    <div className="hero-text">
      <p className="eyebrow">✦ Rajula's Premium Saree Destination</p>
      <h1>Drape Yourself in <em>Timeless Elegance</em></h1>
      <p>Banarasi, pure silk, bridal & festive sarees — handpicked weaves with rich zari work, now at Jalaram Selection, Rajula.</p>
      <div className="cta"><a className="btn" href="#shop">Shop Collection</a><a className="btn ghost" href="#visit-us">Visit Store</a></div>
      <div className="stats"><div><b>500+</b><span>Designs</span></div><div><b>Premium</b><span>Silk & Zari</span></div><div><b>Rajula</b><span>Amreli</span></div></div>
    </div>
    <div className="hero-img"><img src="images/hero.jpg" alt="Premium red Banarasi saree"/><div className="badge">Bridal Edit<br/><b>From ₹6,499*</b></div></div>
  </section>

  <section id="collections" className="section">
    <p className="eyebrow center">Curated For You</p><h2>Shop by Collection</h2>
    <div className="grid4">{collections.map(c=><a className="cat" href="#shop" key={c.name}><img src={c.img} alt={c.name}/><div><h3>{c.name}</h3><p>{c.desc}</p><span>Explore →</span></div></a>)}</div>
  </section>

  <section id="shop" className="section alt">
    <p className="eyebrow center">Handpicked Favourites</p><h2>Featured Sarees</h2>
    <div className="filters">{cats.map(c=><button key={c} className={filter===c?'active':''} onClick={()=>setFilter(c)}>{c}</button>)}</div>
    <div className="grid4">{shown.map(p=><article className="card" key={p.name}>
      <div className="card-img"><img src={p.img} alt={p.name}/>{p.tag&&<span className="tag">{p.tag}</span>}</div>
      <div className="card-body"><small>{p.cat}</small><h3>{p.name}</h3>
      <p className="price">{p.price} <s>{p.old}</s></p>
      <a className="btn small full" href={wa}>Order on WhatsApp</a></div></article>)}</div>
    <p className="note">*Prices illustrative — demo concept. Visit store for latest collection & prices.</p>
  </section>

  <section id="about" className="section split">
    <img src="images/store.jpg" alt="Jalaram Selection saree store"/>
    <div><p className="eyebrow">Our Story</p><h2 className="left">A Legacy of Grace, Woven in Rajula</h2>
    <p>Jalaram Selection brings premium sarees to the heart of Rajula, Amreli — from bridal Banarasi and pure silk to everyday festive drapes. Every saree is chosen for its fabric, fall and fine zari detailing, so you look your best on your special day.</p>
    <ul className="ticks"><li>Handpicked premium weaves</li><li>Bridal & festive specialists</li><li>Honest pricing, personal guidance</li><li>New designs every season</li></ul>
    <a className="btn" href="#visit-us">Visit Our Store</a></div>
  </section>

  <section className="section alt"><p className="eyebrow center">Why Jalaram Selection</p><h2>The Premium Difference</h2>
    <div className="grid4 why">
      {[['✦','Premium Fabric','Pure silk & rich zari, checked piece by piece.'],['♡','Personal Styling','We help you pick the drape that suits you best.'],['₹','Honest Prices','Premium quality at fair, transparent prices.'],['⌂','In Your Town','Rajula ma j — no need to travel far for bridal shopping.']].map(x=><div className="why-card" key={x[1]}><span>{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}
    </div></section>

  <section id="reviews" className="section"><p className="eyebrow center">Customer Love</p><h2>What Our Customers Say</h2>
    <div className="grid3">{reviews.map(r=><blockquote key={r.name}><div className="stars">★★★★★</div><p>“{r.text}”</p><footer><b>{r.name}</b><span>{r.place}</span></footer></blockquote>)}</div></section>

  <section className="banner"><img src="images/saree2.jpg" alt="Bridal saree"/><div><p className="eyebrow light">Wedding Season</p><h2 className="left light">Your Bridal Saree Awaits</h2><p>Book a personal bridal consultation at our Rajula store.</p><a className="btn gold" href={wa}>Chat on WhatsApp</a></div></section>

  <section id="visit-us" className="section split">
    <div><p className="eyebrow">Visit Us</p><h2 className="left">Jalaram Selection</h2>
    <p className="info">📍 Rajula, Amreli — 36550<br/>🕙 Open All Days<br/>💬 WhatsApp ordering available</p>
    <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Rajula+Amreli+Gujarat" target="_blank" rel="noreferrer">Get Directions</a></div>
    <iframe title="Rajula map" src="https://www.google.com/maps?q=Rajula,+Amreli,+Gujarat&output=embed" loading="lazy"></iframe>
  </section>

  <footer>
    <div className="foot-grid">
      <div><h3>Jalaram <em>Selection</em></h3><p>Premium saree store in Rajula, Amreli. Banarasi, silk, bridal & festive sarees.</p></div>
      <div><h4>Collections</h4>{collections.map(c=><a href="#shop" key={c.name}>{c.name}</a>)}</div>
      <div><h4>Quick Links</h4><a href="#about">About Us</a><a href="#reviews">Reviews</a><a href="#visit-us">Visit Us</a></div>
      <div><h4>Store</h4><p>Rajula, Amreli — 36550<br/>Open All Days</p></div>
    </div>
    <p className="copy">© {new Date().getFullYear()} Jalaram Selection, Rajula. Demo concept • Prices illustrative.</p>
  </footer>
  <a className="wa-float" href={wa} aria-label="WhatsApp">💬</a>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
