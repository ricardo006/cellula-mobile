// app/cell/[id]/EditMeetingModal.tsx
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import {
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { colors } from '../../../src/utils/colors';

const GREEN = '#0B7A2F';
const WEEKDAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

interface EditMeetingModalProps {
    visible: boolean;
    onClose: () => void;
    onSave: (data: { dayOfWeek: string; time: string; address: string }) => void;
    initialData: {
        dayOfWeek: string;
        time: string;
        address: string;
    };
}

export default function EditMeetingModal({ visible, onClose, onSave, initialData }: EditMeetingModalProps) {
    const [dayOfWeek, setDayOfWeek] = useState(initialData.dayOfWeek);
    const [address, setAddress] = useState(initialData.address);
    const [time, setTime] = useState(initialData.time);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const handleSave = () => {
        if (!dayOfWeek || !time || !address) {
            return;
        }
        onSave({ dayOfWeek, time, address });
        onClose();
    };

    const onTimeChange = (event: any, selectedDate?: Date) => {
        setShowTimePicker(Platform.OS === 'ios');
        if (selectedDate) {
            const hours = selectedDate.getHours().toString().padStart(2, '0');
            const minutes = selectedDate.getMinutes().toString().padStart(2, '0');
            setTime(`${hours}:${minutes}`);
        }
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                        <Text style={styles.modalTitle}>Editar Encontro</Text>
                        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                            <Ionicons name="close" size={24} color={colors.textPrimary} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Dia da Semana */}
                        <Text style={styles.label}>Dia da Semana</Text>
                        <View style={styles.daysContainer}>
                            {WEEKDAYS.map((day) => (
                                <TouchableOpacity
                                    key={day}
                                    style={[
                                        styles.dayButton,
                                        dayOfWeek === day && styles.dayButtonSelected
                                    ]}
                                    onPress={() => setDayOfWeek(day)}
                                >
                                    <Text style={[
                                        styles.dayButtonText,
                                        dayOfWeek === day && styles.dayButtonTextSelected
                                    ]}>
                                        {day.substring(0, 3)}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>

                        {/* Horário */}
                        <Text style={styles.label}>Horário</Text>
                        <TouchableOpacity
                            style={styles.timeButton}
                            onPress={() => setShowTimePicker(true)}
                        >
                            <Ionicons name="time-outline" size={20} color={GREEN} />
                            <Text style={styles.timeText}>{time}</Text>
                            <Ionicons name="chevron-down" size={16} color={colors.textMuted} />
                        </TouchableOpacity>

                        {showTimePicker && (
                            <DateTimePicker
                                value={(() => {
                                    const [hours, minutes] = time.split(':').map(Number);
                                    const date = new Date();
                                    date.setHours(hours || 19, minutes || 30);
                                    return date;
                                })()}
                                mode="time"
                                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                                onChange={onTimeChange}
                            />
                        )}

                        {/* Endereço */}
                        <Text style={styles.label}>Endereço</Text>
                        <TextInput
                            style={styles.addressInput}
                            value={address}
                            onChangeText={setAddress}
                            placeholder="Rua, número, bairro, cidade"
                            placeholderTextColor={colors.textMuted}
                            multiline
                        />

                        {/* Botões */}
                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={styles.cancelModalButton} onPress={onClose}>
                                <Text style={styles.cancelModalButtonText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.saveModalButton} onPress={handleSave}>
                                <Text style={styles.saveModalButtonText}>Salvar</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 34,
        maxHeight: '90%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.textPrimary,
    },
    closeButton: {
        padding: 4,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: colors.textSecondary,
        marginBottom: 8,
        marginTop: 16,
    },
    daysContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    dayButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 25,
        backgroundColor: '#F1F5F9',
    },
    dayButtonSelected: {
        backgroundColor: GREEN,
    },
    dayButtonText: {
        fontSize: 13,
        color: colors.textSecondary,
        fontWeight: '500',
    },
    dayButtonTextSelected: {
        color: '#fff',
    },
    timeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        gap: 10,
    },
    timeText: {
        flex: 1,
        fontSize: 16,
        color: colors.textPrimary,
    },
    addressInput: {
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 14,
        fontSize: 15,
        color: colors.textPrimary,
        textAlignVertical: 'top',
        minHeight: 80,
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 24,
        marginBottom: 8,
    },
    cancelModalButton: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    cancelModalButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textSecondary,
    },
    saveModalButton: {
        flex: 1,
        backgroundColor: GREEN,
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
    },
    saveModalButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#fff',
    },
});