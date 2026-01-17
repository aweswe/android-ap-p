import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    ImageBackground,
    StatusBar,
    useWindowDimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const CATEGORIES = [
    {
        id: '1',
        title: 'Nature',
        subtitle: '48 photos',
        image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600',
        color: '#10b981',
    },
    {
        id: '2',
        title: 'Cities',
        subtitle: '36 photos',
        image: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600',
        color: '#3b82f6',
    },
    {
        id: '3',
        title: 'Abstract',
        subtitle: '24 photos',
        image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600',
        color: '#8b5cf6',
    },
    {
        id: '4',
        title: 'Animals',
        subtitle: '52 photos',
        image: 'https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=600',
        color: '#f59e0b',
    },
    {
        id: '5',
        title: 'Travel',
        subtitle: '64 photos',
        image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600',
        color: '#ec4899',
    },
    {
        id: '6',
        title: 'Food',
        subtitle: '28 photos',
        image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600',
        color: '#ef4444',
    },
];

const MenuScreen = () => {
    const navigation = useNavigation();
    const { width } = useWindowDimensions();

    // Responsive columns: 2 for phones, 3 for tablets, 4 for large tablets
    const numColumns = width >= 1024 ? 4 : width >= 768 ? 3 : 2;
    const isTablet = width >= 768;
    const horizontalPadding = isTablet ? 40 : 24;
    const gap = isTablet ? 20 : 16;
    const cardWidth = (width - (horizontalPadding * 2) - (gap * (numColumns - 1))) / numColumns;
    const cardHeight = cardWidth * 1.3;

    const renderCategory = ({ item, index }: { item: typeof CATEGORIES[0]; index: number }) => {
        const marginLeft = index % numColumns === 0 ? 0 : gap;

        return (
            <TouchableOpacity
                style={[
                    styles.card,
                    {
                        width: cardWidth,
                        height: cardHeight,
                        marginLeft,
                    }
                ]}
                onPress={() => (navigation as any).navigate('Gallery', { categoryId: item.id })}
                activeOpacity={0.9}
            >
                <ImageBackground
                    source={{ uri: item.image }}
                    style={styles.cardImage}
                    imageStyle={[styles.cardImageStyle, isTablet && styles.cardImageStyleTablet]}
                    resizeMode="cover"
                >
                    <View style={styles.cardOverlay}>
                        <View style={[styles.cardAccent, { backgroundColor: item.color }, isTablet && styles.cardAccentTablet]} />
                        <View style={styles.cardContent}>
                            <Text style={[styles.cardTitle, isTablet && styles.cardTitleTablet]}>{item.title}</Text>
                            <Text style={[styles.cardSubtitle, isTablet && styles.cardSubtitleTablet]}>{item.subtitle}</Text>
                        </View>
                        <View style={[styles.cardArrow, isTablet && styles.cardArrowTablet]}>
                            <View style={styles.arrowLine} />
                            <View style={styles.arrowHead} />
                        </View>
                    </View>
                </ImageBackground>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

            {/* Header */}
            <View style={[styles.header, isTablet && styles.headerTablet]}>
                <View>
                    <Text style={[styles.headerSubtitle, isTablet && styles.headerSubtitleTablet]}>Browse</Text>
                    <Text style={[styles.headerTitle, isTablet && styles.headerTitleTablet]}>Collections</Text>
                </View>
                <TouchableOpacity style={[styles.searchButton, isTablet && styles.searchButtonTablet]}>
                    <View style={styles.searchIcon}>
                        <View style={[styles.searchCircle, isTablet && styles.searchCircleTablet]} />
                        <View style={[styles.searchHandle, isTablet && styles.searchHandleTablet]} />
                    </View>
                </TouchableOpacity>
            </View>

            {/* Categories Grid */}
            <FlatList
                key={numColumns} // Force re-render when columns change
                data={CATEGORIES}
                renderItem={renderCategory}
                keyExtractor={(item) => item.id}
                numColumns={numColumns}
                contentContainerStyle={[
                    styles.listContainer,
                    { paddingHorizontal: horizontalPadding }
                ]}
                showsVerticalScrollIndicator={false}
                ItemSeparatorComponent={() => <View style={{ height: gap }} />}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0a0a0a',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 24,
    },
    headerTablet: {
        paddingHorizontal: 40,
        paddingTop: 70,
        paddingBottom: 32,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#8b5cf6',
        fontWeight: '600',
        letterSpacing: 2,
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    headerSubtitleTablet: {
        fontSize: 16,
        letterSpacing: 3,
        marginBottom: 6,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#ffffff',
    },
    headerTitleTablet: {
        fontSize: 44,
    },
    searchButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchButtonTablet: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    searchIcon: {
        width: 20,
        height: 20,
    },
    searchCircle: {
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    searchCircleTablet: {
        width: 18,
        height: 18,
        borderRadius: 9,
        borderWidth: 3,
    },
    searchHandle: {
        width: 6,
        height: 2,
        backgroundColor: '#ffffff',
        position: 'absolute',
        bottom: 2,
        right: 2,
        transform: [{ rotate: '45deg' }],
        borderRadius: 1,
    },
    searchHandleTablet: {
        width: 8,
        height: 3,
        bottom: 1,
        right: 1,
    },
    listContainer: {
        paddingBottom: 120,
    },
    card: {
        borderRadius: 20,
        overflow: 'hidden',
    },
    cardImage: {
        flex: 1,
    },
    cardImageStyle: {
        borderRadius: 20,
    },
    cardImageStyleTablet: {
        borderRadius: 24,
    },
    cardOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.35)',
        padding: 16,
        justifyContent: 'space-between',
    },
    cardAccent: {
        width: 40,
        height: 4,
        borderRadius: 2,
    },
    cardAccentTablet: {
        width: 50,
        height: 5,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    cardTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 4,
    },
    cardTitleTablet: {
        fontSize: 26,
        marginBottom: 6,
    },
    cardSubtitle: {
        fontSize: 13,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    cardSubtitleTablet: {
        fontSize: 16,
    },
    cardArrow: {
        position: 'absolute',
        bottom: 16,
        right: 16,
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    cardArrowTablet: {
        width: 44,
        height: 44,
        borderRadius: 22,
    },
    arrowLine: {
        width: 12,
        height: 2,
        backgroundColor: '#ffffff',
        borderRadius: 1,
    },
    arrowHead: {
        position: 'absolute',
        right: 8,
        width: 6,
        height: 6,
        borderTopWidth: 2,
        borderRightWidth: 2,
        borderColor: '#ffffff',
        transform: [{ rotate: '45deg' }],
    },
});

export default MenuScreen;
