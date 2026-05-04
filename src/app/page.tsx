export default function Home() {
  return (
    <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
      <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>
          Crafted by Nature, <br />
          <span style={{ color: 'var(--primary)' }}>Preserved for You.</span>
        </h1>
        <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', lineHeight: '1.8' }}>
          Discover the pure, concentrated flavors of our premium dehydrated foods. 
          Sourced from the finest farms and gently preserved to lock in nutrition and taste.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            Explore Our Products
          </button>
          <button className="btn btn-secondary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', backgroundColor: 'transparent', border: '2px solid var(--secondary)', color: 'var(--secondary)' }}>
            Learn More
          </button>
        </div>
      </div>

      <div className="animate-fade-in delay-200" style={{ marginTop: '5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {[1, 2, 3].map((item) => (
          <div key={item} className="glass-panel" style={{ padding: '2rem', textAlign: 'left' }}>
            <div style={{ height: '200px', backgroundColor: 'var(--accent)', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}></div>
            <h3 style={{ marginBottom: '0.5rem' }}>Premium Dried Mango</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>Naturally sweet, no added sugar.</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: '700', fontSize: '1.25rem' }}>₹250</span>
              <button className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
