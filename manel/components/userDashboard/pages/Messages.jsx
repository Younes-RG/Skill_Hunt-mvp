import React from 'react';
import Topbar from '../../Topbar';
import { useTheme } from '../../ThemeContext';

export default function Messages() {
  const { C } = useTheme();
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", background: C.bgDeep }}>
      <Topbar title="Messages"/>
      <div style={{ padding: "60px 28px", textAlign: "center" }}>
        <div style={{ fontSize: 14, color: C.textSecond, fontFamily: "'Space Mono', monospace" }}>Messages</div>
        <div style={{ fontSize: 13, color: C.textMuted, marginTop: 8 }}>Page coming soon</div>
      </div>
    </div>
  );
}
