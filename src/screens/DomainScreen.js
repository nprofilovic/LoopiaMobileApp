// src/screens/DomainScreen.js
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Copy, Globe, Menu, Plus } from 'lucide-react-native';
import { useState } from 'react';
import {
    Alert,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoopiaLogo from '../components/LoopiaLogo';

const DomainScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [refreshing, setRefreshing] = useState(false);

  // Podaci o klijentu iz parametara
  const clientName = params.clientName || 'Petar Petrović';
  const domain = params.domain || 'petshop-rex.rs';

  // Mock data za poddomene
  const [subdomains] = useState([
    {
      id: '1',
      subdomain: 'www',
      fullDomain: `www.${domain}`,
      type: 'A Record',
      pointsTo: '185.45.23.100',
      status: 'active',
      created: '15.01.2024',
    },
    {
      id: '2',
      subdomain: 'shop',
      fullDomain: `shop.${domain}`,
      type: 'CNAME',
      pointsTo: `www.${domain}`,
      status: 'active',
      created: '20.02.2024',
    },
    {
      id: '3',
      subdomain: 'blog',
      fullDomain: `blog.${domain}`,
      type: 'A Record',
      pointsTo: '185.45.23.101',
      status: 'active',
      created: '10.03.2024',
    },
  ]);

  // DNS informacije za glavni domen
  const domainInfo = {
    registrar: 'Loopia',
    nameservers: ['ns1.loopia.se', 'ns2.loopia.se'],
    expiryDate: '15.12.2025',
    autoRenew: true,
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const copyToClipboard = (text, label) => {
    Alert.alert('Kopirano!', `${label} je kopiran u clipboard`);
  };

  const handleAddSubdomain = () => {
    Alert.alert(
      'Dodaj Poddomen',
      'Funkcionalnost za dodavanje poddomena uskoro...',
      [
        { text: 'Otkaži', style: 'cancel' },
        { text: 'Nastavi', onPress: () => console.log('Add subdomain') },
      ]
    );
  };

  const handleDeleteSubdomain = (subdomain) => {
    Alert.alert(
      'Obriši Poddomen',
      `Da li ste sigurni da želite da obrišete poddomen ${subdomain.fullDomain}?`,
      [
        { text: 'Otkaži', style: 'cancel' },
        { 
          text: 'Obriši', 
          style: 'destructive',
          onPress: () => console.log('Delete subdomain:', subdomain.fullDomain) 
        },
      ]
    );
  };

  const handleManageSubdomain = (subdomain) => {
    Alert.alert(
      subdomain.fullDomain,
      'Izaberi akciju',
      [
        { text: 'Uredi DNS', onPress: () => console.log('Edit DNS') },
        { text: 'Kopiraj IP', onPress: () => copyToClipboard(subdomain.pointsTo, 'IP adresa') },
        { 
          text: 'Obriši', 
          onPress: () => handleDeleteSubdomain(subdomain),
          style: 'destructive' 
        },
        { text: 'Otkaži', style: 'cancel' },
      ]
    );
  };

  const SubdomainCard = ({ subdomain }) => {
    const getTypeColor = (type) => {
      switch (type) {
        case 'A Record':
          return '#3B82F6';
        case 'CNAME':
          return '#10B981';
        case 'MX':
          return '#F59E0B';
        default:
          return '#64748B';
      }
    };

    return (
      <View style={styles.subdomainCard}>
        <View style={styles.cardHeader}>
          <View style={styles.cardHeaderLeft}>
            <View style={styles.cardIcon}>
              <Globe width={20} height={20} color="#3B82F6" />
            </View>
            <View>
              <Text style={styles.subdomainName}>{subdomain.fullDomain}</Text>
              <Text style={styles.subdomainMeta}>
                Kreiran: {subdomain.created}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.menuIconButton}
            onPress={() => handleManageSubdomain(subdomain)}
          >
            <Menu width={18} height={18} color="#64748B" />
          </TouchableOpacity>
        </View>

        <View style={styles.dnsInfo}>
          <View style={styles.dnsRow}>
            <Text style={styles.dnsLabel}>Tip:</Text>
            <View style={[styles.typeBadge, { backgroundColor: getTypeColor(subdomain.type) + '20' }]}>
              <Text style={[styles.typeText, { color: getTypeColor(subdomain.type) }]}>
                {subdomain.type}
              </Text>
            </View>
          </View>

          <View style={styles.dnsRow}>
            <Text style={styles.dnsLabel}>Pokazuje na:</Text>
            <Text style={styles.dnsValue}>{subdomain.pointsTo}</Text>
            <TouchableOpacity
              style={styles.smallCopyButton}
              onPress={() => copyToClipboard(subdomain.pointsTo, 'Adresa')}
            >
              <Copy width={14} height={14} color="#3B82F6" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <LoopiaLogo />
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => router.push('/(tabs)/settings')}
          >
            <Menu width={20} height={20} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <View style={styles.backButtonContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ChevronLeft width={20} height={20} color="#E31E24" />
            <Text style={styles.backButtonText}>Portal klijenta</Text>
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Domen & Poddomeni</Text>
          <Text style={styles.subtitle}>{domain}</Text>
        </View>

        {/* Domain Info Card */}
        <View style={styles.domainInfoCard}>
          <LinearGradient
            colors={['#3B82F6', '#2563EB']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.domainInfoGradient}
          >
            <View style={styles.domainIconContainer}>
              <Globe width={32} height={32} color="#FFFFFF" />
            </View>
            <View style={styles.domainInfoContent}>
              <Text style={styles.domainInfoTitle}>Glavni Domen</Text>
              <Text style={styles.domainInfoDomain}>{domain}</Text>
              <Text style={styles.domainInfoExpiry}>
                Ističe: {domainInfo.expiryDate} {domainInfo.autoRenew ? '(Auto-obnova)' : ''}
              </Text>
            </View>
          </LinearGradient>
        </View>

        {/* DNS Info */}
        <View style={styles.dnsSection}>
          <Text style={styles.sectionTitle}>DNS INFORMACIJE</Text>
          <View style={styles.dnsCard}>
            <View style={styles.dnsInfoRow}>
              <Text style={styles.dnsInfoLabel}>Registrar:</Text>
              <Text style={styles.dnsInfoValue}>{domainInfo.registrar}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.dnsInfoRow}>
              <Text style={styles.dnsInfoLabel}>Name Servers:</Text>
              <View>
                {domainInfo.nameservers.map((ns, index) => (
                  <Text key={index} style={styles.dnsInfoValue}>{ns}</Text>
                ))}
              </View>
            </View>
          </View>
        </View>

        {/* Add Subdomain Button */}
        <View style={styles.addButtonContainer}>
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddSubdomain}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#3B82F6', '#2563EB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.addButtonGradient}
            >
              <Plus width={20} height={20} color="#FFFFFF" />
              <Text style={styles.addButtonText}>Dodaj Poddomen</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Subdomains List */}
        <View style={styles.subdomainsSection}>
          <Text style={styles.sectionTitle}>
            PODDOMENI ({subdomains.length})
          </Text>
          
          {subdomains.map((subdomain) => (
            <SubdomainCard key={subdomain.id} subdomain={subdomain} />
          ))}
        </View>

        {/* Info Card */}
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>💡 Informacije o Podomenima</Text>
          <Text style={styles.infoText}>
            • A Record - Pokazuje na IP adresu{'\n'}
            • CNAME - Pokazuje na drugi domen{'\n'}
            • MX Record - Za email servere{'\n'}
            • DNS promene mogu trajati do 24h{'\n'}
            • Koristite www za glavni sajt
          </Text>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  menuButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E31E24',
    marginLeft: 4,
  },
  titleContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
  },
  domainInfoCard: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  domainInfoGradient: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
  },
  domainIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  domainInfoContent: {
    flex: 1,
  },
  domainInfoTitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  domainInfoDomain: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  domainInfoExpiry: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  dnsSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  dnsCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
  },
  dnsInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  dnsInfoLabel: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  dnsInfoValue: {
    fontSize: 14,
    color: '#1E293B',
    textAlign: 'right',
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  addButtonContainer: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  addButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  addButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  subdomainsSection: {
    paddingHorizontal: 16,
  },
  subdomainCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  subdomainName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 4,
  },
  subdomainMeta: {
    fontSize: 12,
    color: '#64748B',
  },
  menuIconButton: {
    padding: 8,
  },
  dnsInfo: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
  },
  dnsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  dnsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748B',
    width: 90,
  },
  dnsValue: {
    flex: 1,
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#1E293B',
  },
  typeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  smallCopyButton: {
    padding: 4,
    marginLeft: 8,
  },
  infoCard: {
    marginHorizontal: 16,
    marginTop: 24,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 32,
  },
});

export default DomainScreen;