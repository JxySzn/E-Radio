import React from 'react';
import { TouchableOpacity, ScrollView, Dimensions, Pressable } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Heading } from '@/components/ui/heading';
import { Divider } from '@/components/ui/divider';
import { 
  X, 
  Radio, 
  Music, 
  Heart, 
  User, 
  Settings, 
  Bell, 
  Layout, 
  Search, 
  UserCircle,
  LogOut,
  ChevronRight,
  Headphones,
  Compass,
  LayoutGrid
} from 'lucide-react-native';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { useRouter } from 'expo-router';
import Animated, { 
  useAnimatedStyle, 
  withTiming, 
  useSharedValue, 
  interpolate,
  Extrapolate
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SIDEBAR_WIDTH = SCREEN_WIDTH * 0.8;

const SidebarItem = ({ 
  icon: IconComponent, 
  label, 
  badge, 
  onPress, 
  active = false,
  showChevron = false
}: any) => (
  <TouchableOpacity onPress={onPress}>
    <HStack 
      className={`px-4 py-3.5 rounded-2xl items-center justify-between ${active ? 'bg-[#EF4444]/10' : ''}`}
      space="md"
    >
      <HStack space="md" className="items-center">
        <Box className={`w-10 h-10 rounded-xl items-center justify-center ${active ? 'bg-red-500' : 'bg-[#1C1C22]'}`}>
           <IconComponent size={20} color={active ? "white" : "#6B7280"} />
        </Box>
        <Text className={`${active ? 'text-white font-bold' : 'text-typography-400 font-medium'} text-base`}>
          {label}
        </Text>
      </HStack>
      
      {badge && (
        <Box className="bg-[#1C1C22] px-2 py-0.5 rounded-full border border-[#2D2D35]">
          <Text className="text-typography-500 text-[10px] font-bold">{badge}</Text>
        </Box>
      )}

      {showChevron && <ChevronRight size={16} color="#4B5563" />}
    </HStack>
  </TouchableOpacity>
);

const SectionHeader = ({ label }: { label: string }) => (
  <Text className="text-typography-500 text-xs font-bold uppercase tracking-widest px-4 mb-2 mt-4">
    {label}
  </Text>
);

export default function Sidebar() {
  const { user, logout } = useAuthStore();
  const { isSidebarOpen, closeSidebar } = useUIStore();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    closeSidebar();
    router.replace('/(auth)/login');
  };

  const navigateTo = (path: string) => {
    closeSidebar();
    router.push(path as any);
  };

  return (
    <>
      {/* Backdrop */}
      {isSidebarOpen && (
        <Pressable 
          className="absolute inset-0 bg-black/60 z-40" 
          onPress={closeSidebar}
        />
      )}

      {/* Sidebar Content */}
      <Box 
        className={`absolute top-0 bottom-0 bg-[#0B0B0F] z-50 shadow-2xl border-r border-[#1C1C22] ${isSidebarOpen ? 'left-0' : '-left-full'}`}
        style={{ width: SIDEBAR_WIDTH }}
      >
        <VStack className="flex-1 pt-12">
          {/* User Profile Header */}
          <HStack className="px-6 mb-8 items-center justify-between">
            <HStack space="md" className="items-center">
               <Box className="w-12 h-12 rounded-full bg-red-500 items-center justify-center border-2 border-red-500/20">
                  <Text className="text-white font-bold text-lg">{user?.name?.charAt(0) || 'U'}</Text>
               </Box>
               <VStack>
                  <Heading className="text-white text-lg font-bold">{user?.name || 'Alex Johnson'}</Heading>
                  <Text className="text-typography-500 text-xs font-medium">Pro Member</Text>
               </VStack>
            </HStack>
            <TouchableOpacity onPress={closeSidebar}>
               <X color="#6B7280" size={24} />
            </TouchableOpacity>
          </HStack>

          {/* Mini Now Playing */}
          <Box className="mx-4 mb-6 bg-[#1C1C22]/50 rounded-2xl p-4 border border-[#2D2D35]">
             <HStack className="justify-between items-center">
                <HStack space="md" className="items-center">
                   <Box className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                   <VStack>
                      <Text className="text-white font-bold text-sm">Jazz Vibes FM</Text>
                      <Text className="text-typography-500 text-[10px]">Jazz · LIVE</Text>
                   </VStack>
                </HStack>
                <TouchableOpacity className="w-8 h-8 rounded-full bg-white/5 items-center justify-center">
                   <Box className="flex-row items-center space-x-1">
                      <Box className="w-1 h-3 bg-white" />
                      <Box className="w-1 h-3 bg-white ml-0.5" />
                   </Box>
                </TouchableOpacity>
             </HStack>
          </Box>

          <ScrollView className="flex-1 px-4" showsVerticalScrollIndicator={false}>
            <SectionHeader label="App" />
            <SidebarItem icon={Radio} label="Now Playing" active={true} badge="LIVE" onPress={() => navigateTo('/(tabs)')} />
            <SidebarItem icon={Music} label="Browse Stations" badge="50K+" onPress={() => {}} />
            <SidebarItem icon={Heart} label="Favorites" badge="8" onPress={() => navigateTo('/(tabs)/favorites')} />

            <SectionHeader label="Account" />
            <SidebarItem icon={UserCircle} label="Profile" showChevron onPress={() => {}} />
            <SidebarItem icon={Settings} label="Settings" showChevron onPress={() => {}} />
            <SidebarItem icon={Bell} label="Notifications" showChevron onPress={() => {}} />

            <SectionHeader label="Onboarding" />
            <SidebarItem icon={Headphones} label="Welcome" showChevron onPress={() => {}} />
            <SidebarItem icon={Compass} label="Discover" showChevron onPress={() => {}} />
            <SidebarItem icon={LayoutGrid} label="Personalize" showChevron onPress={() => {}} />
            
            <Box className="h-10" />
          </ScrollView>

          {/* Footer */}
          <VStack className="px-4 pb-8 border-t border-[#1C1C22] pt-4" space="sm">
             <SidebarItem icon={Settings} label="Settings" showChevron onPress={() => {}} />
             <SidebarItem icon={LogOut} label="Sign Out" onPress={handleLogout} />
          </VStack>
        </VStack>
      </Box>
    </>
  );
}
