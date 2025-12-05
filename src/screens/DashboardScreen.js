// src/screens/DashboardScreen.js
import { useRouter } from 'expo-router';
import { Bell, FileText, Menu, Server, Users } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  RefreshControl,
  SafeAreaView as RNSafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import LoopiaLogo from '../components/LoopiaLogo';
import StatCard from '../components/StatCard';

const DashboardScreen = () => {
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);

  // Mock data
  const [stats] = useState({
    totalClients: 47,
    invoicesThisMonth: 12,
    activeServices: 89,
    unpaidAmount: '€2,340',
  });

  const [upcomingInvoices] = useState([
    {
      id: 1,
      client: 'Petar Petrović',
      invoiceNumber: 'INV-2024-001',
      amount: '€35.00',
      dueDate: '05.12.2024',
      daysLeft: 2,
      status: 'urgent',
    },
    {
      id: 2,
      client: 'Marko Marković',
      invoiceNumber: 'INV-2024-002',
      amount: '€120.00',
      dueDate: '10.12.2024',
      daysLeft: 7,
      status: 'soon',
    },
    {
      id: 3,
      client: 'Ana Anić',
      invoiceNumber: 'INV-2024-003',
      amount: '€45.00',
      dueDate: '12.12.2024',
      daysLeft: 9,
      status: 'normal',
    },
  ]);

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const getInvoiceStatusColor = (status) => {
    switch (status) {
      case 'urgent':
        return { bg: '#FEE2E2', dot: '#EF4444', text: 'Hitno' };
      case 'soon':
        return { bg: '#FEF3C7', dot: '#F59E0B', text: 'Uskoro' };
      case 'normal':
        return { bg: '#DBEAFE', dot: '#3B82F6', text: 'Na čekanju' };
      default:
        return { bg: '#F1F5F9', dot: '#64748B', text: 'Nepoznato' };
    }
  };

  return (
    <RNSafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <LoopiaLogo />
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton}>
              <Bell width={20} height={20} color="#64748B" />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => router.push('/(tabs)/settings')}
            >
              <Menu width={20} height={20} color="#64748B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Page Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Pregled poslovanja</Text>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statsRow}>
            <StatCard
              icon={Users}
              title="Ukupno Klijenata"
              value={stats.totalClients.toString()}
              colors={['#E31E24', '#C11117']}
              onPress={() => router.push('/(tabs)/clients')}
              style={styles.statCard}
            />
            <StatCard
              icon={FileText}
              title="Računi (ovaj mesec)"
              value={stats.invoicesThisMonth.toString()}
              colors={['#10B981', '#059669']}
              onPress={() => router.push('/(tabs)/invoices')}
              style={styles.statCard}
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              icon={Server}
              title="Aktivni Servisi"
              value={stats.activeServices.toString()}
              colors={['#8B5CF6', '#7C3AED']}
              style={styles.statCard}
            />
            <StatCard
              icon={FileText}
              title="Neplaćeno"
              value={stats.unpaidAmount}
              colors={['#F59E0B', '#D97706']}
              onPress={() => router.push('/(tabs)/invoices')}
              style={styles.statCard}
            />
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Brzi Pristup</Text>
          <View style={styles.quickActionsContainer}>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => router.push('/(tabs)/clients')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: '#FEE2E2' }]}>
                <Users width={28} height={28} color="#E31E24" />
              </View>
              <Text style={styles.quickActionText}>Klijenti</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => router.push('/(tabs)/invoices')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: '#D1FAE5' }]}>
                <FileText width={28} height={28} color="#10B981" />
              </View>
              <Text style={styles.quickActionText}>Računi</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => router.push('/(tabs)/clients')}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: '#EDE9FE' }]}>
                <Server width={28} height={28} color="#8B5CF6" />
              </View>
              <Text style={styles.quickActionText}>Servisi</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upcoming Invoices */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Računi na Naplatu</Text>
            <TouchableOpacity onPress={() => router.push('/(tabs)/invoices')}>
              <Text style={styles.seeAllText}>Vidi sve</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.invoicesContainer}>
            {upcomingInvoices.map((invoice) => {
              const statusInfo = getInvoiceStatusColor(invoice.status);
              return (
                <TouchableOpacity 
                  key={invoice.id} 
                  style={styles.invoiceItem}
                  onPress={() => router.push('/(tabs)/invoices')}
                  activeOpacity={0.7}
                >
                  <View
                    style={[
                      styles.invoiceIconContainer,
                      { backgroundColor: statusInfo.bg },
                    ]}
                  >
                    <View
                      style={[
                        styles.invoiceDot,
                        { backgroundColor: statusInfo.dot },
                      ]}
                    />
                  </View>
                  <View style={styles.invoiceContent}>
                    <Text style={styles.invoiceClient}>{invoice.client}</Text>
                    <Text style={styles.invoiceNumber}>{invoice.invoiceNumber}</Text>
                  </View>
                  <View style={styles.invoiceRight}>
                    <Text style={styles.invoiceAmount}>{invoice.amount}</Text>
                    <Text style={styles.invoiceDue}>
                      {invoice.daysLeft === 0 ? 'Danas' : 
                       invoice.daysLeft === 1 ? 'Sutra' :
                       `${invoice.daysLeft} dana`}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </RNSafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 40,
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
  headerActions: {
    flexDirection: 'row',
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#E31E24',
  },
  titleContainer: {
    paddingHorizontal: 16,
    paddingTop: 20,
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
  statsContainer: {
    paddingHorizontal: 16,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E31E24',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  invoicesContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  invoiceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  invoiceIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  invoiceDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  invoiceContent: {
    flex: 1,
  },
  invoiceClient: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 2,
  },
  invoiceNumber: {
    fontSize: 12,
    color: '#64748B',
  },
  invoiceRight: {
    alignItems: 'flex-end',
  },
  invoiceAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 2,
  },
  invoiceDue: {
    fontSize: 12,
    color: '#64748B',
  },
  bottomSpacing: {
    height: 32,
  },
});

export default DashboardScreen;