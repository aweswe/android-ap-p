import React, { useCallback } from 'react';
import { StyleSheet, Dimensions, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';
import { ImageResizeMode, ImageSourcePropType } from 'react-native';

interface ZoomableImageProps {
    source: ImageSourcePropType;
    resizeMode?: ImageResizeMode;
}

const ZoomableImage = ({ source, resizeMode = 'contain' }: ZoomableImageProps) => {
    const { width, height } = useWindowDimensions();
    const isTablet = width >= 768;

    const scale = useSharedValue(1);
    const savedScale = useSharedValue(1);
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const savedTranslateX = useSharedValue(0);
    const savedTranslateY = useSharedValue(0);
    const isZoomed = useSharedValue(false);

    const resetZoom = useCallback(() => {
        'worklet';
        scale.value = withTiming(1);
        savedScale.value = 1;
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
        isZoomed.value = false;
    }, []);

    const handleResetPress = useCallback(() => {
        scale.value = withTiming(1);
        savedScale.value = 1;
        translateX.value = withTiming(0);
        translateY.value = withTiming(0);
        savedTranslateX.value = 0;
        savedTranslateY.value = 0;
        isZoomed.value = false;
    }, []);

    // Pinch gesture for zooming
    const pinch = Gesture.Pinch()
        .onUpdate((event) => {
            scale.value = savedScale.value * event.scale;
        })
        .onEnd(() => {
            if (scale.value < 1) {
                resetZoom();
            } else if (scale.value > 4) {
                scale.value = withTiming(4);
                savedScale.value = 4;
                isZoomed.value = true;
            } else {
                savedScale.value = scale.value;
                isZoomed.value = scale.value > 1.1;
            }
        });

    // Pan gesture - only active when zoomed in
    const pan = Gesture.Pan()
        .averageTouches(true)
        .minPointers(1)
        .onUpdate((event) => {
            if (savedScale.value > 1) {
                translateX.value = savedTranslateX.value + event.translationX;
                translateY.value = savedTranslateY.value + event.translationY;
            }
        })
        .onEnd(() => {
            savedTranslateX.value = translateX.value;
            savedTranslateY.value = translateY.value;
        })
        .activeOffsetX([-20, 20])
        .activeOffsetY([-20, 20]);

    // Double tap for quick zoom toggle
    const doubleTap = Gesture.Tap()
        .numberOfTaps(2)
        .onEnd(() => {
            if (scale.value > 1) {
                resetZoom();
            } else {
                scale.value = withTiming(2.5);
                savedScale.value = 2.5;
                isZoomed.value = true;
            }
        });

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateX: translateX.value },
            { translateY: translateY.value },
            { scale: scale.value },
        ],
    }));

    const resetButtonStyle = useAnimatedStyle(() => ({
        opacity: isZoomed.value ? 1 : 0,
        pointerEvents: isZoomed.value ? 'auto' : 'none',
    }));

    const composed = Gesture.Race(
        doubleTap,
        Gesture.Simultaneous(pinch, pan)
    );

    const containerStyle = React.useMemo(() => [styles.container, { width, height }], [width, height]);
    const imageStaticStyle = React.useMemo(() => [styles.image, { width }], [width]);

    return (
        <GestureDetector gesture={composed}>
            <Animated.View style={containerStyle}>
                <Animated.Image
                    source={source}
                    style={[imageStaticStyle, animatedStyle]}
                    resizeMode={resizeMode}
                />

                {/* Reset Zoom Button - appears when zoomed */}
                <Animated.View style={[
                    styles.resetButtonContainer,
                    isTablet && styles.resetButtonContainerTablet,
                    resetButtonStyle
                ]}>
                    <TouchableOpacity
                        style={[styles.resetButton, isTablet && styles.resetButtonTablet]}
                        onPress={handleResetPress}
                        activeOpacity={0.8}
                        accessibilityRole="button"
                        accessibilityLabel="Reset zoom level"
                    >
                        <View style={styles.closeIcon}>
                            <View style={[styles.closeLine, isTablet && styles.closeLineTablet]} />
                            <View style={[styles.closeLine, styles.closeLineRotated, isTablet && styles.closeLineTablet]} />
                        </View>
                    </TouchableOpacity>
                </Animated.View>
            </Animated.View>
        </GestureDetector>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
    },
    image: {
        height: '100%',
    },
    resetButtonContainer: {
        position: 'absolute',
        top: 40, // Moved way up (was 120)
        right: 20,
    },
    resetButtonContainerTablet: {
        top: 60,
        right: 40,
    },
    resetButton: {
        width: 34, // "little smaller" (was 44)
        height: 34,
        borderRadius: 17,
        backgroundColor: '#000000', // Solid black for guaranteed visibility
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ffffff', // White border to contrast on black or colors
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 4,
        elevation: 10,
    },
    resetButtonTablet: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    closeIcon: {
        width: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeLine: {
        position: 'absolute',
        width: 14, // Proportional
        height: 2.5,
        backgroundColor: '#ffffff', // White cross
        borderRadius: 1.25,
        transform: [{ rotate: '45deg' }],
    },
    closeLineTablet: {
        width: 20,
        height: 3,
    },
    closeLineRotated: {
        transform: [{ rotate: '-45deg' }],
    },
});

export default ZoomableImage;
