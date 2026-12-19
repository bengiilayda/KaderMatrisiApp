import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

const STARS = Array.from({ length: 38 }).map((_, i) => ({
  id: i,
  x: Math.random() * width,
  size: Math.random() * 10 + 6,
  duration: Math.random() * 7000 + 6000,
  delay: Math.random() * 4000,
  opacity: Math.random() * 0.65 + 0.25,
}));

function FlyingStar({ star }) {
  const translateY = useRef(new Animated.Value(height + 40)).current;
  const twinkle = useRef(new Animated.Value(star.opacity)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.delay(star.delay),
        Animated.timing(translateY, {
          toValue: -40,
          duration: star.duration,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: height + 40,
          duration: 0,
          useNativeDriver: true,
        }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(twinkle, {
          toValue: 1,
          duration: 1600,
          useNativeDriver: true,
        }),
        Animated.timing(twinkle, {
          toValue: 0.2,
          duration: 1600,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <Animated.Text
      style={[
        styles.star,
        {
          left: star.x,
          fontSize: star.size,
          opacity: twinkle,
          transform: [{ translateY }],
        },
      ]}
    >
      ✦
    </Animated.Text>
  );
}

export default function StarfieldBackground({ children }) {
  return (
    <View style={styles.container}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        {STARS.map((star) => (
          <FlyingStar key={star.id} star={star} />
        ))}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D071A',
  },
  star: {
    position: 'absolute',
    color: '#FFFFFF',
    textShadowColor: 'rgba(255,255,255,0.9)',
    textShadowRadius: 6,
  },
});