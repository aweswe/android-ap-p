import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    StatusBar,
    useWindowDimensions,
} from 'react-native';
import { RouteProp, useFocusEffect } from '@react-navigation/native';
import ZoomableImage from '../components/ZoomableImage';
import ReferenceModal from '../components/ReferenceModal';
import { CATEGORIES, IMAGES } from '../data/content';

type RootStackParamList = {
    Gallery: { categoryId: string };
};

type GalleryScreenRouteProp = RouteProp<RootStackParamList, 'Gallery'>;

interface GalleryScreenProps {
    route: GalleryScreenRouteProp;
}

interface ImageItem {
    id: string;
    source: { uri: string };
    title: string;
    refText: string;
}

const GalleryScreen = ({ route }: GalleryScreenProps) => {
    const { categoryId } = route.params;
    const images = IMAGES[categoryId] || IMAGES['1'];
    const category = CATEGORIES.find(c => c.id === categoryId);
    const { width, height } = useWindowDimensions();
    const isTablet = width >= 768;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [modalVisible, setModalVisible] = useState(false);
    const flatListRef = useRef<FlatList>(null);

    // Auto-reset to first image (index 0) when switching back or entering this category
    useFocusEffect(
        useCallback(() => {
            setCurrentIndex(0);
            setModalVisible(false);
            if (flatListRef.current) {
                try {
                    flatListRef.current.scrollToOffset({ offset: 0, animated: false });
                } catch (e) {}
            }
            const timer = setTimeout(() => {
                try {
                    flatListRef.current?.scrollToOffset({ offset: 0, animated: false });
                } catch (e) {}
            }, 50);
            return () => clearTimeout(timer);
        }, [])
    );

    useEffect(() => {
        setCurrentIndex(0);
        setModalVisible(false);
        if (flatListRef.current) {
            try {
                flatListRef.current.scrollToOffset({ offset: 0, animated: false });
            } catch (e) {}
        }
    }, [categoryId]);

    const onViewableItemsChanged = useCallback(({ viewableItems }: any) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index || 0);
        }
    }, []);

    const viewabilityConfig = {
        itemVisiblePercentThreshold: 50,
    };

    const currentImage = images[currentIndex];

    const renderItem = ({ item }: { item: ImageItem }) => (
        <View style={{ width, height }}>
            <ZoomableImage source={item.source} resizeMode="contain" />
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

            {/* Fullscreen Image Gallery */}
            <FlatList
                ref={flatListRef}
                data={images}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={viewabilityConfig}
                initialNumToRender={2}
                maxToRenderPerBatch={2}
                windowSize={3}
                getItemLayout={(data, index) => ({
                    length: width,
                    offset: width * index,
                    index,
                })}
            />

            {/* Floating Pagination - Top Right */}
            <View style={styles.paginationPill}>
                <Text style={styles.paginationText}>
                    {currentIndex + 1} / {images.length}
                </Text>
            </View>

            {/* Floating REF Button - Bottom Right */}
            {categoryId !== '1' && Boolean(currentImage?.refText) && (
                <TouchableOpacity
                    style={styles.floatingRefButton}
                    onPress={() => setModalVisible(true)}
                    activeOpacity={0.8}
                >
                    <Text style={styles.floatingRefText}>REF</Text>
                </TouchableOpacity>
            )}

            {/* Reference Modal */}
            <ReferenceModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                data={{
                    title: currentImage?.title,
                    content: currentImage?.refText,
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000000',
    },
    paginationPill: {
        position: 'absolute',
        top: 12,
        right: 12,
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: 'rgba(0, 0, 0, 0.35)', // Dark translucent layer behind white text
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    paginationText: {
        color: '#ffffff', // White text again
        fontSize: 13,
        fontWeight: '600',
    },
    floatingRefButton: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        backgroundColor: '#0891b2',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
    },
    floatingRefText: {
        color: '#ffffff',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    },
});

export default GalleryScreen;
