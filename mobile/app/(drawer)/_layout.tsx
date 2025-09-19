import React from "react";
import { Drawer } from "expo-router/drawer";
import {DrawerContentScrollView,} from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import { Alert, View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "../store/authStore";

function CustomDrawerContent(props: any) {
    const { logout } = useAuthStore();
     const router = useRouter(); 

    const menuItems = [
        {
            label: "Home",
            icon: "home-outline",
            route: "index",
            color: "#4CAF50"
        },
        {
            label: "Profile",
            icon: "person-outline",
            route: "profile",
            color: "#2196F3"
        },
        {
            label: "Settings",
            icon: "settings-outline",
            route: "settings",
            color: "#FF9800"
        },
        {
            label: "Favorites",
            icon: "heart-outline",
            route: "favorites",
            color: "#E91E63"
        },
        {
            label: "Help & Support",
            icon: "help-circle-outline",
            route: "support",
            color: "#9C27B0"
        }
    ];

const handleLogout = () => {
  Alert.alert(
    "Logout",
    "Are you sure you want to logout?",
    [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();      
          router.replace("/auth");
        },
      },
    ]
  );
};
    return (
        <View style={styles.container}>
            <DrawerContentScrollView
                {...props}
                contentContainerStyle={styles.scrollView}
                showsVerticalScrollIndicator={false}
            >
                {/* Header Section */}
                <View style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatar}>
                            <Ionicons name="person" size={32} color="#fff" />
                        </View>
                    </View>
                    <Text style={styles.userName}>John Doe</Text>
                    <Text style={styles.userEmail}>john.doe@example.com</Text>
                </View>

                {/* Menu Items */}
                <View style={styles.menuSection}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.menuItem}
                            onPress={() => props.navigation.navigate(item.route)}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.color + '15' }]}>
                                <Ionicons
                                    name={item.icon as any}
                                    size={20}
                                    color={item.color}
                                />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Ionicons
                                name="chevron-forward"
                                size={18}
                                color="#666"
                            />
                        </TouchableOpacity>
                    ))}
                </View>
            </DrawerContentScrollView>

            {/* Footer Section */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                    activeOpacity={0.7}
                >
                    <View style={styles.logoutIconContainer}>
                        <Ionicons name="log-out-outline" size={20} color="#ff4d4d" />
                    </View>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <View style={styles.appInfo}>
                    <Text style={styles.appVersion}>Bookers v1.0.0</Text>
                </View>
            </View>
        </View>
    );
}



export default function Layout() {
    return (
        <Drawer
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
                headerTitleAlign: "center",
                headerTitle: "Bookers",
                headerShown: true,
                headerStyle: {
                    backgroundColor: "#2d2d2d",
                    shadowColor: "#000",
                    shadowOffset: {
                        width: 0,
                        height: 2,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 4,
                    elevation: 5,
                },
                headerTitleStyle: {
                    color: "#fff",
                    fontSize: 18,
                    fontWeight: "bold",
                },
                headerTintColor: "#fff",
                drawerStyle: {
                    backgroundColor: "transparent",
                    width: 280,
                },
                drawerActiveTintColor: "#4CAF50",
                drawerInactiveTintColor: "#aaa",
            }}
        >
            <Drawer.Screen
                name="index"
                options={{ headerTitle: "Home" }}
            />
            <Drawer.Screen
                name="profile"
                options={{ headerTitle: "Profile" }}
            />
        </Drawer>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1a1a1a",
    },
    scrollView: {
        flex: 1,
    },
    header: {
        backgroundColor: "#2d2d2d",
        paddingVertical: 30,
        paddingHorizontal: 20,
        marginBottom: 20,
        borderBottomRightRadius: 25,
        borderBottomLeftRadius: 25,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    avatarContainer: {
        alignItems: "center",
        marginBottom: 15,
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: "#4CAF50",
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#4CAF50",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    userName: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#fff",
        textAlign: "center",
        marginBottom: 5,
    },
    userEmail: {
        fontSize: 14,
        color: "#aaa",
        textAlign: "center",
    },
    menuSection: {
        paddingHorizontal: 15,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 15,
        paddingHorizontal: 15,
        marginVertical: 3,
        borderRadius: 12,
        backgroundColor: "#2d2d2d",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
    },
    menuLabel: {
        flex: 1,
        fontSize: 16,
        color: "#fff",
        fontWeight: "500",
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: "#333",
        paddingHorizontal: 15,
        paddingVertical: 20,
    },
    logoutButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 12,
        backgroundColor: "#2d2d2d",
        marginBottom: 15,
    },
    logoutIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#ff4d4d15",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
    },
    logoutText: {
        fontSize: 16,
        color: "#ff4d4d",
        fontWeight: "500",
        flex: 1,
    },
    appInfo: {
        alignItems: "center",
    },
    appVersion: {
        fontSize: 12,
        color: "#666",
    },
});