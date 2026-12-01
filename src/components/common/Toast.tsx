/** @jsxImportSource nativewind */
import { useEffect, useMemo } from 'react';
import { Animated, Text } from 'react-native';

import { useToastStore } from '@/store/toast.store';

export function Toast() {
  const message = useToastStore((s) => s.message);
  const type = useToastStore((s) => s.type);
  const hide = useToastStore((s) => s.hide);
  const opacity = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    if (!message) return;

    Animated.timing(opacity, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();

    const timer = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => hide());
    }, 3000);

    return () => clearTimeout(timer);
  }, [message, opacity, hide]);

  if (!message) return null;

  return (
    <Animated.View
      className={`absolute left-5 right-5 top-[60px] z-50 rounded-xl px-4 py-3.5 ${
        type === 'error' ? 'bg-brand-red' : 'bg-green-600'
      }`}
      style={{ opacity, elevation: 10 }}
    >
      <Text className="text-center font-semibold text-white">{message}</Text>
    </Animated.View>
  );
}
