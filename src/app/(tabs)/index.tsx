import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeTab() {
    const insets = useSafeAreaInsets();
    const headerHeight = 50 + insets.top;
    return (
        <View style={styles.container} collapsable={false}>
            <View style={[styles.header, { height: headerHeight }]} />
            <FlatList
                style={{ flex: 1, backgroundColor: "white" }}
                // contentContainerStyle={{ paddingTop: headerHeight, paddingBottom: insets.bottom, backgroundColor: "white" }}
                contentInset={{ top: headerHeight }}
                automaticallyAdjustContentInsets={false}
                contentInsetAdjustmentBehavior="never"
                renderItem={({ item }) => <View style={{ backgroundColor: item, aspectRatio: 1 }} />}
                data={Array.from({ length: 10 }, (_, i) => (i % 2 === 0 ? "lightblue" : "lightgreen"))}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        backgroundColor: "orange",
        zIndex: 1,
    }
});