const tintColorLight = '#2f95dc';
const tintColorDark = '#fff';

export default {
  light: {
    text: '#000',
    background: '#fff',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: '#fff',
    background: '#000',
    tint: tintColorDark,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorDark,
  },
  // 通用功能色（不区分明暗主题）
  warning: {
    background: '#FFF3CD',
    text: '#856404',
    border: '#FFEEBA',
  },
  danger: {
    background: '#F8D7DA',
    text: '#721C24',
    border: '#F5C6CB',
  },
  success: {
    background: '#D4EDDA',
    text: '#155724',
    border: '#C3E6CB',
  },
  info: {
    background: '#D1ECF1',
    text: '#0C5460',
    border: '#BEE5EB',
  },
  cacheBar: {
    background: '#E8E8E8',
    text: '#666666',
  },
};
