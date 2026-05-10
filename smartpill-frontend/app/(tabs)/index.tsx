import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Pressable
} from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import ChatBotComponent from '@/components/chat-bot';

type Prise = {
  id: string;
  medicament: string;
  dateHeure: string;
  pris: boolean;
  remarque: string;
};

export default function HistoriqueScreen() {
  const [prises, setPrises] = useState<Prise[]>([]);
  const [filtre, setFiltre] = useState<'tous' | 'pris' | 'oublie'>('tous');
  const [chatModalVisible, setChatModalVisible] = useState(false);

  useEffect(() => {
    fetch('https://smartpill-backend-production.up.railway.app/api/historique')
      .then(res => res.json())
      .then(data => setPrises(data))
      .catch(() => {
        setPrises([
          { id: '1', medicament: 'Paracétamol', dateHeure: '2026-05-02T08:00:00', pris: true, remarque: '' },
          { id: '2', medicament: 'Amoxicilline', dateHeure: '2026-05-02T12:00:00', pris: false, remarque: 'Oublié' },
          { id: '3', medicament: 'Ibuprofène', dateHeure: '2026-05-02T20:00:00', pris: true, remarque: '' },
        ]);
      });
  }, []);

  const total = prises.length;
  const nombrePris = prises.filter(p => p.pris).length;
  const nombreOublie = total - nombrePris;

  const prisesFiltrees = prises.filter(p => {
    if (filtre === 'pris') return p.pris;
    if (filtre === 'oublie') return !p.pris;
    return true;
  });

  const chartData = [
    { name: 'Pris', population: nombrePris || 0, color: '#4CAF50', legendFontColor: '#333', legendFontSize: 14 },
    { name: 'Oublié', population: nombreOublie || 0, color: '#F44336', legendFontColor: '#333', legendFontSize: 14 },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.titre}>💊 SmartPill Guard</Text>
          <Text style={styles.sousTitre}>Historique des prises</Text>
        </View>

        {/* Résumé */}
        <View style={styles.resumeContainer}>
          <View style={[styles.resumeCard, { borderLeftColor: '#4CAF50' }]}>
            <Text style={styles.resumeNombre}>{nombrePris}</Text>
            <Text style={styles.resumeLabel}>✅ Prises</Text>
          </View>
          <View style={[styles.resumeCard, { borderLeftColor: '#F44336' }]}>
            <Text style={styles.resumeNombre}>{nombreOublie}</Text>
            <Text style={styles.resumeLabel}>❌ Oubliées</Text>
          </View>
          <View style={[styles.resumeCard, { borderLeftColor: '#2196F3' }]}>
            <Text style={styles.resumeNombre}>{total}</Text>
            <Text style={styles.resumeLabel}>📋 Total</Text>
          </View>
        </View>

        {/* Graphique */}
        {total > 0 && (
          <View style={styles.graphContainer}>
            <Text style={styles.sectionTitre}>📊 Statistiques</Text>
            <PieChart
              data={chartData}
              width={350}
              height={180}
              chartConfig={{
                color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              }}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="15"
            />
          </View>
        )}

        {/* Filtres */}
        <View style={styles.filtreContainer}>
          <TouchableOpacity
            style={[styles.filtreBtn, filtre === 'tous' && styles.filtreBtnActif]}
            onPress={() => setFiltre('tous')}>
            <Text style={[styles.filtreTexte, filtre === 'tous' && styles.filtreTexteActif]}>Tous</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filtreBtn, filtre === 'pris' && styles.filtreBtnActif]}
            onPress={() => setFiltre('pris')}>
            <Text style={[styles.filtreTexte, filtre === 'pris' && styles.filtreTexteActif]}>✅ Pris</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filtreBtn, filtre === 'oublie' && styles.filtreBtnActif]}
            onPress={() => setFiltre('oublie')}>
            <Text style={[styles.filtreTexte, filtre === 'oublie' && styles.filtreTexteActif]}>❌ Oubliés</Text>
          </TouchableOpacity>
        </View>

        {/* Liste */}
        <Text style={styles.sectionTitre}>📋 Détail des prises</Text>
        {prisesFiltrees.map(item => (
          <View key={item.id} style={[styles.carte, { borderLeftColor: item.pris ? '#4CAF50' : '#F44336' }]}>
            <View style={styles.carteHeader}>
              <Text style={styles.medicament}>💊 {item.medicament}</Text>
              <View style={[styles.badge, { backgroundColor: item.pris ? '#E8F5E9' : '#FFEBEE' }]}>
                <Text style={{ color: item.pris ? '#4CAF50' : '#F44336', fontWeight: 'bold' }}>
                  {item.pris ? '✅ Pris' : '❌ Oublié'}
                </Text>
              </View>
            </View>
            <Text style={styles.date}>🕐 {new Date(item.dateHeure).toLocaleString('fr-FR')}</Text>
            {item.remarque ? <Text style={styles.remarque}>📝 {item.remarque}</Text> : null}
          </View>
        ))}
      </ScrollView>

      {/* Floating Chat Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => setChatModalVisible(true)}>
        <Text style={styles.floatingButtonText}>💬</Text>
      </TouchableOpacity>

      {/* Chat Modal */}
      <Modal
        animationType="slide"
        transparent={false}
        visible={chatModalVisible}
        onRequestClose={() => setChatModalVisible(false)}>
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>🤖 Smart Assistant</Text>
            <TouchableOpacity onPress={() => setChatModalVisible(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          <ChatBotComponent />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  header: { backgroundColor: '#2196F3', padding: 20, alignItems: 'center' },
  titre: { fontSize: 26, fontWeight: 'bold', color: '#fff' },
  sousTitre: { fontSize: 14, color: '#E3F2FD', marginTop: 4 },
  resumeContainer: { flexDirection: 'row', justifyContent: 'space-around', margin: 15 },
  resumeCard: { backgroundColor: '#fff', padding: 15, borderRadius: 12, alignItems: 'center', flex: 1, marginHorizontal: 5, borderLeftWidth: 4, elevation: 3 },
  resumeNombre: { fontSize: 28, fontWeight: 'bold', color: '#333' },
  resumeLabel: { fontSize: 12, color: '#666', marginTop: 4 },
  graphContainer: { backgroundColor: '#fff', margin: 15, borderRadius: 12, padding: 15, elevation: 3 },
  sectionTitre: { fontSize: 18, fontWeight: 'bold', color: '#333', marginHorizontal: 15, marginTop: 10, marginBottom: 8 },
  filtreContainer: { flexDirection: 'row', justifyContent: 'center', marginVertical: 10, gap: 10 },
  filtreBtn: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd' },
  filtreBtnActif: { backgroundColor: '#2196F3', borderColor: '#2196F3' },
  filtreTexte: { color: '#666', fontWeight: '600' },
  filtreTexteActif: { color: '#fff' },
  carte: { backgroundColor: '#fff', marginHorizontal: 15, marginBottom: 10, padding: 15, borderRadius: 12, borderLeftWidth: 5, elevation: 2 },
  carteHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  medicament: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  date: { fontSize: 13, color: '#888', marginTop: 6 },
  remarque: { fontSize: 13, color: '#888', marginTop: 4 },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2196F3',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  floatingButtonText: { fontSize: 28 },
  modalContainer: { flex: 1, backgroundColor: '#f5f5f5' },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#2196F3',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  closeButton: { fontSize: 28, color: '#fff', fontWeight: 'bold' },
});
