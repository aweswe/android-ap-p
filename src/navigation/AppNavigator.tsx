import React from 'react';
import { View, StyleSheet, Text, useWindowDimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';

import GalleryScreen from '../screens/GalleryScreen';
import AboutScreen from '../screens/AboutScreen';
import { CATEGORIES } from '../data/content';

// Define the param list for the drawer
export type RootDrawerParamList = {
    [key: string]: { categoryId: string } | undefined;
};

const Drawer = createDrawerNavigator<RootDrawerParamList>();

// Custom drawer content
const CustomDrawerContent = (props: any) => {
    return (
        <DrawerContentScrollView {...props} style={styles.drawerContent}>
            <View style={styles.drawerHeader}>
                <Text style={styles.drawerTitle}>Categories</Text>
            </View>
            <DrawerItemList {...props} />
        </DrawerContentScrollView>
    );
};

const AppNavigator = () => {
    const { width } = useWindowDimensions();
    const isTablet = width >= 768;

    return (
        <NavigationContainer>
            <Drawer.Navigator
                initialRouteName="CORP"
                drawerContent={(props) => <CustomDrawerContent {...props} />}
                screenOptions={{
                    headerTransparent: true,
                    headerStyle: {
                        backgroundColor: 'transparent',
                        elevation: 0,
                        shadowOpacity: 0,
                    },
                    headerTintColor: '#ffffff', // White Menu Icon
                    headerLeftContainerStyle: {
                        marginLeft: 16,
                        backgroundColor: 'rgba(0, 0, 0, 0.3)',
                        borderRadius: 22,
                        height: 44,
                        width: 44,
                        marginTop: 12,
                        justifyContent: 'center',
                        alignItems: 'center',
                        // Removed paddingLeft to fix the uneven circle
                    },
                    headerTitleContainerStyle: {
                        paddingTop: 12,
                    },
                    headerTitleStyle: {
                        fontWeight: '700',
                        fontSize: isTablet ? 18 : 16,
                        color: '#ffffff', // White Title Text
                        backgroundColor: 'rgba(0, 0, 0, 0.3)', // "Layer" behind just the text
                        paddingHorizontal: 12,
                        paddingVertical: 4,
                        borderRadius: 20,
                        overflow: 'hidden',
                        textShadowColor: 'rgba(0, 0, 0, 0.75)',
                        textShadowOffset: { width: 0, height: 1 },
                        textShadowRadius: 4,
                    },
                    drawerStyle: {
                        backgroundColor: '#111111',
                        width: 300,
                    },
                    drawerActiveBackgroundColor: '#0891b2',
                    drawerActiveTintColor: '#ffffff',
                    drawerInactiveTintColor: 'rgba(255, 255, 255, 0.7)',
                    drawerLabelStyle: {
                        fontSize: 16,
                        fontWeight: '600',
                    },
                    drawerItemStyle: {
                        borderRadius: 12,
                        marginHorizontal: 12,
                        marginVertical: 4,
                    },
                }}
            >
                {/* Dynamically create screens from CATEGORIES */}
                {CATEGORIES.map((category) => (
                    <Drawer.Screen
                        key={category.id}
                        name={category.code.replace(/\s/g, '')} // Remove spaces for route name
                        component={GalleryScreen as any}
                        initialParams={{ categoryId: category.id }}
                        options={{
                            title: category.code,
                            drawerLabel: category.code,
                        }}
                    />
                ))}
            </Drawer.Navigator>
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    drawerContent: {
        flex: 1,
    },
    drawerHeader: {
        padding: 16,
        paddingTop: 30,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255, 255, 255, 0.1)',
        marginBottom: 8,
    },
    drawerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#ffffff',
    },
});

export default AppNavigator;
