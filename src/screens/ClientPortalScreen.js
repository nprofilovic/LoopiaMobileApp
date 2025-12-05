// src/screens/ClientPortalScreen.js
import { useLocalSearchParams, useRouter } from 'expo-router'; // ✅ IZMENA
import { ChevronLeft, Database, Globe, HardDrive, Mail, Menu, Server } from 'lucide-react-native';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LoopiaLogo from '../components/LoopiaLogo';
import ServiceButton from '../components/ServiceButton';

const ClientPortalScreen = () => {
  const router = useRouter(); // ✅ IZMENA
  const params = useLocalSearchParams(); // ✅ IZMENA - umesto route.params
  
  // Podaci o klijentu iz parametara
  const client = {
    id: params.clientId || '1',
    name: params.clientName || 'Petar Petrović',
    company: params.company || 'Pet Shop "Rex"',
    domain: params.domain || 'petshop-rex.rs',
    services: parseInt(params.services) || 3,
    status: params.status || 'active',
  };

  // Mock data za servise
  const services = {
    hosting: { active: true, plan: 'Business' },
    email: { active: true, count: 3 },
    database: { active: true, count: 2 },
    ftp: { active: true },
  };

  // Inicijali za avatar
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <LoopiaLogo />
          <TouchableOpacity
            style={styles.menuButton}
            onPress={() => router.push('/(tabs)/settings')} // ✅ IZMENA
          >
            <Menu width={20} height={20} color="#64748B" />
          </TouchableOpacity>
        </View>

        {/* Back Button */}
        <View style={styles.backButtonContainer}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()} // ✅ IZMENA
          >
            <ChevronLeft width={20} height={20} color="#E31E24" />
            <Text style={styles.backButtonText}>Nazad na listu</Text>
          </TouchableOpacity>
        </View>

        {/* Client Info */}
        <View style={styles.clientInfoContainer}>
          <View style={styles.clientHeader}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{getInitials(client.name)}</Text>
            </View>
            <View style={styles.clientDetails}>
              <Text style={styles.clientName}>{client.name}</Text>
              <Text style={styles.clientCompany}>{client.company}</Text>
            </View>
          </View>

          <View style={styles.domainCard}>
            <Text style={styles.domainLabel}>Domen:</Text>
            <Text style={styles.domainValue}>{client.domain}</Text>
          </View>
        </View>

        {/* Services Overview */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Pregled Servisa</Text>
          <View style={styles.servicesGrid}>
            <View style={styles.serviceCard}>
              <Server width={24} height={24} color="#E31E24" />
              <Text style={styles.serviceCardLabel}>Hosting</Text>
              <Text style={styles.serviceCardValue}>
                {services.hosting.active ? 'Aktivan' : 'Neaktivan'}
              </Text>
            </View>

            <View style={styles.serviceCard}>
              <Mail width={24} height={24} color="#10B981" />
              <Text style={styles.serviceCardLabel}>Email nalozi</Text>
              <Text style={styles.serviceCardValue}>
                {services.email.count} aktivna
              </Text>
            </View>
          </View>

          <View style={styles.servicesGrid}>
            <View style={styles.serviceCard}>
              <Database width={24} height={24} color="#8B5CF6" />
              <Text style={styles.serviceCardLabel}>SQL Baze</Text>
              <Text style={styles.serviceCardValue}>
                {services.database.count} baze
              </Text>
            </View>

            <View style={styles.serviceCard}>
              <HardDrive width={24} height={24} color="#F59E0B" />
              <Text style={styles.serviceCardLabel}>FTP Pristup</Text>
              <Text style={styles.serviceCardValue}>
                {services.ftp.active ? 'Aktivan' : 'Neaktivan'}
              </Text>
            </View>
          </View>
        </View>

        {/* Service Management */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upravljanje Servisima</Text>
          
          <ServiceButton
            icon={Globe}
            title="Domen & Poddomeni"
            subtitle="Upravljanje domenom i DNS"
            iconColor="#3B82F6"
            iconBgColor="#DBEAFE"
            onPress={() => router.push({
              pathname: '/domain',
              params: {
                clientId: client.id,
                clientName: client.name,
                domain: client.domain
              }
            })}
          />
          <ServiceButton
            icon={HardDrive}
            title="FTP Pristup"
            subtitle="Pregled kredencijala"
            iconColor="#E31E24"
            iconBgColor="#FEE2E2"
            onPress={() => router.push({ // ✅ IZMENA
              pathname: '/ftp-details',
              params: {
                clientId: client.id,
                clientName: client.name,
                domain: client.domain
              }
            })}
          />

          <ServiceButton
            icon={Database}
            title="SQL Baze"
            subtitle="Upravljanje bazama"
            iconColor="#8B5CF6"
            iconBgColor="#EDE9FE"
            onPress={() => router.push({ // ✅ IZMENA
              pathname: '/database',
              params: {
                clientId: client.id,
                clientName: client.name,
                domain: client.domain
              }
            })}
          />

          <ServiceButton
            icon={Mail}
            title="Email Nalozi"
            subtitle="Kreiranje i upravljanje"
            iconColor="#10B981"
            iconBgColor="#D1FAE5"
            onPress={() => router.push({ // ✅ IZMENA
              pathname: '/email-management',
              params: {
                clientId: client.id,
                clientName: client.name,
                domain: client.domain
              }
            })}
          />

          <ServiceButton
            icon={Server}
            title="Hosting Podešavanja"
            subtitle="Konfiguracija hosting paketa"
            iconColor="#3B82F6"
            iconBgColor="#DBEAFE"
            onPress={() => {
              // TODO: Implementirati hosting settings
              console.log('Hosting settings');
            }}
          />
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
  clientInfoContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  clientHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E31E24',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  clientDetails: {
    flex: 1,
  },
  clientName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  clientCompany: {
    fontSize: 14,
    color: '#64748B',
  },
  domainCard: {
    backgroundColor: '#F1F5F9',
    borderRadius: 8,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  domainLabel: {
    fontSize: 14,
    color: '#64748B',
    marginRight: 8,
  },
  domainValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 12,
  },
  servicesGrid: {
    flexDirection: 'row',
    marginHorizontal: 0, // ✅ PROMENJENO sa -6 na 0
    marginBottom: 12,
    gap: 12, // ✅ DODATO - razmak između kartica
  },
  serviceCard: {
    flex: 1, // ✅ PROMENJENO - dinamička širina
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 20,
  },
  serviceCardLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
    marginBottom: 4,
  },
  serviceCardValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
  },
  bottomSpacing: {
    height: 32,
  },
});

export default ClientPortalScreen;