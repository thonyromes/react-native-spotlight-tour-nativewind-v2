import { responsiveScreenHeight, responsiveScreenWidth } from "react-native-responsive-dimensions";
export function vw(percentage, safeAreaInsets) {
    const screenWidth = responsiveScreenWidth(percentage);
    if (safeAreaInsets) {
        const availableWidth = responsiveScreenWidth(100) - safeAreaInsets.left - safeAreaInsets.right;
        return (availableWidth * percentage) / 100;
    }
    return screenWidth;
}
export function vh(percentage, safeAreaInsets) {
    const screenHeight = responsiveScreenHeight(percentage);
    if (safeAreaInsets) {
        const availableHeight = responsiveScreenHeight(100) - safeAreaInsets.top - safeAreaInsets.bottom;
        return (availableHeight * percentage) / 100;
    }
    return screenHeight;
}
/**
 * Get safe area adjusted viewport width
 */
export function safeVw(percentage, safeAreaInsets) {
    return vw(percentage, safeAreaInsets);
}
/**
 * Get safe area adjusted viewport height
 */
export function safeVh(percentage, safeAreaInsets) {
    return vh(percentage, safeAreaInsets);
}
//# sourceMappingURL=responsive.js.map