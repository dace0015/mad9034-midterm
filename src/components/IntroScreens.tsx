import { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

import { colors, space } from '@/constants/theme';
import { AppText } from './AppText';
import { Logo } from './Logo';

/**
 * Splash (logo + tagline) followed by the loading screen (pulsing pin),
 * then fades out to reveal Home. Shown once per app launch.
 */
export function IntroScreens({ onDone }: { onDone: () => void }) {
  const [phase, setPhase] = useState<'splash' | 'loading'>('splash');
  const fade = useState(() => new Animated.Value(1))[0];
  const pulse = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('loading'), 1400);
    const t2 = setTimeout(() => {
      Animated.timing(fade, { toValue: 0, duration: 350, useNativeDriver: true }).start(() => onDone());
    }, 1400 + 1600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [fade, onDone]);

  useEffect(() => {
    if (phase !== 'loading') return;
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 600, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 600, easing: Easing.in(Easing.quad), useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [phase, pulse]);

  const scale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.12] });
  const translateY = pulse.interpolate({ inputRange: [0, 1], outputRange: [0, -8] });
  const shadowScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 0.7] });

  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.root, { opacity: fade }]} pointerEvents="none">
      {phase === 'splash' ? (
        <View style={styles.center} accessibilityLabel="PawConnect. Trusted care, matched to your pet.">
          <Logo variant="full" color="ivory" size={56} />
          <AppText variant="h5" style={styles.tagline}>
            Trusted care, matched to your pet.
          </AppText>
        </View>
      ) : (
        <View style={styles.center} accessibilityLabel="Loading">
          <Animated.View style={{ transform: [{ translateY }, { scale }] }}>
            <Logo variant="compact" color="ivory" size={88} />
          </Animated.View>
          <Animated.View style={[styles.shadow, { transform: [{ scaleX: shadowScale }] }]} />
          <AppText variant="label" style={styles.loadingText}>
            Finding the right care…
          </AppText>
        </View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { backgroundColor: colors.brandCoral, zIndex: 100 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md },
  tagline: { color: colors.ivory, opacity: 0.95 },
  shadow: { width: 40, height: 6, borderRadius: 3, backgroundColor: 'rgba(43,37,34,0.18)', marginTop: -space.xs },
  loadingText: { color: colors.ivory, marginTop: space.md },
});
