import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Svg, { Path } from 'react-native-svg';
import Ionicons from '@expo/vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import NotificationScreen from '../screens/NotificationScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

const DummyScreen = () => <View style={{ flex: 1, backgroundColor: '#FFFFFF' }} />;

const Tab = createBottomTabNavigator();
const { width } = Dimensions.get('window');

// Glitch offset fix karne ke liye widths optimize ki hain
const CONTAINER_PADDING = 16;
const TAB_BAR_WIDTH = width - (CONTAINER_PADDING * 2); 
const TABS_COUNT = 4; 
const TAB_WIDTH = TAB_BAR_WIDTH / TABS_COUNT;
const BAR_HEIGHT = 74;

// Fixed Glitch-Free SVG Path Generator
const getCurvePath = (xPosition: number) => {
  const curveWidth = 54; 
  const curveHeight = 15; 
  const r = 26; // Smooth Rounded Corners

  // Math fix: Curve position ko edges par restrict kiya taaki corners leak na karein
  const clampedX = Math.max(curveWidth / 2 + 4, Math.min(TAB_BAR_WIDTH - curveWidth / 2 - 4, xPosition));

  return `
    M ${r} 0
    L ${clampedX - curveWidth / 2} 0 
    C ${clampedX - curveWidth / 4} 0, ${clampedX - curveWidth / 3} ${curveHeight}, ${clampedX} ${curveHeight}
    C ${clampedX + curveWidth / 3} ${curveHeight}, ${clampedX + curveWidth / 4} 0, ${clampedX + curveWidth / 2} 0
    L ${TAB_BAR_WIDTH - r} 0
    C ${TAB_BAR_WIDTH - r / 2} 0, ${TAB_BAR_WIDTH} ${r / 2}, ${TAB_BAR_WIDTH} ${r}
    L ${TAB_BAR_WIDTH} ${BAR_HEIGHT - r}
    C ${TAB_BAR_WIDTH} ${BAR_HEIGHT - r / 2}, ${TAB_BAR_WIDTH - r / 2} ${BAR_HEIGHT}, ${TAB_BAR_WIDTH - r} ${BAR_HEIGHT}
    L ${r} ${BAR_HEIGHT}
    C ${r / 2} ${BAR_HEIGHT}, 0 ${BAR_HEIGHT - r / 2}, 0 ${BAR_HEIGHT - r}
    L 0 ${r}
    C 0 ${r / 2}, ${r / 2} 0, ${r} 0
    Z
  `;
};

const AnimatedPath = Animated.createAnimatedComponent(Path);

function UltraRoundedBlueTabBar({ state, descriptors, navigation }: any) {
  const animationValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animationValue, {
      toValue: state.index,
      useNativeDriver: false, 
      bounciness: 4,
      speed: 13,
    }).start();
  }, [state.index]);

  const getCenterX = (index: number) => {
    return index * TAB_WIDTH + TAB_WIDTH / 2;
  };

  const currentCenterX = animationValue.interpolate({
    inputRange: Array.from({ length: TABS_COUNT }, (_, i) => i),
    outputRange: Array.from({ length: TABS_COUNT }, (_, i) => getCenterX(i)),
  });

  const d = currentCenterX.interpolate({
    inputRange: [getCenterX(0), getCenterX(TABS_COUNT - 1)],
    outputRange: [getCurvePath(getCenterX(0)), getCurvePath(getCenterX(TABS_COUNT - 1))],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.tabBarWrapper}>
      {/* Absolute Rounded Blue Background Canvas with overflow control */}
      <View style={styles.svgContainer}>
        <Svg width={TAB_BAR_WIDTH} height={BAR_HEIGHT}>
          <AnimatedPath d={d} fill="#2563EB" /> 
        </Svg>
      </View>

      {/* Floating White Dot Inside the Dip */}
      <Animated.View
        style={[
          styles.floatingDot,
          {
            transform: [
              {
                translateX: currentCenterX.interpolate({
                  inputRange: [getCenterX(0), getCenterX(TABS_COUNT - 1)],
                  outputRange: [getCenterX(0) - 6, getCenterX(TABS_COUNT - 1) - 6], 
                }),
              },
            ],
          },
        ]}
      />

      {/* Tab Items */}
      <View style={styles.tabsGrid}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate({ name: route.name, merge: true });
            }
          };

          let iconName: any = 'home';
          let label = 'Home';
          if (route.name === 'Home') { iconName = 'home'; label = 'Home'; }
          else if (route.name === 'Setting') { iconName = 'settings'; label = 'Settings'; }
          else if (route.name === 'Likes') { iconName = 'heart'; label = 'Likes'; }
          else if (route.name === 'Notification') { iconName = 'notifications'; label = 'Alerts'; }
          else if (route.name === 'Profile') { iconName = 'person'; label = 'Profile'; }

          return (
            <TouchableOpacity
              key={route.key}
              activeOpacity={1}
              onPress={onPress}
              style={styles.tabItem}
            >
              <View style={styles.contentWrapper}>
                <Ionicons
                  name={isFocused ? iconName : `${iconName}-outline`}
                  size={22}
                  color={isFocused ? '#FFFFFF' : '#93C5FD'} 
                />
                <Text style={[styles.tabLabel, isFocused && styles.activeLabel]}>
                  {label}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

export default function BottomTabs() {
  return (
    <View style={styles.screenWrapper}>
      <Tab.Navigator
        tabBar={(props) => <UltraRoundedBlueTabBar {...props} />}
        screenOptions={{ headerShown: false }}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Setting" component={SettingsScreen} />
        {/* <Tab.Screen name="Likes" component={DummyScreen} /> */}
        <Tab.Screen name="Notification" component={NotificationScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </View>
  );
}

const styles = StyleSheet.create({
  screenWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
  },
  tabBarWrapper: {
    position: 'absolute',
    bottom: 30, 
    left: CONTAINER_PADDING,
    right: CONTAINER_PADDING,
    width: TAB_BAR_WIDTH,
    height: BAR_HEIGHT,
    backgroundColor: 'transparent',
    
    // Smooth Shadow
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 20,
  },
  svgContainer: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 26,
    overflow: 'hidden', // Kisi bhi extreme corner bleeding ko cut out kar dega
  },
  tabsGrid: {
    flexDirection: 'row',
    height: '100%',
    alignItems: 'center',
    zIndex: 5,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12, 
  },
  floatingDot: {
    position: 'absolute',
    top: 2, 
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2563EB', 
    zIndex: 10,
    
    shadowColor: '#ffffff',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.6,
    shadowRadius: 4,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '500',
    color: '#93C5FD', 
    marginTop: 4,
    letterSpacing: 0.1,
  },
  activeLabel: {
    color: '#FFFFFF', 
    fontWeight: '700',
  },
});