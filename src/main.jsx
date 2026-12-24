import React, {useState, useEffect, useMemo} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
import './shop.css';
import './premium.css';

const IMG=['images/hero.jpg','images/saree2.jpg','images/saree3.jpg','images/saree4.jpg','images/saree5.jpg','images/saree6.jpg','images/saree7.jpg','images/saree8.jpg'];
const seed=[
 ['Vermilion Banarasi Silk Saree','Bridal Banarasi','Red','Banarasi Silk',12499,16999,0,'Bestseller',14],
 ['Wedding Red Katan Silk Saree','Pure Silk','Red','Katan Silk',9999,13499,1,'New Arrival',9],
 ['Scarlet Zari Border Saree','Festive Edit','Red','Soft Silk',6499,8999,2,'',22],
 ['Pastel Dual-Tone Silk Saree','Designer Drapes','Pastel','Soft Silk',7899,10499,3,'Trending',11],
 ['Royal Purple Brocade Saree','Pure Silk','Purple','Brocade Silk',8499,11999,4,'',7],
 ['Rose Pink Kanjivaram Style Saree','Bridal Banarasi','Pink','Kanjivaram Silk',10999,14999,5,'Premium',6],
 ['Lavender Floral Zari Saree','Designer Drapes','Lavender','Georgette Silk',5999,7999,6,'',18],
 ['Crimson Paisley Silk Saree','Festive Edit','Red','Banarasi Silk',7499,9999,7,'New Arrival',13],
 ['Maroon Heirloom Bridal Saree','Bridal Banarasi','Maroon','Banarasi Silk',14999,19999,1,'Premium',4],
 ['Golden Border Festive Silk','Festive Edit','Gold','Katan Silk',6999,9499,3,'Trending',16],
 ['Blush Pink Designer Drape','Designer Drapes','Pink','Soft Silk',5599,7499,5,'',20],
 ['Deep Purple Wedding Silk','Pure Silk','Purple','Pure Silk',11499,15499,4,'Bestseller',5],
 ['Ruby Red Reception Saree','Bridal Banarasi','Red','Brocade Silk',13499,17999,0,'New Arrival',8],
 ['Mint Pastel Celebration Saree','Festive Edit','Pastel','Georgette Silk',4999,6999,6,'',25],
 ['Ivory Gold Kanjivaram Saree','Pure Silk','Gold','Kanjivaram Silk',12999,16999,7,'Premium',3],
 ['Wine Designer Zari Saree','Designer Drapes','Maroon','Banarasi Silk',8999,11999,2,'Trending',10],
].map((p,i)=>({id:i+1,name:p[0],cat:p[1],color:p[2],fabric:p[3],price:p[4],old:p[5],img:IMG[p[6]],tag:p[7],stock:p[8],
 desc:'Premium '+p[3].toLowerCase()+' saree with rich zari detailing, elegant fall and a matching blouse piece. Handpicked at Jalaram Selection, Rajula for weddings, festivals and special celebrations.'}));
const seedOrders=[
 {id:'JS1001',name:'Priya Patel',city:'Rajula',total:12499,status:'Delivered',items:'Vermilion Banarasi Silk Saree ×1',pay:'UPI',date:'22 Dec 2026'},
 {id:'JS1002',name:'Kajal Shah',city:'Amreli',total:6499,status:'Shipped',items:'Scarlet Zari Border Saree ×1',pay:'COD',date:'23 Dec 2026'},
 {id:'JS1003',name:'Meera Desai',city:'Rajula',total:15798,status:'Processing',items:'Pastel Dual-Tone Silk Saree ×2',pay:'UPI',date:'24 Dec 2026'},
];
const collections=[
 {name:'Bridal Banarasi',desc:'Rich zari, wedding reds & heirloom weaves',img:IMG[0]},
 {name:'Pure Silk',desc:'Katan & soft silk with golden borders',img:IMG[3]},
 {name:'Festive Edit',desc:'Bright colours for every celebration',img:IMG[2]},
 {name:'Designer Drapes',desc:'Modern drapes, traditional soul',img:IMG[5]},
];
const reviews=[
 {text:'Wedding mate Banarasi saree lidhi — quality ane zari work banne ekdam premium.',name:'Priya Patel',place:'Rajula'},
 {text:'Mummy mate silk saree leva gaya hata, badha options shanti thi batavya. Price pan reasonable.',name:'Kajal Shah',place:'Amreli'},
 {text:'Festival collection bahu j saras chhe. Darek var navu design male chhe.',name:'Meera Desai',place:'Rajula'},
];
const fmt=n=>'₹'+Number(n).toLocaleString('en-IN');
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch{return d}};


const I=({d,size=20,fill})=> <svg width={size} height={size} viewBox="0 0 24 24" fill={fill?'currentColor':'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>;
const Ic={
 search:<I d={<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>}/>,
 heart:<I d={<path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.6 0 3.1.9 4.1 2.3C13 5.9 14.5 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/>}/>,
 heartFill:<I fill d={<path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.9 5c1.6 0 3.1.9 4.1 2.3C13 5.9 14.5 5 16.1 5c2.5 0 4.4 2 4.4 4.6 0 3.7-3.5 6.9-8.5 10.9Z"/>}/>,
 bag:<I d={<><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.8H8a1.8 1.8 0 0 1-1.8-1.8L5 8Z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/></>}/>,
 menu:<I d={<path d="M4 7h16M4 12h16M4 17h10"/>}/>,
 home:<I d={<><path d="m4 11 8-7 8 7"/><path d="M6 9.5V20h12V9.5"/></>}/>,
 grid:<I d={<><rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/></>}/>,
 truck:<I size={26} d={<><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></>}/>,
 cash:<I size={26} d={<><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6.5 9.5h.01M17.5 14.5h.01"/></>}/>,
 phone:<I size={26} d={<><rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/></>}/>,
 refresh:<I size={26} d={<><path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 3v5h-5"/></>}/>,
 shield:<I size={26} d={<><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"/><path d="m9 12 2 2 4-4"/></>}/>,
 sparkle:<I size={26} d={<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3ZM19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/>}/>,
 star:<I size={15} fill d={<path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8L12 3Z"/>}/>,
 pin:<I size={18} d={<><path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></>}/>,
 clock:<I size={18} d={<><circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/></>}/>,
 filter:<I size={18} d={<path d="M4 6h16M7 12h10M10 18h4"/>}/>,
 check:<I size={40} d={<path d="m5 12.5 4.5 4.5L19 7.5"/>}/>,
 trash:<I size={17} d={<><path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/></>}/>,
 eye:<I size={18} d={<><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/></>}/>,
};

function App(){
 const [route,setRoute]=useState(location.hash||'#/');
 const [menu,setMenu]=useState(false);
 const [products,setProducts]=useState(()=>load('js-products',seed));
 const [cart,setCart]=useState(()=>load('js-cart',[]));
 const [wish,setWish]=useState(()=>load('js-wish',[]));
 const [orders,setOrders]=useState(()=>load('js-orders',seedOrders));
 const [toast,setToast]=useState('');
 const [lastOrder,setLastOrder]=useState(null);
 useEffect(()=>{const f=()=>{setRoute(location.hash||'#/');window.scrollTo(0,0)};addEventListener('hashchange',f);return()=>removeEventListener('hashchange',f)},[]);
 useEffect(()=>localStorage.setItem('js-products',JSON.stringify(products)),[products]);
 useEffect(()=>localStorage.setItem('js-cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('js-wish',JSON.stringify(wish)),[wish]);
 useEffect(()=>localStorage.setItem('js-orders',JSON.stringify(orders)),[orders]);
 const say=m=>{setToast(m);setTimeout(()=>setToast(''),2400)};
 const go=h=>{location.hash=h;setMenu(false)};
 const addCart=(p,q=1)=>{setCart(c=>{const e=c.find(x=>x.id===p.id);return e?c.map(x=>x.id===p.id?{...x,qty:x.qty+q}:x):[...c,{id:p.id,qty:q}]});say('Added to cart ✦')};
 const toggleWish=id=>{setWish(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);say(wish.includes(id)?'Removed from wishlist':'Saved to wishlist ♡')};
 const cartItems=cart.map(c=>({...products.find(p=>p.id===c.id),qty:c.qty})).filter(x=>x.name);
 const subtotal=cartItems.reduce((s,x)=>s+x.price*x.qty,0);
 const ctx={products,setProducts,cart,setCart,wish,toggleWish,addCart,go,say,cartItems,subtotal,orders,setOrders,setLastOrder,lastOrder};
 const parts=route.replace('#/','').split('/');
 let page;
 if(parts[0]==='shop')page=<Shop {...ctx} initCat={decodeURIComponent(parts[1]||'All')}/>;
 else if(parts[0]==='product')page=<Product {...ctx} id={+parts[1]}/>;
 else if(parts[0]==='cart')page=<Cart {...ctx}/>;
 else if(parts[0]==='checkout')page=<Checkout {...ctx}/>;
 else if(parts[0]==='confirm')page=<Confirm {...ctx}/>;
 else if(parts[0]==='wishlist')page=<Wishlist {...ctx}/>;
 else if(parts[0]==='admin')page=<Admin {...ctx}/>;
 else page=<Home {...ctx}/>;
 const count=cart.reduce((s,x)=>s+x.qty,0);
 return <div>
  <div className="topbar">✦ Free delivery on orders above ₹9,999 &nbsp;•&nbsp; COD & UPI available ✦</div>
  <header>
    <a className="logo" href="#/"><span className="mark">જ</span><span>Jalaram <em>Selection</em><small>PREMIUM SAREE STORE • RAJULA</small></span></a>
    <nav className={menu?'open':''}>
      <a href="#/">Home</a><a href="#/shop">Shop</a><a href="#/shop/Bridal%20Banarasi">Bridal</a><a href="#/wishlist">Wishlist</a><a href="#/admin">Admin Demo</a>
    </nav>
    <div className="head-icons">
      <button onClick={()=>go('#/shop')} aria-label="Search">{Ic.search}</button>
      <button onClick={()=>go('#/wishlist')} aria-label="Wishlist">{Ic.heart}{wish.length>0&&<b>{wish.length}</b>}</button>
      <button onClick={()=>go('#/cart')} aria-label="Cart">{Ic.bag}{count>0&&<b>{count}</b>}</button>
      <button className="burger" onClick={()=>setMenu(!menu)} aria-label="Menu">{Ic.menu}</button>
    </div>
  </header>
  {page}
  <footer>
    <div className="foot-grid">
      <div><h3>Jalaram <em>Selection</em></h3><p>Premium saree store in Rajula, Amreli. Banarasi, silk, bridal & festive sarees — now shop online.</p></div>
      <div><h4>Collections</h4>{collections.map(c=><a href={'#/shop/'+encodeURIComponent(c.name)} key={c.name}>{c.name}</a>)}</div>
      <div><h4>Shop</h4><a href="#/shop">All Sarees</a><a href="#/cart">My Cart</a><a href="#/wishlist">Wishlist</a><a href="#/admin">Admin Demo</a></div>
      <div><h4>Store</h4><p>Rajula, Amreli — 36550<br/>Open All Days<br/>COD • UPI • Home Delivery</p></div>
    </div>
    <p className="copy">© {new Date().getFullYear()} Jalaram Selection, Rajula. Demo store • Prices illustrative.</p>
  </footer>
  <nav className="mobile-nav">
    <a href="#/" >{Ic.home}<span>Home</span></a><a href="#/shop">{Ic.grid}<span>Shop</span></a><a href="#/wishlist">{Ic.heart}<span>Wishlist</span></a><a href="#/cart">{Ic.bag}<span>Cart{count?` (${count})`:''}</span></a>
  </nav>
  {toast&&<div className="toast">{toast}</div>}
 </div>
}

function Card({p,addCart,wish,toggleWish,go}){
 const off=Math.round((1-p.price/p.old)*100);
 return <article className="card">
  <div className="card-img" onClick={()=>go('#/product/'+p.id)}>
    <img src={p.img} alt={p.name}/>{p.tag&&<span className="tag">{p.tag}</span>}
    <button className={'heart'+(wish.includes(p.id)?' on':'')} onClick={e=>{e.stopPropagation();toggleWish(p.id)}} aria-label="Wishlist">{wish.includes(p.id)?Ic.heartFill:Ic.heart}</button>
    {p.stock<=5&&<span className="lowstock">Only {p.stock} left</span>}<span className="quickview">{Ic.eye} Quick View</span>
  </div>
  <div className="card-body"><small>{p.cat} • {p.color}</small>
    <h3 onClick={()=>go('#/product/'+p.id)}>{p.name}</h3>
    <p className="price">{fmt(p.price)} <s>{fmt(p.old)}</s> <span className="off">{off}% off</span></p>
    <div className="card-btns"><button className="btn small" onClick={()=>addCart(p)}>Add to Cart</button>
    <button className="btn small ghost" onClick={()=>{addCart(p);go('#/cart')}}>Buy Now</button></div>
  </div></article>
}

function Home(ctx){
 return <main>
  <section className="hero">
    <div className="hero-text"><p className="eyebrow">✦ Rajula's Premium Saree Destination</p>
      <h1>Drape Yourself in <em>Timeless Elegance</em></h1>
      <p>Banarasi, pure silk, bridal & festive sarees — shop online with cart, COD & UPI, or visit us in Rajula.</p>
      <div className="cta"><a className="btn" href="#/shop">Shop Online</a><a className="btn ghost" href="#visit">Visit Store</a></div>
      <div className="stats"><div><b>500+</b><span>Designs</span></div><div><b>COD</b><span>+ UPI</span></div><div><b>Home</b><span>Delivery</span></div></div>
    </div>
    <div className="hero-img"><img src={IMG[0]} alt="Premium red Banarasi saree"/><div className="badge">Bridal Edit<br/><b>From ₹4,999*</b></div></div>
  </section>
  <div className="perks">{[[Ic.truck,'Home Delivery','Free above ₹9,999'],[Ic.cash,'COD Available','Pay at your door'],[Ic.phone,'UPI Payment','GPay / PhonePe / Paytm'],[Ic.refresh,'Easy Exchange','Within 7 days*']].map(x=><div key={x[1]}><span className="perk-ic">{x[0]}</span><div><b>{x[1]}</b><small>{x[2]}</small></div></div>)}</div>
  <section className="section"><p className="eyebrow center">Curated For You</p><h2>Shop by Collection</h2>
    <div className="grid4">{collections.map(c=><a className="cat" href={'#/shop/'+encodeURIComponent(c.name)} key={c.name}><img src={c.img} alt={c.name}/><div><h3>{c.name}</h3><p>{c.desc}</p><span>Shop Now →</span></div></a>)}</div></section>
  <section className="section alt"><p className="eyebrow center">Handpicked Favourites</p><h2>Bestselling Sarees</h2>
    <div className="grid4">{ctx.products.slice(0,8).map(p=><Card key={p.id} p={p} {...ctx}/>)}</div>
    <p className="center-btn"><a className="btn" href="#/shop">View All Sarees</a></p>
    <p className="note">*Prices illustrative — demo store.</p></section>
  <section className="section split"><img src="images/store.jpg" alt="Jalaram Selection store"/>
    <div><p className="eyebrow">Our Story</p><h2 className="left">A Legacy of Grace, Woven in Rajula</h2>
    <p>Jalaram Selection brings premium sarees to the heart of Rajula, Amreli — from bridal Banarasi and pure silk to festive drapes, now with full online shopping.</p>
    <ul className="ticks"><li>Handpicked premium weaves</li><li>Bridal & festive specialists</li><li>Online cart, COD & UPI checkout</li><li>New designs every season</li></ul>
    <a className="btn" href="#/shop">Start Shopping</a></div></section>
  <section className="section trust"><p className="eyebrow center">Shop With Confidence</p><h2>Why Customers Trust Us</h2>
    <div className="grid4 why">
      {[[Ic.shield,'Quality Checked','Every saree is checked piece by piece before dispatch.'],[Ic.cash,'COD & UPI','Pay cash on delivery or securely via UPI.'],[Ic.truck,'Fast Home Delivery','Delivered to your doorstep across Gujarat.'],[Ic.sparkle,'Premium Collection','Handpicked Banarasi, silk & bridal weaves.']].map(x=><div className="why-card" key={x[1]}><span className="perk-ic big">{x[0]}</span><h3>{x[1]}</h3><p>{x[2]}</p></div>)}
    </div></section>
  <section className="section alt"><p className="eyebrow center">Customer Love</p><h2>What Our Customers Say</h2>
    <div className="grid3">{reviews.map(r=><blockquote key={r.name}><div className="stars">{[1,2,3,4,5].map(i=><span key={i}>{Ic.star}</span>)}</div><p>“{r.text}”</p><footer><b>{r.name}</b><span>{r.place}</span></footer></blockquote>)}</div></section>
  <section className="banner"><img src={IMG[1]} alt="Bridal saree"/><div><p className="eyebrow light">Wedding Season</p><h2 className="left light">Your Bridal Saree Awaits</h2><p>Shop the bridal collection online today.</p><a className="btn gold" href="#/shop/Bridal%20Banarasi">Shop Bridal</a></div></section>
  <section id="visit" className="section split">
    <div><p className="eyebrow">Visit Us</p><h2 className="left">Jalaram Selection</h2>
    <p className="info"><span className="info-line">{Ic.pin} Rajula, Amreli — 36550</span><span className="info-line">{Ic.clock} Open All Days</span><span className="info-line">{Ic.truck} Online ordering with home delivery</span></p>
    <a className="btn" href="https://www.google.com/maps/search/?api=1&query=Rajula+Amreli+Gujarat" target="_blank" rel="noreferrer">Get Directions</a></div>
    <iframe title="Rajula map" src="https://www.google.com/maps?q=Rajula,+Amreli,+Gujarat&output=embed" loading="lazy"></iframe>
  </section>
 </main>
}

function Shop(ctx){
 const [q,setQ]=useState('');const [cat,setCat]=useState(ctx.initCat||'All');
 const [color,setColor]=useState('All');const [max,setMax]=useState(15000);const [sort,setSort]=useState('featured');
 useEffect(()=>setCat(ctx.initCat||'All'),[ctx.initCat]);
 const cats=['All',...new Set(ctx.products.map(p=>p.cat))];
 const colors=['All',...new Set(ctx.products.map(p=>p.color))];
 let list=ctx.products.filter(p=>(cat==='All'||p.cat===cat)&&(color==='All'||p.color===color)&&p.price<=max&&
   (p.name+' '+p.cat+' '+p.color+' '+p.fabric).toLowerCase().includes(q.toLowerCase()));
 if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price);
 if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price);
 if(sort==='discount')list=[...list].sort((a,b)=>(1-b.price/b.old)-(1-a.price/a.old));
 return <main className="page"><p className="eyebrow center">Jalaram Selection</p><h2>Shop Sarees</h2>
  <div className="shop-tools">
    <input className="search" placeholder="Search saree, silk, Banarasi, colour…" value={q} onChange={e=>setQ(e.target.value)}/>
    <select value={sort} onChange={e=>setSort(e.target.value)}>
      <option value="featured">Sort: Featured</option><option value="low">Price: Low to High</option>
      <option value="high">Price: High to Low</option><option value="discount">Discount</option></select>
  </div>
  <div className="filters">{cats.map(c=><button key={c} className={cat===c?'active':''} onClick={()=>setCat(c)}>{c}</button>)}</div>
  <div className="filter-row">
    <label>Colour <select value={color} onChange={e=>setColor(e.target.value)}>{colors.map(c=><option key={c}>{c}</option>)}</select></label>
    <label>Max price <b>{fmt(max)}</b><input type="range" min="4000" max="15000" step="500" value={max} onChange={e=>setMax(+e.target.value)}/></label>
    <span className="count">{list.length} sarees</span>
  </div>
  {list.length?<div className="grid4">{list.map(p=><Card key={p.id} p={p} {...ctx}/>)}</div>
   :<div className="empty">No sarees match your filters.<br/><button className="btn small" onClick={()=>{setQ('');setCat('All');setColor('All');setMax(15000)}}>Clear Filters</button></div>}
  <p className="note">*Prices illustrative — demo store.</p></main>
}

function Product(ctx){
 const p=ctx.products.find(x=>x.id===ctx.id);const [qty,setQty]=useState(1);
 if(!p)return <main className="page"><div className="empty">Product not found. <a href="#/shop">Back to shop</a></div></main>;
 const related=ctx.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
 const off=Math.round((1-p.price/p.old)*100);
 return <main className="page"><p className="crumb"><a href="#/">Home</a> › <a href="#/shop">Shop</a> › {p.cat}</p>
  <div className="pdp"><div className="pdp-img"><img src={p.img} alt={p.name}/>{p.tag&&<span className="tag">{p.tag}</span>}</div>
   <div><small className="cat-label">{p.cat}</small><h2 className="left pdp-title">{p.name}</h2>
    <div className="stars">{[1,2,3,4,5].map(i=><span key={i}>{Ic.star}</span>)} <span>4.9 (demo reviews)</span></div>
    <p className="price big">{fmt(p.price)} <s>{fmt(p.old)}</s> <span className="off">{off}% off</span></p>
    <p className="tax">Inclusive of all taxes • Prices illustrative</p>
    <table className="spec"><tbody>
      <tr><td>Fabric</td><td>{p.fabric}</td></tr><tr><td>Colour</td><td>{p.color}</td></tr>
      <tr><td>Length</td><td>6.3 m with blouse piece</td></tr>
      <tr><td>Stock</td><td>{p.stock>0?`In stock (${p.stock} pieces)`:'Out of stock'}</td></tr>
      <tr><td>Delivery</td><td>Home delivery • COD & UPI available</td></tr></tbody></table>
    <p className="desc">{p.desc}</p>
    <div className="qty-row"><span>Quantity</span>
      <div className="qty"><button onClick={()=>setQty(Math.max(1,qty-1))}>−</button><b>{qty}</b><button onClick={()=>setQty(Math.min(p.stock,qty+1))}>+</button></div></div>
    <div className="cta"><button className="btn" onClick={()=>ctx.addCart(p,qty)}>Add to Cart</button>
      <button className="btn gold" onClick={()=>{ctx.addCart(p,qty);ctx.go('#/checkout')}}>Buy Now</button>
      <button className="btn ghost" onClick={()=>ctx.toggleWish(p.id)}>{ctx.wish.includes(p.id)?'Wishlisted':'Add to Wishlist'}</button></div>
    <div className="perks small">{['Free delivery above ₹9,999','COD available','7-day easy exchange*'].map(x=><span key={x}>{x}</span>)}</div>
   </div></div>
  {related.length>0&&<><h2 className="rel">You May Also Like</h2><div className="grid4">{related.map(x=><Card key={x.id} p={x} {...ctx}/>)}</div></>}
 </main>
}

function Summary({subtotal}){
 const delivery=subtotal===0?0:(subtotal>=9999?0:199);
 return <div className="summary"><h3>Order Summary</h3>
  <p><span>Subtotal</span><b>{fmt(subtotal)}</b></p>
  <p><span>Delivery</span><b>{delivery?fmt(delivery):'FREE'}</b></p>
  {delivery>0&&<p className="hint">Add {fmt(9999-subtotal)} more for free delivery</p>}
  <p className="total"><span>Total</span><b>{fmt(subtotal+delivery)}</b></p></div>
}

function Cart(ctx){
 if(!ctx.cartItems.length)return <main className="page"><h2>Your Cart</h2><div className="empty"><span className="empty-ic">{Ic.bag}</span><br/>Your cart is empty.<br/><a className="btn" href="#/shop">Shop Sarees</a></div></main>;
 const setQty=(id,q)=>ctx.setCart(c=>q<1?c.filter(x=>x.id!==id):c.map(x=>x.id===id?{...x,qty:q}:x));
 return <main className="page"><h2>Your Cart ({ctx.cartItems.length})</h2><div className="cart-grid">
  <div>{ctx.cartItems.map(x=><div className="cart-item" key={x.id}>
    <img src={x.img} alt={x.name} onClick={()=>ctx.go('#/product/'+x.id)}/>
    <div className="ci-body"><small>{x.cat}</small><h3>{x.name}</h3><p className="price">{fmt(x.price)} <s>{fmt(x.old)}</s></p>
      <div className="qty"><button onClick={()=>setQty(x.id,x.qty-1)}>−</button><b>{x.qty}</b><button onClick={()=>setQty(x.id,Math.min(x.stock,x.qty+1))}>+</button></div></div>
    <div className="ci-right"><b>{fmt(x.price*x.qty)}</b><button className="remove" onClick={()=>setQty(x.id,0)}>{Ic.trash} Remove</button></div>
  </div>)}
  <a href="#/shop" className="continue">← Continue shopping</a></div>
  <div><Summary subtotal={ctx.subtotal}/><button className="btn full" onClick={()=>ctx.go('#/checkout')}>Proceed to Checkout →</button>
  <p className="note">COD & UPI available • Demo checkout</p></div></div></main>
}

function Checkout(ctx){
 const [f,setF]=useState({name:'',phone:'',address:'',city:'Rajula',pin:'',pay:'COD',upi:''});
 const [err,setErr]=useState('');
 if(!ctx.cartItems.length)return <main className="page"><div className="empty">Cart is empty. <a href="#/shop">Shop sarees</a></div></main>;
 const delivery=ctx.subtotal>=9999?0:199,total=ctx.subtotal+delivery;
 const place=e=>{e.preventDefault();
   if(f.name.trim().length<3)return setErr('Please enter your full name.');
   if(!/^[6-9]\d{9}$/.test(f.phone))return setErr('Please enter a valid 10-digit mobile number.');
   if(f.address.trim().length<8)return setErr('Please enter your full delivery address.');
   if(!/^\d{6}$/.test(f.pin))return setErr('Please enter a valid 6-digit PIN code.');
   if(f.pay==='UPI'&&!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(f.upi))return setErr('Please enter a valid UPI ID (demo).');
   const order={id:'JS'+(1004+ctx.orders.length),name:f.name,city:f.city,total,status:'Processing',
     items:ctx.cartItems.map(x=>x.name+' ×'+x.qty).join(', '),pay:f.pay,date:new Date().toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'})};
   ctx.setOrders(o=>[order,...o]);ctx.setLastOrder(order);ctx.setCart([]);ctx.go('#/confirm');};
 const inp=(k,label,props={})=><label className="field">{label}<input value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} {...props}/></label>;
 return <main className="page"><h2>Checkout</h2><form className="cart-grid" onSubmit={place}>
  <div className="form-card"><h3>Delivery Details</h3>
    {inp('name','Full Name',{placeholder:'Your name'})}
    {inp('phone','Mobile Number',{placeholder:'10-digit mobile',inputMode:'numeric',maxLength:10})}
    {inp('address','Full Address',{placeholder:'House / street / area'})}
    <div className="two">{inp('city','City')}{inp('pin','PIN Code',{placeholder:'365550',inputMode:'numeric',maxLength:6})}</div>
    <h3>Payment Method</h3>
    {[['COD','Cash on Delivery','Pay when your saree arrives'],['UPI','UPI Payment','GPay / PhonePe / Paytm (demo)']].map(x=>
      <label className={'pay'+(f.pay===x[0]?' on':'')} key={x[0]}>
        <input type="radio" name="pay" checked={f.pay===x[0]} onChange={()=>setF({...f,pay:x[0]})}/>
        <span><b>{x[1]}</b><small>{x[2]}</small></span></label>)}
    {f.pay==='UPI'&&inp('upi','Your UPI ID',{placeholder:'name@okhdfcbank'})}
    {err&&<p className="err">{err}</p>}
  </div>
  <div><Summary subtotal={ctx.subtotal}/>
    <div className="summary items-mini">{ctx.cartItems.map(x=><p key={x.id}><span>{x.name} ×{x.qty}</span><b>{fmt(x.price*x.qty)}</b></p>)}</div>
    <button className="btn full" type="submit">Place Order • {fmt(total)}</button>
    <p className="note">Demo checkout — no real payment is taken.</p></div>
 </form></main>
}

function Confirm(ctx){
 const o=ctx.lastOrder||ctx.orders[0];
 return <main className="page"><div className="confirm">
  <div className="check">{Ic.check}</div><h2>Order Placed Successfully!</h2>
  <p>Thank you for shopping at <b>Jalaram Selection</b>.{o&&<> Your order <b>#{o.id}</b> is confirmed.</>}</p>
  {o&&<div className="summary"><p><span>Order ID</span><b>#{o.id}</b></p><p><span>Items</span><b>{o.items}</b></p>
   <p><span>Payment</span><b>{o.pay==='COD'?'Cash on Delivery':'UPI'}</b></p>
   <p className="total"><span>{o.pay==='COD'?'Pay on delivery':'Total paid (demo)'}</span><b>{fmt(o.total)}</b></p>
   <p><span>Delivery to</span><b>{o.name}, {o.city}</b></p></div>}
  <p className="note">We will call to confirm your order. Demo store — no real order is processed.</p>
  <a className="btn" href="#/shop">Continue Shopping</a></div></main>
}

function Wishlist(ctx){
 const list=ctx.products.filter(p=>ctx.wish.includes(p.id));
 return <main className="page"><h2>My Wishlist ({list.length})</h2>
  {list.length?<div className="grid4">{list.map(p=><Card key={p.id} p={p} {...ctx}/>)}</div>
  :<div className="empty"><span className="empty-ic">{Ic.heart}</span><br/>No sarees saved yet.<br/><a className="btn" href="#/shop">Explore Sarees</a></div>}</main>
}

function Admin(ctx){
 const [tab,setTab]=useState('dashboard');
 const [form,setForm]=useState({name:'',cat:'Festive Edit',price:'',old:'',stock:'10',color:'Red',fabric:'Soft Silk'});
 const revenue=ctx.orders.reduce((s,o)=>s+o.total,0);
 const upd=(id,k,v)=>ctx.setProducts(ps=>ps.map(p=>p.id===id?{...p,[k]:k==='name'?v:+v}:p));
 const add=e=>{e.preventDefault();if(!form.name||!form.price)return;
   const id=Math.max(0,...ctx.products.map(p=>p.id))+1;
   ctx.setProducts(ps=>[{id,...form,price:+form.price,old:+form.old||Math.round(form.price*1.35),stock:+form.stock,
     img:IMG[id%IMG.length],tag:'New Arrival',desc:'Premium saree from Jalaram Selection, Rajula.'},...ps]);
   setForm({...form,name:'',price:'',old:''});ctx.say('Product added ✦');};
 return <main className="page admin"><p className="eyebrow center">Store Owner</p><h2>Admin Panel <span className="demo-badge">DEMO</span></h2>
  <div className="filters">{['dashboard','products','orders'].map(t=><button key={t} className={tab===t?'active':''} onClick={()=>setTab(t)}>{t[0].toUpperCase()+t.slice(1)}</button>)}</div>
  {tab==='dashboard'&&<><div className="stat-grid">
    {[['Total Orders',ctx.orders.length],['Revenue (demo)',fmt(revenue)],['Products Live',ctx.products.length],
      ['Low Stock',ctx.products.filter(p=>p.stock<=5).length]].map(x=><div className="stat-card" key={x[0]}><b>{x[1]}</b><span>{x[0]}</span></div>)}
    </div>
    <h3 className="admin-h">Recent Orders</h3><OrderTable ctx={ctx} limit={5}/></>}
  {tab==='products'&&<><form className="form-card add-form" onSubmit={add}><h3>Add New Saree</h3>
    <div className="two"><label className="field">Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Saree name"/></label>
    <label className="field">Collection<select value={form.cat} onChange={e=>setForm({...form,cat:e.target.value})}>{collections.map(c=><option key={c.name}>{c.name}</option>)}</select></label></div>
    <div className="two"><label className="field">Price ₹<input type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})}/></label>
    <label className="field">MRP ₹<input type="number" value={form.old} onChange={e=>setForm({...form,old:e.target.value})}/></label></div>
    <button className="btn small">+ Add Product</button></form>
    <div className="table-wrap"><table className="admin-table"><thead><tr><th>Saree</th><th>Collection</th><th>Price ₹</th><th>Stock</th><th></th></tr></thead>
    <tbody>{ctx.products.map(p=><tr key={p.id}><td><div className="t-prod"><img src={p.img} alt=""/><span>{p.name}</span></div></td>
      <td>{p.cat}</td><td><input type="number" value={p.price} onChange={e=>upd(p.id,'price',e.target.value)}/></td>
      <td><input type="number" value={p.stock} onChange={e=>upd(p.id,'stock',e.target.value)}/></td>
      <td><button className="remove" onClick={()=>{ctx.setProducts(ps=>ps.filter(x=>x.id!==p.id));ctx.say('Product removed')}}>{Ic.trash} Delete</button></td></tr>)}</tbody></table></div>
    <p className="note">Price/stock edits save instantly and reflect in the shop (demo, stored in browser).</p></>}
  {tab==='orders'&&<OrderTable ctx={ctx}/>}
 </main>
}
function OrderTable({ctx,limit}){
 const list=limit?ctx.orders.slice(0,limit):ctx.orders;
 return <div className="table-wrap"><table className="admin-table"><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Payment</th><th>Total</th><th>Status</th></tr></thead>
  <tbody>{list.map(o=><tr key={o.id}><td><b>#{o.id}</b><br/><small>{o.date}</small></td><td>{o.name}<br/><small>{o.city}</small></td>
   <td className="t-items">{o.items}</td><td>{o.pay}</td><td><b>{fmt(o.total)}</b></td>
   <td><select className={'status s-'+o.status} value={o.status}
     onChange={e=>ctx.setOrders(os=>os.map(x=>x.id===o.id?{...x,status:e.target.value}:x))}>
     {['Processing','Shipped','Delivered','Cancelled'].map(s=><option key={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>
}
createRoot(document.getElementById('root')).render(<App/>);
