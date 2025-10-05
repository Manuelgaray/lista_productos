// @ts-ignore
import {useState} from "react";
import {
    Image,
    Modal,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";

interface Producto {
    id: number;
    nombre: string;
    detalles: string;
    precio: number;
    imagen: any;
}

export default function Carrito() {
    const [productos, setProductos] = useState<Producto[]>([
        {
            id: 1,
            nombre: 'RTX 5050',
            detalles: 'Arquitectura: Blackwell\n' +
                'Núcleos CUDA: 2,560\n' +
                'Núcleos RT (Ray Tracing): 4.ª generación\n' +
                'Núcleos Tensor (IA): 5.ª generación\n' +
                'Frecuencia base: ~ 2.31 GHz\n' +
                'Frecuencia boost: ~ 2.57 GHz\n' +
                'Memoria (VRAM): 8 GB GDDR6\n' +
                'Velocidad de memoria: 20 Gbps\n' +
                'Bus de memoria: 128 bits\n' +
                'Ancho de banda de memoria: 320 GB/s\n' +
                'Consumo energético (TDP): 130 W\n' +
                'Conector de alimentación: 1 × 8 pines\n' +
                'Fuente recomendada: 550 W o superior\n' +
                'Interfaz: PCI Express Gen 5\n' +
                'Dimensiones aproximadas (modelo ASUS Dual): 203 × 120.2 × 40 mm\n' +
                'Resolución máxima digital: Hasta 7680 × 4320 (8K)',
            precio: 6000.00,
            imagen: require('../../assets/images/rtx-5050.jpeg')
        },
        {
            id: 2,
            nombre: 'RTX 5060',
            detalles: 'Arquitectura: Blackwell\n' +
                'Núcleos CUDA: 3,840\n' +
                'Núcleos RT (Ray Tracing): 30 (4.ª generación)\n' +
                'Núcleos Tensor (IA): 120 (5.ª generación)\n' +
                'Frecuencia base: ~2.28 GHz\n' +
                'Frecuencia boost: ~2.50 GHz\n' +
                'Memoria (VRAM): 8 GB GDDR7\n' +
                'Velocidad de memoria: ~22 Gbps\n' +
                'Bus de memoria: 128 bits\n' +
                'Ancho de banda de memoria: ~448 GB/s\n' +
                'Consumo energético (TGP): 145 W\n' +
                'Fuente de poder recomendada: 550 W o superior\n' +
                'Interfaz: PCI Express 5.0 x8\n' +
                'Unidades de textura (TMUs): 120\n' +
                'Unidades de rasterizado (ROPs): 48\n' +
                'Compatibilidad de resolución máxima: Hasta 8K (7680 × 4320)',
            precio: 6620.60,
            imagen: require('../../assets/images/rtx-5060.jpeg')
        },
        {
            id: 3,
            nombre: 'RTX 5070',
            detalles: 'Arquitectura: Blackwell (GPU GB205)\n' +
                'Núcleos CUDA: 6,144\n' +
                'Núcleos RT (Ray Tracing): 48 (4.ª generación)\n' +
                'Núcleos Tensor (IA): 192 (5.ª generación)\n' +
                'Frecuencia base: ~2.33 GHz\n' +
                'Frecuencia boost: ~2.51 GHz\n' +
                'Memoria (VRAM): 12 GB GDDR7\n' +
                'Velocidad de memoria: ~28 Gbps\n' +
                'Bus de memoria: 192 bits\n' +
                'Ancho de banda de memoria: ~672 GB/s\n' +
                'Consumo energético (TGP): 250 W\n' +
                'Fuente de poder recomendada: 600–650 W\n' +
                'Conector de alimentación: 1 × 16 pines (algunos modelos con adaptador 2 × 8 pines)\n' +
                'Interfaz: PCI Express 5.0 ×16\n' +
                'Compatibilidad de resolución máxima: Hasta 8K (7680 × 4320)',
            precio: 12340.34,
            imagen: require('../../assets/images/rtx-5070.jpeg')
        },
        {
            id: 4,
            nombre: 'RTX 5080',
            detalles: 'Arquitectura: Blackwell (GB203-400-A1)\n' +
                'Núcleos CUDA: 10,752\n' +
                'Núcleos RT (Ray Tracing): 84 (4.ª generación)\n' +
                'Núcleos Tensor (IA): 336 (5.ª generación)\n' +
                'Unidades de textura (TMUs): 336\n' +
                'Unidades de rasterizado (ROPs): 112\n' +
                'Frecuencia base: ~2.30 GHz\n' +
                'Frecuencia boost: ~2.62 GHz\n' +
                'Memoria (VRAM): 16 GB GDDR7\n' +
                'Velocidad de memoria: ~30 Gbps\n' +
                'Bus de memoria: 256 bits\n' +
                'Ancho de banda de memoria: ~960 GB/s\n' +
                'Proceso de fabricación: TSMC 4N (≈ 5 nm)\n' +
                'Transistores: ~45,600 millones\n' +
                'Tamaño del chip (die): ~378 mm²\n' +
                'Consumo energético (TGP): 360 W\n' +
                'Fuente de poder recomendada: 850 W\n' +
                'Conector de alimentación: 1 × 16 pines\n' +
                'Interfaz: PCI Express 5.0 ×16\n' +
            'Compatibilidad de resolución máxima: Hasta 8K (7680 × 4320)',
            precio: 27632.00,
            imagen: require('../../assets/images/rtx-5080.jpeg')
        },
        {
            id: 5,
            nombre: 'RTX 5090',
            detalles: 'Arquitectura: Blackwell (GB202)\n' +
                'Núcleos CUDA: 21,760\n' +
                'Núcleos RT (Ray Tracing): 170 (4ª generación)\n' +
                'Núcleos Tensor (IA): 680 (5ª generación)\n' +
                'Frecuencia base: 2,017 MHz\n' +
                'Frecuencia boost: 2,407 MHz\n' +
                'Memoria VRAM: 32 GB GDDR7\n' +
                'Interfaz de memoria: 512 bits\n' +
                'Ancho de banda de memoria: 1,792 GB/s\n' +
                'Consumo energético (TGP): 575 W\n' +
                'Fuente recomendada: 1000 W\n' +
                'Conector de energía: 1 × PCIe Gen 5 (600 W) o adaptador 4 × 8 pines\n' +
                'Dimensiones: 304 × 137 × 40 mm\n' +
                'Temperatura máxima: 90 °C\n' +
                'Salidas de video: 1 × HDMI 2.1b + 3 × DisplayPort 2.1\n' +
            'Compatibilidad de resolución máxima: Hasta 8K (7,680 × 4,320)',
            precio: 62229.00,
            imagen: require('../../assets/images/rtx-5090.jpeg')
        }
    ]);

    const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const mostrarDetalles = (producto: Producto) => {
        setProductoSeleccionado(producto);
        setModalVisible(true);
    };

    const eliminarProducto = (id: number) => {
        setProductos(productos.filter(p => p.id !== id));
        setModalVisible(false);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>⚡ GPU RTX SERIES 5000 MARKET ⚡</Text>
                <Text style={styles.subtitle}>Serie RTX Blackwell</Text>
            </View>

            {productos.length === 0 ? (
                <View style={styles.emptyCart}>
                    <Text style={styles.emptyText}>Inventario vacío ⚙️</Text>
                </View>
            ) : (
                productos.map((producto) => (
                    <View key={producto.id} style={styles.card}>
                        <Image source={producto.imagen} style={styles.image}/>
                        <View style={styles.cardContent}>
                            <Text style={styles.productName}>{producto.nombre}</Text>
                            <Text style={styles.price}>$ {producto.precio.toFixed(2)}</Text>
                            <Text numberOfLines={2} style={styles.shortDetails}>
                                {producto.detalles}
                            </Text>

                            <Pressable
                                style={styles.detailsButton}
                                onPress={() => mostrarDetalles(producto)}
                            >
                                <Text style={styles.detailsButtonText}>Ver Detalles</Text>
                            </Pressable>
                        </View>
                    </View>
                ))
            )}

            {/* MODAL DETALLES */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        {productoSeleccionado && (
                            <>
                                <Image source={productoSeleccionado.imagen} style={styles.modalImage}/>
                                <Text style={styles.modalTitle}>{productoSeleccionado.nombre}</Text>
                                <Text style={styles.modalPrice}>$ {productoSeleccionado.precio.toFixed(2)}</Text>

                                <ScrollView style={styles.modalDetailsBox}>
                                    <Text style={styles.modalDetails}>{productoSeleccionado.detalles}</Text>
                                </ScrollView>

                                <View style={styles.modalButtons}>
                                    <Pressable
                                        style={[styles.modalButton, {backgroundColor: '#00E5FF'}]}
                                        onPress={() => eliminarProducto(productoSeleccionado.id)}
                                    >
                                        <Text style={styles.modalButtonText}>Eliminar</Text>
                                    </Pressable>
                                    <Pressable
                                        style={[styles.modalButton, {backgroundColor: '#1E1E1E'}]}
                                        onPress={() => setModalVisible(false)}
                                    >
                                        <Text style={styles.modalButtonText}>Cerrar</Text>
                                    </Pressable>
                                </View>
                            </>
                        )}
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#0a0f1f',
    },
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        backgroundColor: '#0D47A1',
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: '#00E5FF',
        shadowColor: '#00E5FF',
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 10,
    },
    title: {
        color: '#00E5FF',
        fontSize: 24,
        fontWeight: 'bold',
        letterSpacing: 1,
        textShadowColor: '#00E5FF',
        textShadowRadius: 10,
    },
    subtitle: {
        color: '#81D4FA',
        fontSize: 14,
        marginTop: 4,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#121829',
        borderRadius: 12,
        marginHorizontal: 15,
        marginVertical: 10,
        padding: 15,
        borderWidth: 1,
        borderColor: '#00E5FF33',
        shadowColor: '#00E5FF',
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 6,
    },
    image: {
        width: 110,
        height: 110,
        borderRadius: 10,
        marginRight: 15,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'space-between',
    },
    productName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#00E5FF',
        textShadowColor: '#00E5FF',
        textShadowRadius: 8,
    },
    price: {
        fontSize: 16,
        color: '#00FFC3',
        fontWeight: 'bold',
    },
    shortDetails: {
        fontSize: 13,
        color: '#9E9E9E',
        marginVertical: 6,
    },
    detailsButton: {
        backgroundColor: '#00E5FF',
        borderRadius: 8,
        paddingVertical: 8,
        alignItems: 'center',
        shadowColor: '#00E5FF',
        shadowRadius: 10,
        shadowOpacity: 0.8,
        elevation: 5,
    },
    detailsButtonText: {
        color: '#0a0f1f',
        fontWeight: 'bold',
        fontSize: 14,
    },
    emptyCart: {
        marginTop: 100,
        alignItems: 'center',
    },
    emptyText: {
        color: '#ccc',
        fontSize: 16,
    },

    // --- MODAL ---
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    modalContainer: {
        width: '90%',
        backgroundColor: '#121829',
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#00E5FF55',
        shadowColor: '#00E5FF',
        shadowOpacity: 0.5,
        shadowRadius: 10,
        elevation: 6,
    },
    modalImage: {
        width: 200,
        height: 200,
        borderRadius: 10,
        marginBottom: 10,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#00E5FF',
        textAlign: 'center',
    },
    modalPrice: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#00FFC3',
        marginVertical: 5,
    },
    modalDetailsBox: {
        maxHeight: 180,
        marginVertical: 10,
    },
    modalDetails: {
        fontSize: 14,
        color: '#B0BEC5',
        textAlign: 'center',
        lineHeight: 22,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    modalButton: {
        flex: 1,
        paddingVertical: 10,
        marginHorizontal: 5,
        borderRadius: 8,
        alignItems: 'center',
    },
    modalButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
