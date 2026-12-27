import React, { useState, useEffect, useRef } from "react";
import { StyleSheet, View, ScrollView, Text, TouchableOpacity, Animated, PanResponder, Dimensions, Platform, Image } from "react-native";
import Svg, { Circle, Line, Rect, LinearGradient, Defs, Stop, Polyline, RadialGradient } from "react-native-svg";

const { width, height } = Dimensions.get("window");

const COLORS = {
  bg: "#070709",
  wall: "#0e0e12",
  gold: "#d4af37",
  goldDim: "rgba(212, 175, 55, 0.25)",
  text: "#f2f0eb",
  muted: "#8a867e",
};

const artPieces = [
  {
    num: "Exhibit 01",
    title: "Data Flow Visualization",
    artist: "Interactive D3.js — 2026",
    type: "orbit",
    screen: "Art1",
    preview: null,
  },
  {
    num: "Exhibit 02",
    title: "Internet Gender Gap",
    artist: "Corruption Index Study — 2026",
    type: "waves",
    screen: "Art2",
    preview: null,
  },
  {
    num: "Exhibit 03",
    title: "Color Harmonies",
    artist: "Generative Color Theory — 2026",
    type: "monolith",
    screen: "Art3",
    preview: null,
  },
  {
    num: "Exhibit 04",
    title: "Population Galaxy",
    artist: "Spiral Visualization — 2026",
    type: "particles",
    screen: "Art4",
    preview: null,
  },
  {
    num: "Exhibit 05",
    title: "Circadian Rhythms",
    artist: "Global Sunrise/Sunset — 2026",
    type: "horizon",
    screen: "Art5",
    preview: null,
  },
  {
    num: "Exhibit 06",
    title: "Global Weather Symphony",
    artist: "Real-time Weather Data — 2026",
    type: "orbit",
    screen: "Art6",
    preview: null,
  },
];

const GenerativeArt = ({ type, time }) => {
  const w = 320;
  const h = 410;

  if (type === "orbit") {
    const orbits = [];
    for (let i = 0; i < 42; i++) {
      const angle = time * 0.6 + i * 0.15;
      const r = 45 + Math.sin(time + i * 0.3) * 35 + i * 1.4;
      const x = w / 2 + Math.cos(angle) * r * 0.85;
      const y = h / 2 + Math.sin(angle * 1.2) * r;
      orbits.push(
        <Circle
          key={i}
          cx={x}
          cy={y}
          r={1.6}
          fill={`rgba(212, 175, 55, ${0.15 + (i / 42) * 0.7})`}
        />
      );
    }
    return (
      <Svg width={w} height={h}>
        <Rect width={w} height={h} fill="#060608" />
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" r="70">
            <Stop offset="0" stopColor="rgba(255, 225, 140, 0.35)" />
            <Stop offset="1" stopColor="transparent" />
          </RadialGradient>
        </Defs>
        <Rect width={w} height={h} fill="url(#glow)" />
        {orbits}
      </Svg>
    );
  }

  if (type === "waves") {
    const lines = [];
    for (let j = 0; j < 18; j++) {
      const points = [];
      for (let x = 0; x <= w; x += 6) {
        const y = h / 2 + Math.sin(x * 0.02 + time + j * 0.25) * (40 + j * 4) * Math.cos(time * 0.4);
        points.push(`${x},${y}`);
      }
      lines.push(
        <Polyline
          key={j}
          points={points.join(" ")}
          stroke={`rgba(212, 175, 55, ${0.12 + j * 0.03})`}
          strokeWidth={1.2}
          fill="none"
        />
      );
    }
    return (
      <Svg width={w} height={h}>
        <Rect width={w} height={h} fill="#060608" />
        {lines}
      </Svg>
    );
  }

  if (type === "monolith") {
    const rects = [];
    for (let i = 1; i <= 9; i++) {
      const pulse = Math.sin(time * 1.2 - i * 0.4) * 8;
      const rw = i * 26 + pulse;
      const rh = i * 34 + pulse;
      rects.push(
        <Rect
          key={i}
          x={(w - rw) / 2}
          y={(h - rh) / 2}
          width={rw}
          height={rh}
          stroke={`rgba(235, 225, 200, ${0.08 + (10 - i) * 0.05})`}
          strokeWidth={1.5}
          fill="none"
        />
      );
    }
    return (
      <Svg width={w} height={h}>
        <Rect width={w} height={h} fill="#060608" />
        {rects}
      </Svg>
    );
  }

  if (type === "particles") {
    const particles = [];
    for (let i = 0; i < 65; i++) {
      const px = ((Math.sin(i * 12.989 + time * 0.25) + 1) / 2) * w;
      const py = ((Math.cos(i * 78.233 + time * 0.2) + 1) / 2) * h;
      particles.push(
        <Circle
          key={i}
          cx={px}
          cy={py}
          r={(i % 3) + 0.8}
          fill={i % 4 === 0 ? "rgba(212,175,55,0.75)" : "rgba(255,255,255,0.35)"}
        />
      );
    }
    return (
      <Svg width={w} height={h}>
        <Rect width={w} height={h} fill="#060608" />
        {particles}
      </Svg>
    );
  }

  if (type === "horizon") {
    const yShift = Math.sin(time * 0.7) * 35;
    return (
      <Svg width={w} height={h}>
        <Defs>
          <LinearGradient id="horizonGrad" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#090d16" />
            <Stop offset={`${0.5 + yShift / 400}`} stopColor="#b8862d" />
            <Stop offset={`${0.54 + yShift / 400}`} stopColor="#f5d78e" />
            <Stop offset="1" stopColor="#070709" />
          </LinearGradient>
        </Defs>
        <Rect width={w} height={h} fill="url(#horizonGrad)" />
      </Svg>
    );
  }

  return null;
};

const Exhibit = ({ piece, onPress }) => {
  const [time, setTime] = useState(0);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => setTime((t) => t + 0.016), 16);
    return () => clearInterval(interval);
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 1.05,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      friction: 5,
    }).start();
  };

  return (
    <TouchableOpacity 
      style={styles.exhibit} 
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <View style={styles.spotlight} />
      <Animated.View
        style={[
          styles.frameWrapper,
          {
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.matBoard}>
          {piece.preview ? (
            <Image 
              source={piece.preview} 
              style={styles.previewImage}
              resizeMode="cover"
            />
          ) : (
            <GenerativeArt type={piece.type} time={time} />
          )}
        </View>
      </Animated.View>
      <View style={styles.reflection} />
      <View style={styles.placard}>
        <Text style={styles.placardNum}>{piece.num}</Text>
        <Text style={styles.placardTitle}>{piece.title}</Text>
        <Text style={styles.placardArtist}>{piece.artist}</Text>
        <TouchableOpacity style={styles.viewBtn} onPress={onPress}>
          <Text style={styles.viewBtnText}>View Artwork</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  roomEnvironment: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: COLORS.bg,
  },
  header: {
    position: "absolute",
    top: 28,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 20,
  },
  brand: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 20,
    letterSpacing: 9,
    color: COLORS.text,
  },
  brandSpan: {
    color: COLORS.gold,
  },
  controls: {
    flexDirection: "row",
    gap: 14,
  },
  pillBtn: {
    backgroundColor: "rgba(15, 15, 20, 0.75)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    paddingHorizontal: 18,
    paddingVertical: 9,
    borderRadius: 999,
    fontSize: 11,
    letterSpacing: 4,
    color: COLORS.text,
  },
  pillBtnActive: {
    borderColor: COLORS.gold,
    color: COLORS.gold,
  },
  viewport: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  galleryTrack: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: width * 0.32,
    gap: 140,
  },
  exhibit: {
    width: 360,
    alignItems: "center",
  },
  spotlight: {
    position: "absolute",
    top: -140,
    width: 440,
    height: 520,
    backgroundColor: "rgba(255, 244, 214, 0.06)",
    borderRadius: 220,
    zIndex: -1,
  },
  frameWrapper: {
    width: 340,
    height: 430,
    padding: 18,
    backgroundColor: "#14141a",
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.35)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 35 },
    shadowOpacity: 0.85,
    shadowRadius: 70,
  },
  matBoard: {
    flex: 1,
    backgroundColor: "#060608",
    padding: 10,
    overflow: "hidden",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  reflection: {
    width: 320,
    height: 60,
    marginTop: 28,
    backgroundColor: "rgba(212, 175, 55, 0.08)",
    borderRadius: 160,
    opacity: 0.5,
  },
  placard: {
    marginTop: 10,
    alignItems: "center",
    maxWidth: 320,
  },
  placardNum: {
    fontSize: 10,
    letterSpacing: 7,
    color: COLORS.gold,
    textTransform: "uppercase",
    marginBottom: 6,
  },
  placardTitle: {
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
    fontSize: 22,
    letterSpacing: 1,
    color: COLORS.text,
    fontWeight: "400",
  },
  placardArtist: {
    fontSize: 11,
    letterSpacing: 4,
    textTransform: "uppercase",
    color: COLORS.muted,
    marginTop: 5,
  },
  viewBtn: {
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: "rgba(212, 175, 55, 0.15)",
    borderWidth: 1,
    borderColor: "rgba(212, 175, 55, 0.4)",
    borderRadius: 999,
  },
  viewBtnText: {
    fontSize: 10,
    letterSpacing: 3,
    textTransform: "uppercase",
    color: COLORS.gold,
  },
  footer: {
    position: "absolute",
    bottom: 28,
    left: 48,
    right: 48,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    zIndex: 20,
  },
  footerText: {
    fontSize: 11,
    letterSpacing: 4,
    textTransform: "uppercase",
    color: COLORS.muted,
  },
  progressTrack: {
    width: 240,
    height: 2,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    width: "20%",
    backgroundColor: COLORS.gold,
  },
  counter: {
    fontSize: 11,
    letterSpacing: 4,
    textTransform: "uppercase",
    color: COLORS.muted,
  },
});

export default function ArtGallery({ navigation }) {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(20);
  const [currentIndex, setCurrentIndex] = useState(1);

  useEffect(() => {
    if (Platform.OS === 'web' && scrollRef.current) {
      const scrollView = scrollRef.current;
      
      const handleWheel = (e) => {
        e.preventDefault();
        if (scrollView.scrollTo) {
          const currentScroll = scrollView.scrollLeft || 0;
          scrollView.scrollTo({
            x: currentScroll + e.deltaY,
            animated: false,
          });
        }
      };

      scrollView.addEventListener('wheel', handleWheel, { passive: false });
      return () => scrollView.removeEventListener('wheel', handleWheel);
    }
  }, []);

  const handleScroll = (event) => {
    const scrollX = event.nativeEvent.contentOffset.x;
    const maxScroll = (360 + 140) * artPieces.length - width;
    const newProgress = Math.min(100, Math.max(15, (scrollX / maxScroll) * 100));
    setProgress(newProgress);
    
    const newIndex = Math.min(artPieces.length, Math.floor((scrollX / maxScroll) * artPieces.length) + 1);
    setCurrentIndex(newIndex);
  };

  const handleViewArt = (screenName) => {
    navigation.navigate(screenName);
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <View style={styles.roomEnvironment} />
      
      <View style={styles.header}>
        <Text style={styles.brand}>
          DATA AND ART <Text style={styles.brandSpan}>//</Text> ROOM I
        </Text>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.pillBtn} onPress={handleBack}>
            Back
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.galleryTrack}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        scrollEnabled={Platform.OS === 'web' ? true : true}
        keyboardShouldPersistTaps="handled"
      >
        {artPieces.map((piece, index) => (
          <Exhibit key={index} piece={piece} onPress={() => handleViewArt(piece.screen)} />
        ))}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Scroll to Explore</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
        <Text style={styles.counter}>
          0{currentIndex} / 0{artPieces.length}
        </Text>
      </View>
    </View>
  );
}
