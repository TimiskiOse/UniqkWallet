import { TextInputProps, TouchableOpacityProps } from "react-native";

declare interface ButtonProps extends TouchableOpacityProps {
  title: string;
  bgVariant?: "primary" | "secondary" | "danger" | "outline" | "success";
  textVariant?: "primary" | "default" | "secondary" | "danger" | "success";
  IconLeft?: React.ComponentType<any>;
  IconRight?: React.ComponentType<any>;
  IconLeftProps?: any;
  className?: string;
  textStyle?: TextInputProps["style"];
}

declare interface InputFieldProps extends TextInputProps {
  secureTextEntry?: boolean;
  containerStyle?: string;
  inputStyle?: string;
  className?: string;
  placeholder: string;
  placeholderTextColor?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  iconStyleLeft?: string;
  iconStyleRight?: string;
  label?: string;
  onRightIconPress?: () => void;
}


declare interface GradientButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  rightIcon?: React.ReactNode;
  gradientColors?: [string, string, ...string[]];
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
}


declare interface SuccessScreenProps {
  title?: string;
  message?: string;
  buttonText?: string;
  onButtonPress?: () => void;
  imageSource?: ImageSourcePropType;
}

declare interface ConfirmModalProps {
  visible: boolean;
  onClose: () => void;
  onProceed: () => void;
  amount: string;
  bank: string;
  accountName: string;
  icon: any;
}
