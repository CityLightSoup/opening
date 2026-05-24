export function KvLayer({ isActive, onBackClick }) {
  return (
    <div className="kv-container-pure">
      <div className="kv-placeholder-bg" />

      <div className={`kv-overlay-ui ${isActive ? "active" : "inactive"}`}>
        <h2 className="kv-title">KEY VISUAL LAYER</h2>
        <button className="back-to-fv-btn" onClick={onBackClick}>
          ← BACK TO FV
        </button>
      </div>
    </div>
  );
}
