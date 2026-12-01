/** @jsxImportSource nativewind */
import { CameraView, useCameraPermissions } from 'expo-camera';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Animated, Linking, StyleSheet, Text, View } from 'react-native';

import { AppAlert } from '@/components/common/AppAlert';
import { useScanner } from '@/hooks/scan/useScanner';

export function ScannerScreen() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const { handleBarcodeScanned, isVerifying, unlock } = useScanner();
  const [isCameraActive, setIsCameraActive] = useState(true);
  const scanLine = useMemo(() => new Animated.Value(0), []);

  const alertVisible = !!permission && !permission.granted;
  const canAskAgain = permission?.canAskAgain ?? true;

  useFocusEffect(
    useCallback(() => {
      setIsCameraActive(true);
      unlock();
      return () => setIsCameraActive(false);
    }, [unlock]),
  );

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(scanLine, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(scanLine, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [scanLine]);

  const handleAlertCancel = () => router.back();

  const handleAlertConfirm = () => {
    if (canAskAgain) {
      requestPermission();
    } else {
      Linking.openSettings();
    }
  };

  if (!permission || !permission.granted) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#C41E3A" />
        <AppAlert
          visible={alertVisible}
          icon="camera-outline"
          title="Camera Access Needed"
          message={
            canAskAgain
              ? 'We need access to your camera to scan QR codes for access verification.'
              : 'Camera access is disabled. Please enable it from Settings to scan QR codes.'
          }
          buttons={[
            { text: 'Cancel', style: 'cancel', onPress: handleAlertCancel },
            {
              text: canAskAgain ? 'Grant Access' : 'Open Settings',
              onPress: handleAlertConfirm,
            },
          ]}
          onRequestClose={handleAlertCancel}
        />
      </View>
    );
  }

  const scanLineTranslateY = scanLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -150],
  });

  return (
    <View className="flex-1 bg-black">
      {isCameraActive && (
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
          onBarcodeScanned={isVerifying ? undefined : handleBarcodeScanned}
        />
      )}

      {/* Scanner overlay */}
      <View
        className="items-center justify-center"
        style={StyleSheet.absoluteFill}
        pointerEvents="box-none"
      >
        <View className="h-[240px] w-[240px] overflow-hidden rounded-[20px]">
          {/* Corner marks */}
          <View className="absolute left-3 top-3 z-10 h-[30px] w-[30px] border-l border-t border-brand-red" />
          <View className="absolute right-3 top-3 z-10 h-[30px] w-[30px] border-r border-t border-brand-red" />
          <View className="absolute bottom-3 left-3 z-10 h-[30px] w-[30px] border-b border-l border-brand-red" />
          <View className="absolute bottom-3 right-3 z-10 h-[30px] w-[30px] border-b border-r border-brand-red" />

          {/* Scan line */}
          <Animated.View
            className="absolute bottom-[45px] left-12 right-12 h-px bg-brand-red/65"
            style={{
              transform: [{ translateY: scanLineTranslateY }],
              elevation: 2,
            }}
          />
        </View>
      </View>

      {/* Verifying overlay */}
      {isVerifying && (
        <View className="items-center justify-center bg-black/60" style={StyleSheet.absoluteFill}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text className="mt-3 text-sm text-white">Verifying...</Text>
        </View>
      )}
    </View>
  );
}
