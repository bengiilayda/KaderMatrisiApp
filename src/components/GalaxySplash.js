import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');

// Parıldayan sabit yıldızlar
const TWINKLE_STARS = Array.from({ length: 45 }).map((_, i) => ({
  id: i,
  x: Math.random() * width,
  y: Math.random() * height,
  size: Math.random() * 3 + 1.5,
  delay: Math.random() * 2000,
}));

// Kayan yıldızlar (sağ üstten sol alta)
const SHOOTING_STARS = [
  { id: 0, startX: width * 0.9, startY: height * 0.12, delay: 200 },
  { id: 1, startX: width * 0.6, startY: height * 0.08, delay: 1100 },
  { id: 2, startX: width * 1.0, startY: height * 0.35, delay: 1900 },
];

function TwinklingStar({ star }) {
  const opacity = useRef(new Animated.Value(0.2)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(star.delay),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.2,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.dotStar,
        {
          left: star.x,
          top: star.y,
          width: star.size,
          height: star.size,
          borderRadius: star.size / 2,
          opacity,
        },
      ]}
    />
  );
}

function ShootingStar({ item }) {
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(item.delay),
        Animated.parallel([
          Animated.timing(opacity, {
            toValue: 1,
            duration: 200,
            useNativeDriver: true,
          }),
          Animated.timing(translateX, {
            toValue: -width * 0.9,
            duration: 950,
            useNativeDriver: true,
          }),
          Animated.timing(translateY, {
            toValue: width * 0.55,
            duration: 950,
            useNativeDriver: true,
          }),
        ]),
        Animated.timing(opacity, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(translateX, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 0, duration: 0, useNativeDriver: true }),
        Animated.delay(1400),
      ])
    ).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.shootingStar,
        {
          left: item.startX,
          top: item.startY,
          opacity,
          transform: [
            { translateX },
            { translateY },
            { rotate: '-32deg' },
          ],
        },
      ]}
    />
  );
}

export default function GalaxySplash({ onFinish }) {
  const fadeOut = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(0.85)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 6,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(fadeOut, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start(() => {
        if (onFinish) onFinish();
      });
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeOut }]}>
      {/* Mavi - Mor Galaksi Aura Katmanları */}
      <View style={styles.purpleGlow} />
      <View style={styles.blueGlow} />
      <View style={styles.pinkGlow} />

      {/* Parıldayan Yıldızlar */}
      {TWINKLE_STARS.map((s) => (
        <TwinklingStar key={s.id} star={s} />
      ))}

      {/* Kayan Yıldızlar */}
      {SHOOTING_STARS.map((item) => (
        <ShootingStar key={item.id} item={item} />
      ))}

      {/* Merkez Logo & Başlık */}
      <Animated.View style={[styles.centerBox, { transform: [{ scale }] }]}>
        <Text style={styles.symbol}>✦</Text>
        <Text style={styles.title}>Kader Matrisi</Text>
        <Text style={styles.subtitle}>22 Arkana • Kozmik Enerji Haritan</Text>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090418',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  purpleGlow: {
    position: 'absolute',
    width: width * 1.1,
    height: width * 1.1,
    borderRadius: width * 0.55,
    backgroundColor: 'rgba(124, 58, 237, 0.28)',
    top: -height * 0.12,
    left: -width * 0.25,
  },
  blueGlow: {
    position: 'absolute',
    width: width * 1.15,
    height: width * 1.15,
    borderRadius: width * 0.57,
    backgroundColor: 'rgba(37, 99, 235, 0.25)',
    bottom: -height * 0.18,
    right: -width * 0.28,
  },
  pinkGlow: {
    position: 'absolute',
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: 'rgba(192, 132, 252, 0.14)',
  },
  dotStar: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    shadowColor: '#C4B5FD',
    shadowOpacity: 0.9,
    shadowRadius: 4,
  },
  shootingStar: {
    position: 'absolute',
    width: 90,
    height: 2,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    shadowColor: '#93C5FD',
    shadowOpacity: 1,
    shadowRadius: 8,
  },
  centerBox: {
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  symbol: {
    fontSize: 58,
    color: '#E9D5FF',
    textShadowColor: '#8B5CF6',
    textShadowRadius: 18,
    marginBottom: 8,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1.5,
    textShadowColor: 'rgba(96, 165, 250, 0.85)',
    textShadowRadius: 14,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#C4B5FD',
    marginTop: 8,
    letterSpacing: 0.8,
  },
});