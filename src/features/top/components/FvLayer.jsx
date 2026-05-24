import cloudImg from "../../../assets/clouds.svg"; // パスは環境に合わせて調整してね

export function FvLayer({ onEnterClick, isActive }) {
  const clouds = [
    {
      id: 1,
      src: cloudImg,
      top: "12%",
      left: "8%",
      width: "240px",
      speed: "12s",
      delay: "0s",
      escapeX: "-100vw",
    },
    {
      id: 2,
      src: cloudImg,
      top: "38%",
      left: "70%",
      width: "180px",
      speed: "9s",
      delay: "-2s",
      escapeX: "100vw",
    },
    {
      id: 3,
      src: cloudImg,
      top: "25%",
      left: "40%",
      width: "280px",
      speed: "15s",
      delay: "-4s",
      escapeX: "-100vw",
    },
    {
      id: 4,
      src: cloudImg,
      top: "65%",
      left: "20%",
      width: "200px",
      speed: "11s",
      delay: "-1s",
      escapeX: "-100vw",
    },
    {
      id: 5,
      src: cloudImg,
      top: "15%",
      left: "60%",
      width: "220px",
      speed: "13s",
      delay: "-3s",
      escapeX: "100vw",
    },
    {
      id: 6,
      src: cloudImg,
      top: "75%",
      left: "78%",
      width: "260px",
      speed: "14s",
      delay: "-5s",
      escapeX: "100vw",
    },
  ];

  return (
    <div className={`fv-content ${isActive ? "active" : "inactive"}`}>
      {/* 雲のレイヤーコンテナ */}
      <div className="cloud-env">
        {clouds.map((cloud) => (
          /* 💡 親ラッパー：位置固定 ＆ 左右への捌けるトランジションを担当 */
          <div
            key={cloud.id}
            className="cloud-wrapper"
            style={{
              top: cloud.top,
              left: cloud.left,
              "--escape-x": cloud.escapeX /* 大文字小文字のバグを修正 */,
            }}
          >
            {/* 💡 子画像：サイズ ＆ 普段の無限浮遊アニメーションを担当 */}
            <img
              src={cloud.src}
              className="cloud-item"
              style={{
                width: cloud.width,
                animationDuration: cloud.speed,
                animationDelay: cloud.delay,
              }}
              alt=""
            />
          </div>
        ))}
      </div>

      {/* 最前面のコンテンツレイヤー */}
      <main className="fv-layer-wrapper">
        <p className="fv-top-text">Overture // 2026.05.24 New Release</p>
        <h1 className="title">Fvレイヤー</h1>
        <button className="move-btn" onClick={onEnterClick}>
          Enter
        </button>
      </main>
    </div>
  );
}
