/** @jsxImportSource nativewind */
import {
  ArrowDownLeft,
  ArrowUpRight,
  Calendar,
  Clock,
  DoorOpen,
  LayoutGrid,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react-native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { AppHeader } from '@/components/common/AppHeader';
import type { ScanLog } from '@/schema/scan.schema';
import { fetchScanLogs } from '@/service/scan.service';

type Filter = 'all' | 'success' | 'failed';

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All activity' },
  { key: 'success', label: 'Success' },
  { key: 'failed', label: 'Failed' },
];

function formatTodayDate() {
  const now = new Date();
  const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  return `TODAY  \u00B7  ${now.getDate()} ${months[now.getMonth()]}`;
}

function formatTime(isoDate: string): string {
  const d = new Date(isoDate);
  let hours = d.getHours();
  const minutes = d.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${ampm}`;
}

function formatDateLabel(isoDate: string): string {
  const d = new Date(isoDate);
  const now = new Date();
  const isToday =
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear();
  if (isToday) return 'Today';

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();
  if (isYesterday) return 'Yesterday';

  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

/* ── Detail bottom sheet ── */

function LogDetailSheet({
  entry,
  onClose,
}: {
  entry: ScanLog;
  onClose: () => void;
}) {
  const isSuccess = entry.requestSucceeded && entry.found;
  const screenHeight = Dimensions.get('window').height;
  const slideAnim = useMemo(() => new Animated.Value(screenHeight), [screenHeight]);
  const backdropAnim = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [slideAnim, backdropAnim]);

  const handleClose = () => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: screenHeight,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(backdropAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start(() => onClose());
  };

  return (
    <Modal transparent animationType="none" onRequestClose={handleClose}>
      {/* Backdrop */}
      <Animated.View className="absolute inset-0" style={{ opacity: backdropAnim }}>
        <Pressable className="flex-1 bg-black/40" onPress={handleClose} />
      </Animated.View>

      {/* Sheet */}
      <Animated.View
        className="absolute bottom-0 left-0 right-0 rounded-t-3xl bg-white px-6 pb-10 pt-5"
        style={{ transform: [{ translateY: slideAnim }] }}
      >
        {/* Status + close */}
        <View className="mb-4 flex-row items-center justify-between">
          <View className="flex-row items-center gap-1.5">
            {isSuccess ? (
              <ArrowDownLeft size={16} color="#16a34a" />
            ) : (
              <X size={14} color="#dc2626" />
            )}
            <Text
              className="text-[12px] font-bold uppercase"
              style={{ color: isSuccess ? '#16a34a' : '#dc2626' }}
            >
              {isSuccess ? 'Success' : 'Failed'}
            </Text>
          </View>
          <TouchableOpacity onPress={handleClose} hitSlop={12}>
            <X size={20} color="#6B7280" />
          </TouchableOpacity>
        </View>

        {/* Name & code */}
        <Text className="text-[22px] font-bold text-gray-900">
          {entry.personName || 'Unknown'}
        </Text>
        <Text className="mb-5 mt-1 text-[13px] text-gray-400">
          {entry.personCode || '—'}  &middot;  {entry.type || 'N/A'}
        </Text>

        {/* Info grid */}
        <View className="flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-gray-50 px-4 py-3.5">
            <View className="mb-1.5 flex-row items-center gap-1.5">
              <DoorOpen size={12} color="#9CA3AF" />
              <Text className="text-[10px] font-semibold uppercase tracking-[1px] text-gray-400">
                Gate
              </Text>
            </View>
            <Text className="text-[14px] font-semibold text-gray-900">
              {entry.gateName || '—'}
            </Text>
          </View>
          <View className="flex-1 rounded-2xl bg-gray-50 px-4 py-3.5">
            <View className="mb-1.5 flex-row items-center gap-1.5">
              <LayoutGrid size={12} color="#9CA3AF" />
              <Text className="text-[10px] font-semibold uppercase tracking-[1px] text-gray-400">
                Location
              </Text>
            </View>
            <Text className="text-[14px] font-semibold text-gray-900">
              {entry.locationName || '—'}
            </Text>
          </View>
        </View>

        <View className="mt-3 flex-row gap-3">
          <View className="flex-1 rounded-2xl bg-gray-50 px-4 py-3.5">
            <View className="mb-1.5 flex-row items-center gap-1.5">
              <Clock size={12} color="#9CA3AF" />
              <Text className="text-[10px] font-semibold uppercase tracking-[1px] text-gray-400">
                Time
              </Text>
            </View>
            <Text className="text-[14px] font-semibold text-gray-900">
              {formatTime(entry.createdAt)}
            </Text>
          </View>
          <View className="flex-1 rounded-2xl bg-gray-50 px-4 py-3.5">
            <View className="mb-1.5 flex-row items-center gap-1.5">
              <Calendar size={12} color="#9CA3AF" />
              <Text className="text-[10px] font-semibold uppercase tracking-[1px] text-gray-400">
                Date
              </Text>
            </View>
            <Text className="text-[14px] font-semibold text-gray-900">
              {formatDateLabel(entry.createdAt)}
            </Text>
          </View>
        </View>

        {entry.errorMessage && (
          <View className="mt-3 rounded-2xl bg-red-50 px-4 py-3.5">
            <Text className="text-[10px] font-semibold uppercase tracking-[1px] text-red-400">
              Error
            </Text>
            <Text className="mt-1 text-[13px] text-red-600">
              {entry.errorMessage}
            </Text>
          </View>
        )}
      </Animated.View>
    </Modal>
  );
}

/* ── Log row ── */

function LogRow({
  item,
  onPress,
}: {
  item: ScanLog;
  onPress: () => void;
}) {
  const isSuccess = item.requestSucceeded && item.found;

  return (
    <TouchableOpacity
      className="flex-row items-center px-5 py-3.5"
      activeOpacity={0.6}
      onPress={onPress}
    >
      {/* Icon */}
      <View
        className="mr-3 h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: isSuccess ? '#dcfce7' : '#fef3c7' }}
      >
        {isSuccess ? (
          <ArrowDownLeft size={18} color="#16a34a" />
        ) : (
          <ArrowUpRight size={18} color="#d97706" />
        )}
      </View>

      {/* Info */}
      <View className="flex-1">
        <Text className="text-[14px] font-semibold text-gray-900" numberOfLines={1}>
          {item.personName || 'Unknown'}
        </Text>
        <View className="mt-0.5 flex-row items-center gap-1">
          <MapPin size={11} color="#9CA3AF" />
          <Text className="text-[11px] text-gray-400">
            {item.gateName || '—'}  &middot;  {item.locationName || '—'}
          </Text>
        </View>
      </View>

      {/* Time & Status */}
      <View className="items-end">
        <Text className="text-[13px] font-semibold text-gray-900">
          {formatTime(item.createdAt)}
        </Text>
        <Text
          className="mt-0.5 text-[10px] font-bold uppercase"
          style={{ color: isSuccess ? '#16a34a' : '#d97706' }}
        >
          {isSuccess ? 'Success' : 'Failed'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

/* ── Screen ── */

export function GateLogsScreen() {
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<ScanLog | null>(null);
  const [logs, setLogs] = useState<ScanLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadLogs = useCallback(async () => {
    try {
      const result = await fetchScanLogs(1, 50);
      setLogs(result.items);
    } catch {
      // silently fail — user can pull to refresh
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchScanLogs(1, 50)
      .then((result) => { if (!cancelled) setLogs(result.items); })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadLogs();
  };

  const successCount = logs.filter((l) => l.requestSucceeded && l.found).length;
  const failedCount = logs.filter((l) => !(l.requestSucceeded && l.found)).length;

  const filtered = logs.filter((log) => {
    const isSuccess = log.requestSucceeded && log.found;
    if (filter === 'success' && !isSuccess) return false;
    if (filter === 'failed' && isSuccess) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        (log.personName || '').toLowerCase().includes(q) ||
        (log.gateName || '').toLowerCase().includes(q) ||
        (log.locationName || '').toLowerCase().includes(q) ||
        (log.personCode || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <View className="flex-1 bg-white">
      <AppHeader />

      {/* Title */}
      <View className="flex-row items-end justify-between px-5 pb-1 pt-6">
        <View>
          <Text className="mb-1 text-[11px] font-bold uppercase tracking-[2px] text-brand-red">
            Live Activity
          </Text>
          <Text className="text-[24px] font-bold text-gray-900">Gate logs</Text>
        </View>
        <View className="mb-1 flex-row items-center gap-3">
          <Text className="text-[13px] font-bold text-emerald-600">
            {successCount} OK
          </Text>
          <Text className="text-[13px] font-bold text-amber-600">
            {failedCount} FAIL
          </Text>
        </View>
      </View>

      {/* Search */}
      <View className="mx-5 mt-5 flex-row items-center rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5">
        <Search size={16} color="#9CA3AF" />
        <TextInput
          className="ml-2.5 flex-1 p-0 text-[13px] text-gray-900"
          placeholder="Search name, code, gate or location"
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filters */}
      <View className="mt-5 flex-row items-center gap-2 px-5">
        <SlidersHorizontal size={16} color="#6B7280" />
        {FILTERS.map((f) => {
          const isActive = filter === f.key;
          return (
            <TouchableOpacity
              key={f.key}
              className="rounded-full px-3.5 py-1.5"
              style={
                isActive
                  ? { backgroundColor: '#111827' }
                  : { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E5E7EB' }
              }
              onPress={() => setFilter(f.key)}
            >
              <Text
                className="text-[12px] font-semibold"
                style={{ color: isActive ? '#FFFFFF' : '#6B7280' }}
              >
                {f.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Records header */}
      <View className="mt-5 flex-row items-center justify-between px-5 pb-2">
        <Text className="text-[11px] font-semibold uppercase tracking-[1px] text-gray-400">
          {filtered.length} Records
        </Text>
        <Text className="text-[11px] font-semibold uppercase tracking-[1px] text-gray-400">
          {formatTodayDate()}
        </Text>
      </View>

      {/* Log list */}
      {loading ? (
        <View className="flex-1 items-center justify-center">
          <ActivityIndicator size="large" color="#C41E3A" />
        </View>
      ) : (
        <ScrollView
          className="flex-1 px-5 mt-4"
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} tintColor="#C41E3A" />
          }
        >
          <View className="rounded-2xl border border-gray-100 overflow-hidden">
            {filtered.length === 0 ? (
              <View className="items-center py-16">
                <Text className="text-sm text-gray-400">No matching records</Text>
              </View>
            ) : (
              filtered.map((item, index) => (
                <View key={item.id}>
                  {index > 0 && <View className="mx-4 h-px bg-gray-100" />}
                  <LogRow item={item} onPress={() => setSelected(item)} />
                </View>
              ))
            )}
          </View>
          <View className="h-4" />
        </ScrollView>
      )}

      {/* Detail sheet */}
      {selected && (
        <LogDetailSheet entry={selected} onClose={() => setSelected(null)} />
      )}
    </View>
  );
}
