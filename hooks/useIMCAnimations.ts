import { useRef, useEffect } from 'react';
import { Animated } from 'react-native';

export function useIMCAnimations() {
  const scaleIcon = useRef(new Animated.Value(1)).current;
  const scaleButton = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleIcon, {
          toValue: 1.05,
          duration: 900,
          useNativeDriver: true
        }),
        Animated.timing(scaleIcon, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true
        })
      ])
    ).start();
  }, []);

  function animarBotao() {
    Animated.sequence([
      Animated.timing(scaleButton, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true
      }),
      Animated.timing(scaleButton, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true
      })
    ]).start();
  }

  return {
    scaleIcon,
    scaleButton,
    progressAnim,
    animarBotao
  };
}