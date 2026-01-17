import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    StatusBar,
    TouchableOpacity,
    Linking,
} from 'react-native';

const AboutScreen = () => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <View style={styles.logoIcon}>
                            <View style={styles.logoSquare} />
                            <View style={styles.logoSquareSmall} />
                        </View>
                    </View>
                    <Text style={styles.appName}>Gallery</Text>
                    <Text style={styles.version}>Version 1.0.0</Text>
                </View>

                {/* Description */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <Text style={styles.description}>
                        A beautifully designed offline gallery app showcasing stunning photography
                        from around the world. Browse collections, zoom into details, and discover
                        the stories behind each image.
                    </Text>
                </View>

                {/* Features */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Features</Text>

                    <View style={styles.featureItem}>
                        <View style={[styles.featureIcon, { backgroundColor: 'rgba(139, 92, 246, 0.2)' }]}>
                            <View style={styles.zoomIcon}>
                                <View style={styles.zoomCircle} />
                                <View style={styles.zoomPlus} />
                                <View style={[styles.zoomPlus, styles.zoomPlusV]} />
                            </View>
                        </View>
                        <View style={styles.featureContent}>
                            <Text style={styles.featureTitle}>Pinch to Zoom</Text>
                            <Text style={styles.featureDesc}>Explore every detail with smooth zoom gestures</Text>
                        </View>
                    </View>

                    <View style={styles.featureItem}>
                        <View style={[styles.featureIcon, { backgroundColor: 'rgba(16, 185, 129, 0.2)' }]}>
                            <View style={styles.swipeIcon}>
                                <View style={styles.swipeArrow} />
                                <View style={[styles.swipeArrow, styles.swipeArrowRight]} />
                            </View>
                        </View>
                        <View style={styles.featureContent}>
                            <Text style={styles.featureTitle}>Swipe Navigation</Text>
                            <Text style={styles.featureDesc}>Effortlessly browse through collections</Text>
                        </View>
                    </View>

                    <View style={styles.featureItem}>
                        <View style={[styles.featureIcon, { backgroundColor: 'rgba(59, 130, 246, 0.2)' }]}>
                            <View style={styles.offlineIcon}>
                                <View style={styles.offlineCheck} />
                            </View>
                        </View>
                        <View style={styles.featureContent}>
                            <Text style={styles.featureTitle}>100% Offline</Text>
                            <Text style={styles.featureDesc}>Works without internet connection</Text>
                        </View>
                    </View>
                </View>

                {/* Credits */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Credits</Text>
                    <Text style={styles.creditsText}>
                        Photos from Unsplash photographers
                    </Text>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Made with passion</Text>
                    <View style={styles.footerHeart} />
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    logoContainer: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: '#8b5cf6',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    logoIcon: {
        width: 40,
        height: 40,
        position: 'relative',
    },
    logoSquare: {
        width: 28,
        height: 28,
        borderRadius: 6,
        backgroundColor: '#ffffff',
        position: 'absolute',
        top: 0,
        left: 0,
    },
    logoSquareSmall: {
        width: 20,
        height: 20,
        borderRadius: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        position: 'absolute',
        bottom: 0,
        right: 0,
    },
    appName: {
        fontSize: 32,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 8,
    },
    version: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 12,
        fontWeight: '600',
        color: '#8b5cf6',
        letterSpacing: 2,
        textTransform: 'uppercase',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.8)',
        lineHeight: 26,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    featureIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    featureContent: {
        flex: 1,
    },
    featureTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 4,
    },
    featureDesc: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
    },
    zoomIcon: {
        width: 24,
        height: 24,
        position: 'relative',
    },
    zoomCircle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#8b5cf6',
    },
    zoomPlus: {
        position: 'absolute',
        top: 5,
        left: 5,
        width: 6,
        height: 2,
        backgroundColor: '#8b5cf6',
        borderRadius: 1,
    },
    zoomPlusV: {
        width: 2,
        height: 6,
        top: 3,
        left: 7,
    },
    swipeIcon: {
        width: 24,
        height: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    swipeArrow: {
        width: 8,
        height: 8,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#10b981',
        transform: [{ rotate: '45deg' }],
    },
    swipeArrowRight: {
        transform: [{ rotate: '-135deg' }],
    },
    offlineIcon: {
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    offlineCheck: {
        width: 12,
        height: 6,
        borderLeftWidth: 2,
        borderBottomWidth: 2,
        borderColor: '#3b82f6',
        transform: [{ rotate: '-45deg' }],
    },
    creditsText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.6)',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 32,
        paddingTop: 32,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.1)',
    },
    footerText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.5)',
        marginRight: 8,
    },
    footerHeart: {
        width: 12,
        height: 12,
        backgroundColor: '#ef4444',
        transform: [{ rotate: '45deg' }],
        borderRadius: 2,
    },
});

export default AboutScreen;
