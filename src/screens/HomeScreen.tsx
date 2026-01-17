import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ImageBackground,
    StatusBar,
    useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
    const navigation = useNavigation();
    const { width, height } = useWindowDimensions();
    const isTablet = width >= 768;
    const isLandscape = width > height;

    return (
        <View style={styles.container}>
            <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

            {/* Hero Background */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200' }}
                style={styles.heroBackground}
                resizeMode="cover"
            >
                {/* Gradient Overlay */}
                <View style={[
                    styles.gradientOverlay,
                    isTablet && styles.gradientOverlayTablet,
                    isLandscape && styles.gradientOverlayLandscape,
                ]}>
                    {/* Header */}
                    <View style={styles.header}>
                        <Text style={[styles.logo, isTablet && styles.logoTablet]}>Gallery</Text>
                        <View style={styles.headerRight}>
                            <TouchableOpacity style={[styles.iconButton, isTablet && styles.iconButtonTablet]}>
                                <View style={styles.menuIcon}>
                                    <View style={[styles.menuLine, isTablet && styles.menuLineTablet]} />
                                    <View style={[styles.menuLine, styles.menuLineShort, isTablet && styles.menuLineTablet]} />
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Hero Content */}
                    <View style={[
                        styles.heroContent,
                        isTablet && styles.heroContentTablet,
                        isLandscape && styles.heroContentLandscape,
                    ]}>
                        <Text style={[styles.heroTitle, isTablet && styles.heroTitleTablet]}>
                            Beautiful{'\n'}Moments
                        </Text>
                        <Text style={[
                            styles.heroDescription,
                            isTablet && styles.heroDescriptionTablet
                        ]}>
                            Explore stunning collections of photography captured from around the world
                        </Text>

                        <TouchableOpacity
                            style={[styles.exploreButton, isTablet && styles.exploreButtonTablet]}
                            onPress={() => (navigation as any).navigate('MenuTab')}
                        >
                            <Text style={[styles.exploreButtonText, isTablet && styles.exploreButtonTextTablet]}>
                                Explore Now
                            </Text>
                            <View style={styles.arrowIcon}>
                                <View style={styles.arrowLine} />
                                <View style={styles.arrowHead} />
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* Stats */}
                    <View style={[
                        styles.statsContainer,
                        isTablet && styles.statsContainerTablet,
                        isLandscape && styles.statsContainerLandscape,
                    ]}>
                        <View style={styles.statItem}>
                            <Text style={[styles.statNumber, isTablet && styles.statNumberTablet]}>500+</Text>
                            <Text style={[styles.statLabel, isTablet && styles.statLabelTablet]}>PHOTOS</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={[styles.statNumber, isTablet && styles.statNumberTablet]}>12</Text>
                            <Text style={[styles.statLabel, isTablet && styles.statLabelTablet]}>CATEGORIES</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={[styles.statNumber, isTablet && styles.statNumberTablet]}>4K</Text>
                            <Text style={[styles.statLabel, isTablet && styles.statLabelTablet]}>QUALITY</Text>
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    heroBackground: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    gradientOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.45)',
        paddingTop: 50,
        paddingHorizontal: 24,
        justifyContent: 'space-between',
        paddingBottom: 100,
    },
    gradientOverlayTablet: {
        paddingHorizontal: 60,
        paddingTop: 40,
        paddingBottom: 120,
    },
    gradientOverlayLandscape: {
        paddingBottom: 100,
        paddingTop: 30,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        fontSize: 28,
        fontWeight: '700',
        color: '#ffffff',
        letterSpacing: 1,
    },
    logoTablet: {
        fontSize: 36,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconButtonTablet: {
        width: 56,
        height: 56,
        borderRadius: 28,
    },
    menuIcon: {
        width: 22,
        height: 16,
        justifyContent: 'space-between',
    },
    menuLine: {
        width: 22,
        height: 2.5,
        backgroundColor: '#ffffff',
        borderRadius: 2,
    },
    menuLineTablet: {
        width: 26,
        height: 3,
    },
    menuLineShort: {
        width: 16,
    },
    heroContent: {
        flex: 1,
        justifyContent: 'center',
        paddingTop: 20,
    },
    heroContentTablet: {
        maxWidth: 550,
        paddingTop: 0,
    },
    heroContentLandscape: {
        paddingTop: 0,
        justifyContent: 'center',
    },
    heroTitle: {
        fontSize: 44,
        fontWeight: '800',
        color: '#ffffff',
        lineHeight: 52,
        marginBottom: 16,
    },
    heroTitleTablet: {
        fontSize: 64,
        lineHeight: 72,
        marginBottom: 20,
    },
    heroDescription: {
        fontSize: 15,
        color: 'rgba(255, 255, 255, 0.75)',
        lineHeight: 24,
        marginBottom: 28,
        maxWidth: '90%',
    },
    heroDescriptionTablet: {
        fontSize: 18,
        lineHeight: 28,
        marginBottom: 36,
        maxWidth: '80%',
    },
    exploreButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#8b5cf6',
        paddingVertical: 16,
        paddingHorizontal: 28,
        borderRadius: 32,
        alignSelf: 'flex-start',
    },
    exploreButtonTablet: {
        paddingVertical: 18,
        paddingHorizontal: 36,
        borderRadius: 36,
    },
    exploreButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        marginRight: 12,
    },
    exploreButtonTextTablet: {
        fontSize: 18,
        marginRight: 14,
    },
    arrowIcon: {
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrowLine: {
        width: 16,
        height: 2,
        backgroundColor: '#ffffff',
        borderRadius: 1,
    },
    arrowHead: {
        position: 'absolute',
        right: 0,
        width: 8,
        height: 8,
        borderTopWidth: 2,
        borderRightWidth: 2,
        borderColor: '#ffffff',
        transform: [{ rotate: '45deg' }],
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        borderRadius: 20,
        paddingVertical: 20,
        paddingHorizontal: 32,
        alignSelf: 'flex-start',
    },
    statsContainerTablet: {
        paddingVertical: 24,
        paddingHorizontal: 48,
        borderRadius: 24,
    },
    statsContainerLandscape: {
        alignSelf: 'flex-start',
    },
    statItem: {
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    statNumber: {
        fontSize: 28,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 4,
    },
    statNumberTablet: {
        fontSize: 36,
        marginBottom: 6,
    },
    statLabel: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.6)',
        fontWeight: '500',
        letterSpacing: 1,
    },
    statLabelTablet: {
        fontSize: 12,
        letterSpacing: 1.5,
    },
    statDivider: {
        width: 1,
        height: 36,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
    },
});

export default HomeScreen;
