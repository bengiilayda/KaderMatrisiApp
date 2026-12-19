import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, {
  G,
  Polygon,
  Line,
  Circle,
  Text as SvgText,
} from 'react-native-svg';

function ChartNode({
  x,
  y,
  val,
  label,
  nodeKey = null,
  onSelectArcana,
  bg = '#1E1535',
  stroke = '#B794F6',
  textCol = '#FFFFFF',
  radius = 12,
  fontSize = 10,
}) {
  const safeVal = val ?? '-';

  const handlePress = () => {
    if (typeof onSelectArcana === 'function') {
      onSelectArcana(safeVal, label || 'Matris Noktası', nodeKey);
    }
  };

  return (
    <G onPress={handlePress}>
      <Circle
        cx={x}
        cy={y}
        r={radius}
        fill={bg}
        stroke={stroke}
        strokeWidth={1.5}
      />
      <SvgText
        x={x}
        y={y + fontSize * 0.35}
        fill={textCol}
        fontSize={fontSize}
        fontWeight="bold"
        textAnchor="middle"
      >
        {safeVal}
      </SvgText>
    </G>
  );
}

export default function MatrixChart({ matrix, onSelectArcana }) {
  if (!matrix) {
    return null;
  }

  const size = 360;
  const c = size / 2;
  const r = 136;
  const diag = r * Math.SQRT1_2;

  // Ana 4 köşe (Kişisel Elmas)
  const A = { x: c - r, y: c }; // Sol (0 Yaş)
  const B = { x: c, y: c - r }; // Üst (20 Yaş)
  const C = { x: c + r, y: c }; // Sağ (40 Yaş)
  const D = { x: c, y: c + r }; // Alt (60 Yaş)

  // Soy Ağacı 4 köşe (Kare)
  const F = { x: c - diag, y: c - diag }; // 10 Yaş
  const G = { x: c + diag, y: c - diag }; // 30 Yaş
  const H = { x: c + diag, y: c + diag }; // 50 Yaş
  const I = { x: c - diag, y: c + diag }; // 70 Yaş

  // Para & Aşk hattı (Alt sağ üçgen)
  const d1Pos = { x: c, y: c + 68 };
  const c1Pos = { x: c + 80, y: c };

  const balPos = {
    x: (d1Pos.x + c1Pos.x) / 2,
    y: (d1Pos.y + c1Pos.y) / 2,
  };

  const lovePos = {
    x: (d1Pos.x + balPos.x) / 2,
    y: (d1Pos.y + balPos.y) / 2,
  };

  const moneyPos = {
    x: (c1Pos.x + balPos.x) / 2,
    y: (c1Pos.y + balPos.y) / 2,
  };

  return (
    <View style={styles.container}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Dış Sekizgen Çerçeve */}
        <Polygon
          points={`${B.x},${B.y} ${G.x},${G.y} ${C.x},${C.y} ${H.x},${H.y} ${D.x},${D.y} ${I.x},${I.y} ${A.x},${A.y} ${F.x},${F.y}`}
          fill="rgba(183, 148, 246, 0.06)"
          stroke="#5A4585"
          strokeWidth="1.2"
        />

        {/* Soy Ağacı Karesi */}
        <Polygon
          points={`${F.x},${F.y} ${G.x},${G.y} ${H.x},${H.y} ${I.x},${I.y}`}
          fill="none"
          stroke="#7E67B0"
          strokeWidth="1.5"
        />

        {/* Kişisel Elmas */}
        <Polygon
          points={`${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y} ${D.x},${D.y}`}
          fill="none"
          stroke="#B794F6"
          strokeWidth="1.8"
        />

        {/* Ana Eksenler */}
        <Line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke="#4C3B73" strokeWidth="1.2" />
        <Line x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#4C3B73" strokeWidth="1.2" />
        <Line
          x1={F.x}
          y1={F.y}
          x2={H.x}
          y2={H.y}
          stroke="#4C3B73"
          strokeWidth="1.1"
          strokeDasharray="4,4"
        />
        <Line
          x1={G.x}
          y1={G.y}
          x2={I.x}
          y2={I.y}
          stroke="#4C3B73"
          strokeWidth="1.1"
          strokeDasharray="4,4"
        />

        {/* Aşk & Para Kanalı Çizgisi */}
        <Line
          x1={d1Pos.x}
          y1={d1Pos.y}
          x2={c1Pos.x}
          y2={c1Pos.y}
          stroke="#F6AD55"
          strokeWidth="1.5"
        />

        {/* Soy Hattı Etiketleri */}
        <SvgText
          x={c - 42}
          y={c - 42}
          fill="#A79EC0"
          fontSize="7.5"
          transform={`rotate(45 ${c - 42} ${c - 42})`}
          textAnchor="middle"
        >
          Baba Soy Hattı
        </SvgText>
        <SvgText
          x={c + 42}
          y={c - 42}
          fill="#A79EC0"
          fontSize="7.5"
          transform={`rotate(-45 ${c + 42} ${c - 42})`}
          textAnchor="middle"
        >
          Anne Soy Hattı
        </SvgText>

        {/* Kalp ve Dolar Sembolleri */}
        <SvgText x={lovePos.x - 16} y={lovePos.y - 6} fill="#FC8181" fontSize="11">
          ♥
        </SvgText>
        <SvgText
          x={moneyPos.x + 12}
          y={moneyPos.y + 14}
          fill="#68D391"
          fontSize="11"
          fontWeight="bold"
        >
          $
        </SvgText>

        {/* 8 Yaş Dönemi Etiketleri */}
        <SvgText x={A.x - 8} y={A.y - 22} fill="#A79EC0" fontSize="7.5" textAnchor="middle">
          0 Yaş
        </SvgText>
        <SvgText x={F.x - 10} y={F.y - 16} fill="#A79EC0" fontSize="7.5" textAnchor="end">
          10 Yaş
        </SvgText>
        <SvgText x={B.x} y={B.y - 22} fill="#A79EC0" fontSize="7.5" textAnchor="middle">
          20 Yaş
        </SvgText>
        <SvgText x={G.x + 10} y={G.y - 16} fill="#A79EC0" fontSize="7.5" textAnchor="start">
          30 Yaş
        </SvgText>
        <SvgText x={C.x + 8} y={C.y - 22} fill="#A79EC0" fontSize="7.5" textAnchor="middle">
          40 Yaş
        </SvgText>
        <SvgText x={H.x + 12} y={H.y + 22} fill="#A79EC0" fontSize="7.5" textAnchor="start">
          50 Yaş
        </SvgText>
        <SvgText x={D.x} y={D.y + 29} fill="#A79EC0" fontSize="7.5" textAnchor="middle">
          60 Yaş
        </SvgText>
        <SvgText x={I.x - 12} y={I.y + 22} fill="#A79EC0" fontSize="7.5" textAnchor="end">
          70 Yaş
        </SvgText>

        {/* Soy Ağacı Köşeleri (F, G, H, I) */}
        <ChartNode x={F.x} y={F.y} val={matrix.F} label="Baba Soy Hattı Başı (F)" nodeKey="F" onSelectArcana={onSelectArcana} radius={12} stroke="#CBD5E0" />
        <ChartNode x={G.x} y={G.y} val={matrix.G} label="Anne Soy Hattı Başı (G)" nodeKey="G" onSelectArcana={onSelectArcana} radius={12} stroke="#CBD5E0" />
        <ChartNode x={H.x} y={H.y} val={matrix.H} label="Baba Soy Hattı Sonu (H)" nodeKey="H" onSelectArcana={onSelectArcana} radius={12} stroke="#CBD5E0" />
        <ChartNode x={I.x} y={I.y} val={matrix.I} label="Anne Soy Hattı Sonu (I)" nodeKey="I" onSelectArcana={onSelectArcana} radius={12} stroke="#CBD5E0" />

        {/* Soy Ağacı Dış Ara Noktaları (F2, G2, H2, I2) */}
        <ChartNode x={c - diag * 0.78} y={c - diag * 0.78} val={matrix.F2} label="Baba Soy Dış (F2)" nodeKey="F2" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#A0AEC0" />
        <ChartNode x={c + diag * 0.78} y={c - diag * 0.78} val={matrix.G2} label="Anne Soy Dış (G2)" nodeKey="G2" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#A0AEC0" />
        <ChartNode x={c + diag * 0.78} y={c + diag * 0.78} val={matrix.H2} label="Baba Soy Alt Dış (H2)" nodeKey="H2" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#A0AEC0" />
        <ChartNode x={c - diag * 0.78} y={c + diag * 0.78} val={matrix.I2} label="Anne Soy Alt Dış (I2)" nodeKey="I2" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#A0AEC0" />

        {/* Soy Ağacı İç Noktaları (F1, G1, H1, I1) */}
        <ChartNode x={c - diag * 0.56} y={c - diag * 0.56} val={matrix.F1} label="Baba Soy İç (F1)" nodeKey="F1" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#CBD5E0" />
        <ChartNode x={c + diag * 0.56} y={c - diag * 0.56} val={matrix.G1} label="Anne Soy İç (G1)" nodeKey="G1" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#CBD5E0" />
        <ChartNode x={c + diag * 0.56} y={c + diag * 0.56} val={matrix.H1} label="Baba Soy İç (H1)" nodeKey="H1" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#CBD5E0" />
        <ChartNode x={c - diag * 0.56} y={c + diag * 0.56} val={matrix.I1} label="Anne Soy İç (I1)" nodeKey="I1" onSelectArcana={onSelectArcana} radius={9.5} fontSize={8.5} stroke="#CBD5E0" />

        {/* Sol Eksen Ara Düğümler */}
        <ChartNode x={c - 104} y={c} val={matrix.A2} label="Sol Yetenek (A2)" nodeKey="A2" onSelectArcana={onSelectArcana} bg="#2B6CB0" stroke="#90CDF4" radius={10.5} fontSize={9} />
        <ChartNode x={c - 76} y={c} val={matrix.A1} label="Sol İç (A1)" nodeKey="A1" onSelectArcana={onSelectArcana} bg="#3182CE" stroke="#BEE3F8" radius={9.5} fontSize={8.5} />
        <ChartNode x={c - 46} y={c} val={matrix.centerLeft} label="Kalp Çakrası Giriş" nodeKey="centerLeft" onSelectArcana={onSelectArcana} bg="#2F855A" stroke="#9AE6B4" radius={9} fontSize={8} />

        {/* Üst Eksen Ara Düğümler */}
        <ChartNode x={c} y={c - 104} val={matrix.B2} label="Üst Yetenek (B2)" nodeKey="B2" onSelectArcana={onSelectArcana} bg="#2B6CB0" stroke="#90CDF4" radius={10.5} fontSize={9} />
        <ChartNode x={c} y={c - 76} y2={c} val={matrix.B1} label="Üst İç (B1)" nodeKey="B1" onSelectArcana={onSelectArcana} bg="#3182CE" stroke="#BEE3F8" radius={9.5} fontSize={8.5} />
        <ChartNode x={c} y={c - 46} val={matrix.centerTop} label="Üst Merkez Geçişi" nodeKey="centerTop" onSelectArcana={onSelectArcana} bg="#2F855A" stroke="#9AE6B4" radius={9} fontSize={8} />

        {/* Sağ Eksen Ara Düğümler */}
        <ChartNode x={c + 108} y={c} val={matrix.C2} label="Para Girişi (C2)" nodeKey="C2" onSelectArcana={onSelectArcana} bg="#DD6B20" stroke="#FBD38D" radius={10.5} fontSize={9} />
        <ChartNode x={c1Pos.x} y={c1Pos.y} val={matrix.C1} label="Maddi Karma (C1)" nodeKey="C1" onSelectArcana={onSelectArcana} bg="#ED8936" stroke="#FEEBC8" radius={9.5} fontSize={8.5} />
        <ChartNode x={c + 55} y={c} val={matrix.centerRight} label="Sağ Denge Geçişi" nodeKey="centerRight" onSelectArcana={onSelectArcana} bg="#1E1535" stroke="#B794F6" radius={9} fontSize={8} />
        <ChartNode x={c + 34} y={c} val={matrix.centerRightInner} label="Soy Merkezi / Sağ İç" nodeKey="centerRightInner" onSelectArcana={onSelectArcana} bg="#1E1535" stroke="#CBD5E0" radius={8.5} fontSize={8} />

        {/* Alt Eksen (Karmik Kuyruk) */}
        <ChartNode x={c} y={c + 104} val={matrix.D2} label="Karmik Kuyruk Orta (D2)" nodeKey="D2" onSelectArcana={onSelectArcana} bg="#C53030" stroke="#FEB2B2" radius={10.5} fontSize={9} />
        <ChartNode x={d1Pos.x} y={d1Pos.y} val={matrix.D1} label="Karmik Kuyruk Üst (D1)" nodeKey="D1" onSelectArcana={onSelectArcana} bg="#DD6B20" stroke="#FBD38D" radius={9.5} fontSize={8.5} />

        {/* Aşk, Denge ve Para Düğümleri */}
        <ChartNode x={lovePos.x} y={lovePos.y} val={matrix.lovePoint} label="Aşk Kanalı (♥)" nodeKey="lovePoint" onSelectArcana={onSelectArcana} bg="#1E1535" stroke="#FC8181" radius={9.5} fontSize={8.5} />
        <ChartNode x={balPos.x} y={balPos.y} val={matrix.channelBalance} label="Aşk & Para Dengesi" nodeKey="channelBalance" onSelectArcana={onSelectArcana} bg="#1E1535" stroke="#F6E05E" radius={9.5} fontSize={8.5} />
        <ChartNode x={moneyPos.x} y={moneyPos.y} val={matrix.moneyPoint} label="Para Kanalı ($)" nodeKey="moneyPoint" onSelectArcana={onSelectArcana} bg="#1E1535" stroke="#68D391" radius={9.5} fontSize={8.5} />

        {/* Ana 4 Büyük Renkli Köşe & Sarı Merkez */}
        <ChartNode x={A.x} y={A.y} val={matrix.A} label="Doğum Günü (A)" nodeKey="A" onSelectArcana={onSelectArcana} bg="#6B46C1" stroke="#E9D8FD" radius={17} fontSize={13} />
        <ChartNode x={B.x} y={B.y} val={matrix.B} label="Doğum Ayı (B)" nodeKey="B" onSelectArcana={onSelectArcana} bg="#6B46C1" stroke="#E9D8FD" radius={17} fontSize={13} />
        <ChartNode x={C.x} y={C.y} val={matrix.C} label="Doğum Yılı (C)" nodeKey="C" onSelectArcana={onSelectArcana} bg="#C53030" stroke="#FED7D7" radius={17} fontSize={13} />
        <ChartNode x={D.x} y={D.y} val={matrix.D} label="Karmik Görev (D)" nodeKey="D" onSelectArcana={onSelectArcana} bg="#C53030" stroke="#FED7D7" radius={17} fontSize={13} />
        <ChartNode x={c} y={c} val={matrix.E} label="Merkez • Ana Arkana (E)" nodeKey="E" onSelectArcana={onSelectArcana} bg="#ECC94B" stroke="#FFFFFF" textCol="#1A1025" radius={19} fontSize={14} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },
});