import { useState, useRef } from "react";

const EMP_LOGO_URL = "/mnt/user-data/uploads/IMG_3668.PNG";

const TABS = ["Home", "Events", "Merch", "Content", "Community", "Messages"];

const ICONS = {
  Home: (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path d="M9 21V12h6v9"/></svg>
  ),
  Events: (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
  ),
  Merch: (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
  ),
  Content: (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>
  ),
  Community: (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
  ),
  Messages: (
    <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
  ),
};

const mockEvents = [
  { id: 1, title: "EMP LIVE – The Movement Tour", date: "June 21, 2025", location: "Los Angeles, CA", price: 45, vip: 120, img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80" },
  { id: 2, title: "EMP Live – New York", date: "May 31, 2025", location: "New York, NY", price: 50, vip: 150, img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&q=80" },
  { id: 3, title: "EMP Showcase – Atlanta", date: "July 4, 2025", location: "Atlanta, GA", price: 35, vip: 100, img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&q=80" },
];

const mockMerch = [
  { id: 1, name: "EMP Globe Tee", price: 45, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&q=80", tag: "NEW DROP" },
  { id: 2, name: "EMP Logo Tee", price: 40, img: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=300&q=80", tag: "" },
  { id: 3, name: "EMP Snapback", price: 35, img: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=300&q=80", tag: "LIMITED" },
  { id: 4, name: "EMP Tote Bag", price: 25, img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&q=80", tag: "" },
];

const mockContent = [
  { id: 1, type: "Behind the Scenes", title: "Studio Session Vol. 3", locked: false, img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&q=80", views: "12.4K" },
  { id: 2, type: "Vlog", title: "Tour Life – Day 7", locked: false, img: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&q=80", views: "8.1K" },
  { id: 3, type: "Unreleased", title: "Raw Footage – NYC Show", locked: true, img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80", views: "VIP Only" },
  { id: 4, type: "Raw Footage", title: "Backstage Atlanta", locked: true, img: "https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=400&q=80", views: "VIP Only" },
];

const mockPosts = [
  { id: 1, user: "EMP", verified: true, time: "2h ago", text: "MORE THAN ENTERTAINMENT. IT'S A MOVEMENT. 🌐🔵 New tour dates just dropped — grab your tickets before they're gone.", likes: 2341, comments: 88, img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&q=80" },
  { id: 2, user: "EMP", verified: true, time: "1d ago", text: "EXCLUSIVE CONTENT dropping this week for all VIP members. See what others don't. 👀🎬", likes: 1876, comments: 54, img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&q=80" },
  { id: 3, user: "EMP", verified: true, time: "3d ago", text: "REP THE MOVEMENT. New merch drop is live. EMP Globe Tee & Snapback — limited run. Don't sleep.", likes: 3102, comments: 140, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80" },
];

const mockMessages = [
  { id: 1, user: "EMP Team", msg: "Ayy, thanks for supporting the movement!", time: "Just now", unread: true },
  { id: 2, user: "VIP Members", msg: "New drop alert just sent to all VIPs", time: "1h ago", unread: true },
  { id: 3, user: "Community", msg: "Who's pulling up to the LA show?", time: "3h ago", unread: false },
  { id: 4, user: "Live Chats", msg: "EMP Live stream starts in 30 min", time: "5h ago", unread: false },
];

// ---- SCREENS ----

function SplashScreen({ onEnter }) {
  return (
    <div style={{
      minHeight: "100vh", background: "#000", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `url(${EMP_LOGO_URL})`,
        backgroundSize: "cover", backgroundPosition: "center",
        opacity: 0.18, filter: "blur(2px)"
      }} />
      <img src={EMP_LOGO_URL} alt="EMP Entertainment" style={{ width: 220, position: "relative", zIndex: 2, marginBottom: 24, filter: "drop-shadow(0 0 40px #1e90ff88)" }} />
      <p style={{ color: "#1e90ff", fontFamily: "monospace", letterSpacing: 4, fontSize: 12, marginBottom: 8, position: "relative", zIndex: 2 }}>MORE THAN ENTERTAINMENT</p>
      <p style={{ color: "#fff", fontFamily: "monospace", letterSpacing: 6, fontSize: 11, marginBottom: 48, position: "relative", zIndex: 2 }}>IT'S A MOVEMENT</p>
      <button onClick={onEnter} style={{
        background: "linear-gradient(135deg, #1e90ff, #0050cc)",
        color: "#fff", border: "none", borderRadius: 30, padding: "14px 40px",
        fontWeight: 900, fontSize: 15, letterSpacing: 3, cursor: "pointer",
        boxShadow: "0 0 30px #1e90ff66", position: "relative", zIndex: 2,
        fontFamily: "monospace", textTransform: "uppercase"
      }}>JOIN THE MOVEMENT</button>
    </div>
  );
}

function HomeScreen({ setTab }) {
  return (
    <div style={{ paddingBottom: 16 }}>
      {/* Hero */}
      <div style={{
        position: "relative", height: 200, display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(180deg, #000 0%, #001833 100%)", overflow: "hidden"
      }}>
        <img src={EMP_LOGO_URL} alt="EMP" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.13 }} />
        <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <img src={EMP_LOGO_URL} alt="EMP" style={{ width: 120, filter: "drop-shadow(0 0 20px #1e90ffaa)" }} />
          <p style={{ color: "#1e90ff", fontFamily: "monospace", letterSpacing: 3, fontSize: 10, marginTop: 8 }}>CONTENT · MERCH · EVENTS · DIRECT ACCESS</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, padding: "16px 14px 0" }}>
        {[
          { label: "🎟 Buy Tickets", tab: "Events", sub: "No middlemen" },
          { label: "🛍 Merch Drop", tab: "Merch", sub: "Rep the movement" },
          { label: "🎬 Exclusive Content", tab: "Content", sub: "See what others don't" },
          { label: "👥 Community", tab: "Community", sub: "Direct access" },
        ].map(({ label, tab, sub }) => (
          <button key={tab} onClick={() => setTab(tab)} style={{
            background: "linear-gradient(135deg, #0a1a2e, #001030)",
            border: "1px solid #1e90ff44", borderRadius: 14, padding: "14px 12px",
            color: "#fff", textAlign: "left", cursor: "pointer"
          }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 11, color: "#1e90ff", fontFamily: "monospace", letterSpacing: 1 }}>{sub}</div>
          </button>
        ))}
      </div>

      {/* Feed Preview */}
      <div style={{ padding: "20px 14px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: 16, fontFamily: "monospace", letterSpacing: 2 }}>FEED</span>
          <button onClick={() => setTab("Community")} style={{ background: "none", border: "none", color: "#1e90ff", fontSize: 12, cursor: "pointer", fontFamily: "monospace" }}>SEE ALL →</button>
        </div>
        {mockPosts.slice(0, 2).map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  return (
    <div style={{ background: "#0a0f1a", border: "1px solid #1e3a5f", borderRadius: 16, marginBottom: 14, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px 8px" }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#1e90ff,#0050cc)",
          display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14, color: "#fff"
        }}>E</div>
        <div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 13 }}>{post.user} {post.verified && <span style={{ color: "#1e90ff", fontSize: 11 }}>✓</span>}</div>
          <div style={{ color: "#555", fontSize: 11 }}>{post.time}</div>
        </div>
      </div>
      {post.img && <img src={post.img} alt="" style={{ width: "100%", height: 180, objectFit: "cover" }} />}
      <div style={{ padding: "10px 14px 14px" }}>
        <p style={{ color: "#ccc", fontSize: 13, lineHeight: 1.5, margin: "0 0 12px" }}>{post.text}</p>
        <div style={{ display: "flex", gap: 20 }}>
          <button onClick={() => setLiked(!liked)} style={{ background: "none", border: "none", color: liked ? "#1e90ff" : "#555", cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 5 }}>
            ♥ <span>{liked ? post.likes + 1 : post.likes}</span>
          </button>
          <span style={{ color: "#555", fontSize: 13 }}>💬 {post.comments}</span>
          <span style={{ color: "#555", fontSize: 13 }}>↗ Share</span>
        </div>
      </div>
    </div>
  );
}

function EventsScreen() {
  const [selected, setSelected] = useState(null);
  const [ticketType, setTicketType] = useState("general");
  const [bought, setBought] = useState(null);

  if (selected) {
    return (
      <div style={{ padding: 14 }}>
        <button onClick={() => { setSelected(null); setBought(null); }} style={{ background: "none", border: "none", color: "#1e90ff", fontSize: 13, cursor: "pointer", marginBottom: 16, fontFamily: "monospace" }}>← BACK</button>
        <img src={selected.img} alt="" style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 16, marginBottom: 16 }} />
        <h2 style={{ color: "#fff", fontWeight: 900, fontSize: 20, margin: "0 0 6px", fontFamily: "monospace" }}>{selected.title}</h2>
        <p style={{ color: "#1e90ff", fontSize: 13, margin: "0 0 4px", fontFamily: "monospace" }}>📅 {selected.date}</p>
        <p style={{ color: "#888", fontSize: 13, margin: "0 0 20px" }}>📍 {selected.location}</p>

        <div style={{ marginBottom: 20 }}>
          <p style={{ color: "#aaa", fontSize: 13, marginBottom: 10, fontFamily: "monospace", letterSpacing: 1 }}>SELECT TICKET TYPE</p>
          <div style={{ display: "flex", gap: 10 }}>
            {[
              { key: "general", label: "General Admission", price: selected.price },
              { key: "vip", label: "VIP Package", price: selected.vip },
            ].map(t => (
              <button key={t.key} onClick={() => setTicketType(t.key)} style={{
                flex: 1, background: ticketType === t.key ? "linear-gradient(135deg,#1e90ff,#0050cc)" : "#0a1a2e",
                border: `1px solid ${ticketType === t.key ? "#1e90ff" : "#1e3a5f"}`,
                borderRadius: 12, padding: "12px 8px", color: "#fff", cursor: "pointer", textAlign: "center"
              }}>
                <div style={{ fontWeight: 700, fontSize: 12 }}>{t.label}</div>
                <div style={{ fontWeight: 900, fontSize: 18, marginTop: 4 }}>${t.price}</div>
              </button>
            ))}
          </div>
        </div>

        {bought ? (
          <div style={{ background: "linear-gradient(135deg,#0a2a0a,#001a00)", border: "1px solid #00ff44", borderRadius: 16, padding: 20, textAlign: "center" }}>
            <div style={{ fontSize: 36, marginBottom: 8 }}>🎟️</div>
            <p style={{ color: "#00ff88", fontWeight: 900, fontSize: 18, fontFamily: "monospace" }}>TICKET CONFIRMED!</p>
            <p style={{ color: "#aaa", fontSize: 13 }}>{selected.title}</p>
            <p style={{ color: "#1e90ff", fontSize: 13, fontFamily: "monospace" }}>{ticketType.toUpperCase()} · ${ticketType === "vip" ? selected.vip : selected.price}</p>
            <p style={{ color: "#555", fontSize: 11, marginTop: 8 }}>Ticket saved to your account</p>
          </div>
        ) : (
          <button onClick={() => setBought(true)} style={{
            width: "100%", background: "linear-gradient(135deg,#1e90ff,#0050cc)",
            border: "none", borderRadius: 14, padding: 16, color: "#fff",
            fontWeight: 900, fontSize: 16, cursor: "pointer", fontFamily: "monospace", letterSpacing: 2
          }}>BUY TICKETS — ${ticketType === "vip" ? selected.vip : selected.price}</button>
        )}

        <div style={{ marginTop: 16, background: "#0a1a2e", borderRadius: 12, padding: 14 }}>
          <p style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace", margin: 0 }}>✓ NO THIRD PARTIES · DIRECT FROM EMP · SAVED TO YOUR ACCOUNT</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 14 }}>
      <h2 style={{ color: "#fff", fontWeight: 900, fontFamily: "monospace", letterSpacing: 3, fontSize: 18, marginBottom: 6 }}>EVENTS</h2>
      <p style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, marginBottom: 20 }}>YOUR WAY · NO MIDDLEMEN · NO THIRD PARTIES</p>
      {mockEvents.map(ev => (
        <div key={ev.id} onClick={() => setSelected(ev)} style={{
          background: "#0a0f1a", border: "1px solid #1e3a5f", borderRadius: 16,
          marginBottom: 14, overflow: "hidden", cursor: "pointer"
        }}>
          <img src={ev.img} alt="" style={{ width: "100%", height: 150, objectFit: "cover" }} />
          <div style={{ padding: "12px 14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <h3 style={{ color: "#fff", fontWeight: 800, fontSize: 15, margin: "0 0 4px" }}>{ev.title}</h3>
                <p style={{ color: "#1e90ff", fontSize: 12, margin: "0 0 2px", fontFamily: "monospace" }}>{ev.date}</p>
                <p style={{ color: "#777", fontSize: 12, margin: 0 }}>{ev.location}</p>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>${ev.price}</div>
                <div style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace" }}>VIP ${ev.vip}</div>
              </div>
            </div>
            <button style={{
              marginTop: 10, width: "100%", background: "linear-gradient(135deg,#1e90ff,#0050cc)",
              border: "none", borderRadius: 10, padding: "10px", color: "#fff",
              fontWeight: 800, fontSize: 13, cursor: "pointer", fontFamily: "monospace", letterSpacing: 2
            }}>GET TICKETS</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function MerchScreen() {
  const [cart, setCart] = useState([]);
  const [checkout, setCheckout] = useState(false);

  const addToCart = (item) => setCart(c => [...c, item]);
  const total = cart.reduce((s, i) => s + i.price, 0);

  if (checkout) {
    return (
      <div style={{ padding: 14 }}>
        <button onClick={() => setCheckout(false)} style={{ background: "none", border: "none", color: "#1e90ff", fontSize: 13, cursor: "pointer", marginBottom: 16, fontFamily: "monospace" }}>← BACK</button>
        <h2 style={{ color: "#fff", fontFamily: "monospace", letterSpacing: 3, marginBottom: 20 }}>CHECKOUT</h2>
        {cart.map((item, i) => (
          <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #1e3a5f" }}>
            <span style={{ color: "#ccc", fontSize: 14 }}>{item.name}</span>
            <span style={{ color: "#1e90ff", fontWeight: 700 }}>${item.price}</span>
          </div>
        ))}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderTop: "1px solid #1e90ff" }}>
          <span style={{ color: "#fff", fontWeight: 900, fontSize: 16 }}>TOTAL</span>
          <span style={{ color: "#1e90ff", fontWeight: 900, fontSize: 20 }}>${total}</span>
        </div>
        <div style={{ background: "#0a1a2e", borderRadius: 12, padding: 14, marginBottom: 16 }}>
          <p style={{ color: "#888", fontSize: 12, margin: "0 0 8px", fontFamily: "monospace" }}>PAYMENT</p>
          <div style={{ background: "#0a0f1a", border: "1px solid #1e3a5f", borderRadius: 8, padding: "12px", color: "#555", fontSize: 14 }}>
            Stripe payment — coming soon
          </div>
        </div>
        <button style={{
          width: "100%", background: "linear-gradient(135deg,#1e90ff,#0050cc)",
          border: "none", borderRadius: 14, padding: 16, color: "#fff",
          fontWeight: 900, fontSize: 16, cursor: "pointer", fontFamily: "monospace", letterSpacing: 2
        }}>PLACE ORDER</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <h2 style={{ color: "#fff", fontWeight: 900, fontFamily: "monospace", letterSpacing: 3, fontSize: 18, margin: 0 }}>MERCH</h2>
        {cart.length > 0 && (
          <button onClick={() => setCheckout(true)} style={{
            background: "#1e90ff", border: "none", borderRadius: 20, padding: "8px 16px",
            color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer"
          }}>🛒 {cart.length} · ${total}</button>
        )}
      </div>
      <p style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, marginBottom: 20 }}>REP THE MOVEMENT</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        {mockMerch.map(item => (
          <div key={item.id} style={{ background: "#0a0f1a", border: "1px solid #1e3a5f", borderRadius: 14, overflow: "hidden" }}>
            <div style={{ position: "relative" }}>
              <img src={item.img} alt="" style={{ width: "100%", height: 130, objectFit: "cover" }} />
              {item.tag && (
                <span style={{
                  position: "absolute", top: 8, left: 8, background: "#1e90ff",
                  color: "#fff", fontSize: 9, fontWeight: 900, padding: "3px 8px", borderRadius: 6, fontFamily: "monospace"
                }}>{item.tag}</span>
              )}
            </div>
            <div style={{ padding: "10px 10px 12px" }}>
              <p style={{ color: "#fff", fontSize: 13, fontWeight: 700, margin: "0 0 4px" }}>{item.name}</p>
              <p style={{ color: "#1e90ff", fontWeight: 900, fontSize: 16, margin: "0 0 8px" }}>${item.price}</p>
              <button onClick={() => addToCart(item)} style={{
                width: "100%", background: "linear-gradient(135deg,#1e90ff,#0050cc)",
                border: "none", borderRadius: 8, padding: "8px", color: "#fff",
                fontWeight: 700, fontSize: 12, cursor: "pointer"
              }}>ADD TO CART</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ContentScreen() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Behind the Scenes", "Vlog", "Raw Footage", "Unreleased"];

  const filtered = filter === "All" ? mockContent : mockContent.filter(c => c.type === filter);

  if (selected) {
    return (
      <div style={{ padding: 14 }}>
        <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#1e90ff", fontSize: 13, cursor: "pointer", marginBottom: 16, fontFamily: "monospace" }}>← BACK</button>
        {selected.locked ? (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
            <h3 style={{ color: "#fff", fontFamily: "monospace" }}>VIP MEMBERS ONLY</h3>
            <p style={{ color: "#888", fontSize: 13 }}>Upgrade to VIP to unlock exclusive content</p>
            <button style={{
              marginTop: 20, background: "linear-gradient(135deg,#1e90ff,#0050cc)",
              border: "none", borderRadius: 14, padding: "14px 32px", color: "#fff",
              fontWeight: 900, fontSize: 15, cursor: "pointer", fontFamily: "monospace"
            }}>GET VIP ACCESS</button>
          </div>
        ) : (
          <div>
            <div style={{ background: "#0a0f1a", borderRadius: 16, overflow: "hidden", marginBottom: 16 }}>
              <div style={{ position: "relative" }}>
                <img src={selected.img} alt="" style={{ width: "100%", height: 200, objectFit: "cover", opacity: 0.7 }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div style={{ width: 60, height: 60, background: "#1e90ffcc", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>▶</div>
                </div>
              </div>
              <div style={{ padding: 16 }}>
                <span style={{ background: "#1e90ff22", color: "#1e90ff", fontSize: 11, padding: "3px 8px", borderRadius: 6, fontFamily: "monospace" }}>{selected.type}</span>
                <h3 style={{ color: "#fff", fontWeight: 900, fontSize: 18, marginTop: 8 }}>{selected.title}</h3>
                <p style={{ color: "#666", fontSize: 12 }}>👁 {selected.views} views</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: 14 }}>
      <h2 style={{ color: "#fff", fontWeight: 900, fontFamily: "monospace", letterSpacing: 3, fontSize: 18, marginBottom: 6 }}>CONTENT</h2>
      <p style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, marginBottom: 16 }}>EXCLUSIVE · SEE WHAT OTHERS DON'T</p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
        {filters.map(f => (
          <button key={f} onClick={() => setFilter(f)} style={{
            background: filter === f ? "#1e90ff" : "#0a1a2e",
            border: `1px solid ${filter === f ? "#1e90ff" : "#1e3a5f"}`,
            borderRadius: 20, padding: "6px 14px", color: "#fff",
            fontSize: 11, cursor: "pointer", whiteSpace: "nowrap", fontFamily: "monospace"
          }}>{f}</button>
        ))}
      </div>

      {filtered.map(item => (
        <div key={item.id} onClick={() => setSelected(item)} style={{
          background: "#0a0f1a", border: "1px solid #1e3a5f", borderRadius: 14,
          marginBottom: 12, overflow: "hidden", cursor: "pointer", display: "flex"
        }}>
          <div style={{ position: "relative", width: 110, flexShrink: 0 }}>
            <img src={item.img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 80 }} />
            {item.locked && (
              <div style={{ position: "absolute", inset: 0, background: "#00000099", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🔒</div>
            )}
          </div>
          <div style={{ padding: "10px 12px", flex: 1 }}>
            <span style={{ background: "#1e90ff22", color: "#1e90ff", fontSize: 10, padding: "2px 6px", borderRadius: 4, fontFamily: "monospace" }}>{item.type}</span>
            <p style={{ color: "#fff", fontWeight: 700, fontSize: 13, margin: "6px 0 4px" }}>{item.title}</p>
            <p style={{ color: "#555", fontSize: 11 }}>{item.locked ? "🔒 VIP Only" : `👁 ${item.views}`}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function CommunityScreen() {
  const [newPost, setNewPost] = useState("");
  const [posts, setPosts] = useState(mockPosts);
  const [showCompose, setShowCompose] = useState(false);

  const submitPost = () => {
    if (!newPost.trim()) return;
    setPosts(p => [{
      id: Date.now(), user: "EMP", verified: true, time: "Just now",
      text: newPost, likes: 0, comments: 0, img: null
    }, ...p]);
    setNewPost("");
    setShowCompose(false);
  };

  return (
    <div style={{ padding: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <h2 style={{ color: "#fff", fontWeight: 900, fontFamily: "monospace", letterSpacing: 3, fontSize: 18, margin: 0 }}>COMMUNITY</h2>
        <button onClick={() => setShowCompose(!showCompose)} style={{
          background: "linear-gradient(135deg,#1e90ff,#0050cc)",
          border: "none", borderRadius: 20, padding: "8px 16px",
          color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer"
        }}>+ POST</button>
      </div>
      <p style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, marginBottom: 16 }}>BUILT FOR THE CULTURE · POWERED BY US, FOR US</p>

      {showCompose && (
        <div style={{ background: "#0a1a2e", border: "1px solid #1e90ff44", borderRadius: 16, padding: 14, marginBottom: 16 }}>
          <textarea
            value={newPost}
            onChange={e => setNewPost(e.target.value)}
            placeholder="Share something with the movement..."
            style={{
              width: "100%", background: "#000", border: "1px solid #1e3a5f", borderRadius: 10,
              color: "#fff", padding: 12, fontSize: 14, resize: "none", height: 80,
              outline: "none", boxSizing: "border-box", fontFamily: "inherit"
            }}
          />
          <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
            <button onClick={submitPost} style={{
              flex: 1, background: "linear-gradient(135deg,#1e90ff,#0050cc)",
              border: "none", borderRadius: 10, padding: 10, color: "#fff",
              fontWeight: 700, cursor: "pointer", fontFamily: "monospace"
            }}>POST</button>
            <button onClick={() => setShowCompose(false)} style={{
              background: "#0a0f1a", border: "1px solid #1e3a5f",
              borderRadius: 10, padding: "10px 16px", color: "#888", cursor: "pointer"
            }}>Cancel</button>
          </div>
        </div>
      )}

      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}

function MessagesScreen() {
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");

  if (selected) {
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 120px)" }}>
        <div style={{ padding: "14px 14px 10px", borderBottom: "1px solid #1e3a5f", display: "flex", alignItems: "center", gap: 10 }}>
          <button onClick={() => setSelected(null)} style={{ background: "none", border: "none", color: "#1e90ff", fontSize: 18, cursor: "pointer" }}>←</button>
          <span style={{ color: "#fff", fontWeight: 700 }}>{selected.user}</span>
        </div>
        <div style={{ flex: 1, padding: 14, overflowY: "auto" }}>
          <div style={{ background: "#0a1a2e", borderRadius: 12, padding: 12, marginBottom: 8, maxWidth: "80%" }}>
            <p style={{ color: "#ccc", fontSize: 14, margin: 0 }}>{selected.msg}</p>
          </div>
        </div>
        <div style={{ padding: 14, borderTop: "1px solid #1e3a5f", display: "flex", gap: 8 }}>
          <input
            value={reply}
            onChange={e => setReply(e.target.value)}
            placeholder="Reply..."
            style={{
              flex: 1, background: "#0a1a2e", border: "1px solid #1e3a5f", borderRadius: 20,
              color: "#fff", padding: "10px 16px", outline: "none", fontSize: 14
            }}
          />
          <button style={{
            background: "#1e90ff", border: "none", borderRadius: "50%",
            width: 40, height: 40, color: "#fff", fontSize: 16, cursor: "pointer"
          }}>↑</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: 14 }}>
      <h2 style={{ color: "#fff", fontWeight: 900, fontFamily: "monospace", letterSpacing: 3, fontSize: 18, marginBottom: 6 }}>MESSAGES</h2>
      <p style={{ color: "#1e90ff", fontSize: 11, fontFamily: "monospace", letterSpacing: 2, marginBottom: 20 }}>YOUR CONNECTION · DIRECT ACCESS · NO BARRIERS</p>
      {mockMessages.map(msg => (
        <div key={msg.id} onClick={() => setSelected(msg)} style={{
          display: "flex", alignItems: "center", gap: 12, padding: "14px 0",
          borderBottom: "1px solid #1e3a5f", cursor: "pointer"
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: "50%",
            background: "linear-gradient(135deg,#1e90ff,#0050cc)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, color: "#fff", fontSize: 16, flexShrink: 0
          }}>{msg.user[0]}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 14 }}>{msg.user}</span>
              <span style={{ color: "#555", fontSize: 11 }}>{msg.time}</span>
            </div>
            <p style={{ color: "#666", fontSize: 13, margin: "2px 0 0", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 220 }}>{msg.msg}</p>
          </div>
          {msg.unread && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#1e90ff", flexShrink: 0 }} />}
        </div>
      ))}
    </div>
  );
}

// ---- MAIN APP ----
export default function App() {
  const [started, setStarted] = useState(false);
  const [tab, setTab] = useState("Home");

  if (!started) return <SplashScreen onEnter={() => setStarted(true)} />;

  const screens = { Home: <HomeScreen setTab={setTab} />, Events: <EventsScreen />, Merch: <MerchScreen />, Content: <ContentScreen />, Community: <CommunityScreen />, Messages: <MessagesScreen /> };

  return (
    <div style={{ minHeight: "100vh", background: "#000", color: "#fff", fontFamily: "'Segoe UI', system-ui, sans-serif", position: "relative", maxWidth: 430, margin: "0 auto" }}>
      {/* Background logo watermark */}
      <div style={{
        position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
        backgroundImage: `url(${EMP_LOGO_URL})`,
        backgroundSize: "70%", backgroundPosition: "center", backgroundRepeat: "no-repeat",
        opacity: 0.04
      }} />

      {/* Header */}
      <div style={{
        position: "sticky", top: 0, zIndex: 10,
        background: "rgba(0,0,0,0.92)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1e3a5f",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "10px 14px"
      }}>
        <img src={EMP_LOGO_URL} alt="EMP" style={{ height: 32, filter: "drop-shadow(0 0 8px #1e90ff88)" }} />
        <span style={{ color: "#1e90ff", fontSize: 10, fontFamily: "monospace", letterSpacing: 2 }}>IT'S A MOVEMENT</span>
        <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#1e90ff,#0050cc)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 14 }}>V</div>
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 1, paddingBottom: 80, overflowY: "auto", minHeight: "calc(100vh - 60px)" }}>
        {screens[tab]}
      </div>

      {/* Bottom Nav */}
      <div style={{
        position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)",
        width: "100%", maxWidth: 430, zIndex: 10,
        background: "rgba(0,0,0,0.95)", backdropFilter: "blur(12px)",
        borderTop: "1px solid #1e3a5f",
        display: "flex", justifyContent: "space-around", padding: "6px 0 10px"
      }}>
        {TABS.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 2,
            color: tab === t ? "#1e90ff" : "#444",
            padding: "4px 8px"
          }}>
            {ICONS[t]}
            <span style={{ fontSize: 9, fontFamily: "monospace", letterSpacing: 1 }}>{t.toUpperCase()}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
