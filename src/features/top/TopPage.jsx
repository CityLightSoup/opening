import { useState, useEffect } from "react";
import { FvLayer } from "./components/FvLayer";
import { KvLayer } from "./components/KvLayer";
import "./TopPage.css";

const AUTO_TRANSITION_TIME = 6000; // 6秒で自動遷移

export function TopPage() {
  const [viewMode, setViewMode] = useState("fv");

  const toggleView = () => {
    setViewMode((prev) => (prev === "fv" ? "kv" : "fv"));
  };

  useEffect(() => {
    if (viewMode !== "fv") return;

    const timer = setTimeout(() => {
      setViewMode("kv");
    }, AUTO_TRANSITION_TIME);

    return () => clearTimeout(timer); // クリーンアップ（暴発防止）
  }, [viewMode]);

  return (
    <div className="top-page-container" data-view={viewMode}>
      {/* 3D/背景レイヤー */}
      <div className="layer-wrapper kv-layer-ui">
        <KvLayer
          isActive={viewMode === "kv"}
          onBackClick={() => setViewMode("fv")}
        />
      </div>

      {/* UI・フロントレイヤー */}
      <div className="layer-wrapper fv-layer-ui">
        <FvLayer onEnterClick={toggleView} isActive={viewMode === "fv"} />

        {/* 自動遷移タイムラインバー */}
        <div
          className={`timeline-bar ${viewMode === "fv" ? "running" : "reset"}`}
        />
      </div>
    </div>
  );
}
