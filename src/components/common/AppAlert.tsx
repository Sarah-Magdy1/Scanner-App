/** @jsxImportSource nativewind */
import { Ionicons } from '@expo/vector-icons';
import { Modal, Text, TouchableOpacity, View } from 'react-native';

type AppAlertButton = {
  text: string;
  onPress?: () => void;
  style?: 'default' | 'cancel' | 'destructive';
};

type AppAlertProps = {
  visible: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  buttons: AppAlertButton[];
  onRequestClose?: () => void;
};

export function AppAlert({
  visible,
  icon = 'camera-outline',
  title,
  message,
  buttons,
  onRequestClose,
}: AppAlertProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onRequestClose}
    >
      <View className="flex-1 items-center justify-center bg-black/50 px-7">
        <View className="w-full max-w-[340px] items-center rounded-2xl bg-white p-5">
          <View className="mb-3.5 h-[52px] w-[52px] items-center justify-center rounded-full bg-chip-bg">
            <Ionicons name={icon} size={26} color="#C41E3A" />
          </View>

          <Text className="mb-1.5 text-center text-base font-bold text-gray-900">
            {title}
          </Text>
          <Text className="mb-5 text-center text-[13px] leading-[19px] text-gray-500">
            {message}
          </Text>

          <View className="w-full flex-row gap-2.5">
            {buttons.map((btn, i) => {
              const isCancel = btn.style === 'cancel';
              return (
                <TouchableOpacity
                  key={i}
                  className={`items-center justify-center rounded-[14px] py-3 ${
                    buttons.length > 1 ? 'flex-1' : ''
                  } ${isCancel ? 'bg-gray-100' : 'bg-brand-red'}`}
                  onPress={btn.onPress}
                  activeOpacity={0.85}
                >
                  <Text
                    className={`text-sm font-bold ${
                      isCancel ? 'text-gray-700' : 'text-white'
                    }`}
                  >
                    {btn.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}
