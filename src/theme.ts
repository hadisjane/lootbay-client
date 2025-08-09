import { ThemeConfig } from 'antd';

// Color Palette
const primaryColor = '#7B61FF'; // A vibrant purple
const secondaryColor = '#4E419D';
const accentColor = '#F2C94C'; // A gold-like yellow for accents
const darkBg = '#1A1A2E';
const componentBg = '#162447';
const textColor = '#E0E0E0';
const textColorSecondary = '#BDBDBD';
const successColor = '#27AE60';
const errorColor = '#EB5757';
const warningColor = '#F2994A';

export const theme: ThemeConfig = {
  token: {
    // Colors
    colorPrimary: primaryColor,
    colorInfo: primaryColor,
    colorSuccess: successColor,
    colorError: errorColor,
    colorWarning: warningColor,
    colorTextBase: textColor,
    colorBgLayout: darkBg,
    colorBgContainer: componentBg,
    
    // Typography
    fontFamily: "'Inter', sans-serif",
    fontSize: 16,

    // Sizing
    borderRadius: 8,
    controlHeight: 40,
  },
  components: {
    Layout: {
      headerBg: `linear-gradient(90deg, ${secondaryColor} 0%, ${primaryColor} 100%)`,
      bodyBg: darkBg,
      siderBg: componentBg,
      footerBg: darkBg,
      headerPadding: '0 24px',
    },
    Button: {
      primaryShadow: `0 2px 0 ${secondaryColor}`,
      defaultGhostColor: textColor,
      ghostBg: 'transparent',
    },
    Card: {
      colorBgContainer: 'rgba(35, 40, 87, 0.6)',
      headerBg: 'rgba(22, 36, 71, 0.7)',
      actionsBg: 'rgba(22, 36, 71, 0.7)',
      colorBorderSecondary: `rgba(123, 97, 255, 0.3)`,
    },
    Input: {
      colorBgContainer: 'rgba(0,0,0,0.2)',
      colorBorder: 'rgba(123, 97, 255, 0.4)',
      hoverBorderColor: primaryColor,
    },
    Select: {
      colorBgContainer: 'rgba(0,0,0,0.2)',
      colorBorder: 'rgba(123, 97, 255, 0.4)',
      optionSelectedBg: primaryColor,
      // Fix for dropdown menu colors
      colorBgElevated: componentBg,
    },
    Table: {
      colorBgContainer: 'rgba(35, 40, 87, 0.6)',
      headerBg: 'rgba(22, 36, 71, 0.9)',
      rowHoverBg: 'rgba(123, 97, 255, 0.1)',
    },
    Modal: {
       colorBgElevated: componentBg,
       headerBg: componentBg,
       titleColor: textColor,
       colorText: textColorSecondary,
       colorTextHeading: textColor,
       contentBg: componentBg
    },
    Popconfirm: {
       colorBgElevated: componentBg,
       colorText: textColor,
    },
    Tooltip: {
      colorBgSpotlight: secondaryColor
    },
    Typography: {
      colorLink: accentColor,
      colorLinkHover: '#FFDE7D'
    }
  }
};