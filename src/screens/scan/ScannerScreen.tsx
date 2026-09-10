import { CameraView, useCameraPermissions } from 'expo-camera';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Linking,
  StyleSheet,
  Text,
  View
} from 'react-native';

import { AppAlert } from '@/components/common/AppAlert';
import { useScanner } from '@/hooks/scan/useScanner';

export function ScannerScreen() {
  const router = useRouter();

  const [permission, requestPermission] = useCameraPermissions();

  const { handleBarcodeScanned, isVerifying, unlock } = useScanner();

  const [isCameraActive, setIsCameraActive] = useState(true);

  // Custom alert state
  const [alertConfig, setAlertConfig] = useState<{
    visible: boolean;
    canAskAgain: boolean;
  }>({ visible: false, canAskAgain: true });

  // Scan line animation
  const scanLine = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      setIsCameraActive(true);
      unlock();

      return () => {
        setIsCameraActive(false);
      };
    }, [unlock])
  );

  // Scan line animation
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
      ])
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [scanLine]);

  // Camera permission
  useEffect(() => {
    if (!permission || permission.granted) return;

    setAlertConfig({ visible: true, canAskAgain: permission.canAskAgain });
  }, [permission]);

  const handleAlertCancel = () => {
    setAlertConfig((c) => ({ ...c, visible: false }));
    router.back();
  };

  const handleAlertConfirm = () => {
    setAlertConfig((c) => ({ ...c, visible: false }));
    if (alertConfig.canAskAgain) {
      requestPermission();
    } else {
      Linking.openSettings();
    }
  };

  // Permission loading / denied
  if (!permission || !permission.granted) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#C41E3A" />

        <AppAlert
          visible={alertConfig.visible}
          icon="camera-outline"
          title="Camera Access Needed"
          message={
            alertConfig.canAskAgain
              ? 'We need access to your camera to scan QR codes for access verification.'
              : 'Camera access is disabled. Please enable it from Settings to scan QR codes.'
          }
          buttons={[
            { text: 'Cancel', style: 'cancel', onPress: handleAlertCancel },
            {
              text: alertConfig.canAskAgain ? 'Grant Access' : 'Open Settings',
              onPress: handleAlertConfirm,
            },
          ]}
          onRequestClose={handleAlertCancel}
        />
      </View>
    );
  }

  // Move line from bottom 45px to top 45px
  const scanLineTranslateY = scanLine.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -150],
  });

  return (
    <View style={styles.flex}>

      {/* Camera */}
      {isCameraActive && (
        <CameraView
          style={styles.flex}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
          onBarcodeScanned={
            isVerifying ? undefined : handleBarcodeScanned
          }
        />
      )}

      {/* Scanner UI */}
      <View
        style={styles.overlay}
        pointerEvents="box-none"
      >
        <View style={styles.scannerWrapper}>

          {/* Scanner Frame */}
          <View style={styles.frame}>

            {/* Top Left */}
            <View
              style={[
                styles.corner,
                styles.cornerTL,
              ]}
            />

            {/* Top Right */}
            <View
              style={[
                styles.corner,
                styles.cornerTR,
              ]}
            />

            {/* Bottom Left */}
            <View
              style={[
                styles.corner,
                styles.cornerBL,
              ]}
            />

            {/* Bottom Right */}
            <View
              style={[
                styles.corner,
                styles.cornerBR,
              ]}
            />

            {/* Moving Scan Line */}
            <Animated.View
              style={[
                styles.scanLine,
                {
                  transform: [
                    {
                      translateY: scanLineTranslateY,
                    },
                  ],
                },
              ]}
            />
          </View>

      
        </View>
      </View>

      {/* Verification Loading */}
      {isVerifying && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator
            size="large"
            color="#FFFFFF"
          />

          <Text style={styles.loadingText}>
            Verifying...
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#000000',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  overlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scannerWrapper: {
    width: 280,
    height: 330,
    alignItems: 'center',
  },

  frame: {
    width: 240,
    height: 240,
    borderRadius: 20,
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },

  corner: {
    position: 'absolute',
    width: 30,
    height: 30,
    borderColor: '#C41E3A',
    zIndex: 0.5,
  },

  cornerTL: {
    top: 12,
    left: 12,
    borderTopWidth: 1,
    borderLeftWidth: 1,
  },

  cornerTR: {
    top: 12,
    right: 12,
    borderTopWidth: 1,
    borderRightWidth: 1,
  },

  cornerBL: {
    bottom: 12,
    left: 12,
    borderBottomWidth: 1,
    borderLeftWidth: 1,
  },

  cornerBR: {
    bottom: 12,
    right: 12,
    borderBottomWidth: 1,
    borderRightWidth: 1,
  },

  scanLine: {
    position: 'absolute',
    left: 48,
    right: 48,
    bottom: 45,
    height: 1,
    backgroundColor: 'rgba(196, 30, 58, 0.65)',
    shadowColor: '#C41E3A',
    shadowOpacity: 0.18,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    elevation: 2,
  },

  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#FFFFFF',
    marginTop: 12,
    fontSize: 14,
  },
});