import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Modal,
    TouchableOpacity,
    ScrollView,
    useWindowDimensions,
} from 'react-native';

interface ReferenceModalProps {
    visible: boolean;
    onClose: () => void;
    data: {
        title?: string;
        content?: string;
    } | null;
}

const ReferenceModal = ({ visible, onClose, data }: ReferenceModalProps) => {
    const { width, height } = useWindowDimensions();
    const isTablet = width >= 768;

    if (!data) return null;

    return (
        <Modal
            visible={visible}
            animationType="fade"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>
                {/* Backdrop with tap to close */}
                <TouchableOpacity
                    style={styles.backdrop}
                    onPress={onClose}
                    activeOpacity={1}
                />

                {/* Modal Container */}
                <View style={[
                    styles.container,
                    isTablet && styles.containerTablet,
                    { maxWidth: isTablet ? 600 : width - 40 }
                ]}>
                    {/* Orange X Close Button - Top Right */}
                    <TouchableOpacity
                        style={[styles.closeButton, isTablet && styles.closeButtonTablet]}
                        onPress={onClose}
                        activeOpacity={0.8}
                        accessibilityRole="button"
                        accessibilityLabel="Close reference modal"
                    >
                        <Text style={[styles.closeIcon, isTablet && styles.closeIconTablet]}>✕</Text>
                    </TouchableOpacity>

                    {/* Content */}
                    <ScrollView
                        style={styles.scrollView}
                        showsVerticalScrollIndicator={false}
                        contentContainerStyle={styles.scrollContent}
                    >
                        <Text style={[styles.content, isTablet && styles.contentTablet]}>
                            {data.content || 'No reference information available.'}
                        </Text>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
    },
    container: {
        backgroundColor: '#ffffff', // Pure white for better contrast
        borderRadius: 20,
        padding: 24,
        paddingTop: 45, // Slightly reduced
        marginHorizontal: 20,
        maxHeight: '75%',
        minWidth: 300,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.4,
        shadowRadius: 24,
        elevation: 20,
        borderWidth: 2,
        borderColor: '#0891b2', // Consistent with cyan theme
    },
    containerTablet: {
        padding: 36,
        paddingTop: 60,
        borderRadius: 24,
    },
    closeButton: {
        position: 'absolute',
        top: -18,
        right: -18,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#e44d26', // Original orange
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#e44d26',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 8,
        borderWidth: 3,
        borderColor: '#ffffff',
    },
    closeButtonTablet: {
        top: -22,
        right: -22,
        width: 56,
        height: 56,
        borderRadius: 28,
        borderWidth: 4,
    },
    closeIcon: {
        fontSize: 22,
        fontWeight: '800',
        color: '#ffffff',
    },
    closeIconTablet: {
        fontSize: 28,
    },
    scrollView: {
        flexGrow: 0,
    },
    scrollContent: {
        paddingBottom: 10,
    },
    content: {
        fontSize: 12,
        color: '#333333', // Dark gray text
        lineHeight: 18,
        textAlign: 'left',
    },
    contentTablet: {
        fontSize: 14,
        lineHeight: 22,
    },
});

export default ReferenceModal;
