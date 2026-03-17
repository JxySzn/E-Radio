import React from 'react';
import { ScrollView, TouchableOpacity, Image } from 'react-native';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Divider } from '@/components/ui/divider';
import { 
  Radio, 
  Search, 
  Heart, 
  User, 
  Settings, 
  Bell, 
  Layout, 
  Compass, 
  Zap,
  ChevronRight,
  LogOut,
  X
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const MenuItem = ({ icon: Icon, label, badge, isSelected, showArrow, color = "white", textColor = "text-white" }: { icon: any, label: string, badge?: string, isSelected?: boolean, showArrow?: boolean, color?: string, textColor?: string }) => (
  <TouchableOpacity 
    className={`px-4 py-4 rounded-2xl flex-row items-center justify-between mb-1 ${isSelected ? 'bg-[#EF4444]/10 border border-[#EF4444]/20' : ''}`}
  >
    <HStack space="md" className="items-center">
      <Box className={`w-10 h-10 rounded-xl items-center justify-center ${isSelected ? 'bg-[#EF4444]/10' : 'bg-[#1C1C22]/50 border border-[#2D2D35]'}`}>
        <Icon size={20} color={isSelected ? '#EF4444' : color} />
      </Box>
      <Text className={`${isSelected ? 'text-white font-bold' : 'text-typography-400 font-medium'} text-base`}>{label}</Text>
    </HStack>
    <HStack space="xs" className="items-center">
      {badge && (
        <Box className="bg-[#2D2D35] px-2 py-0.5 rounded-full">
          <Text className="text-white text-[10px] font-bold">{badge}</Text>
        </Box>
      )}
      {showArrow && <ChevronRight size={16} color="#4B5563" />}
    </HStack>
  </TouchableOpacity>
);

const SectionHeader = ({ title }: { title: string }) => (
  <Text className="text-typography-500 text-[10px] font-bold uppercase tracking-widest px-4 mt-6 mb-3">
    {title}
  </Text>
);

export default function SidebarScreen() {
  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Top Header info */}
      <HStack className="px-6 pt-12 pb-8 justify-between items-center">
        <Text className="text-typography-400 font-medium text-xs">9:41</Text>
        <TouchableOpacity>
           <X size={24} color="#6B7280" />
        </TouchableOpacity>
      </HStack>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {/* User Profile */}
        <VStack className="px-6 mb-8" space="lg">
          <HStack space="md" className="items-center">
            <Box className="w-16 h-16 rounded-3xl bg-purple-500 items-center justify-center shadow-2xl shadow-purple-500/20">
               <Text className="text-white font-bold text-xl">AJ</Text>
               <LinearGradient
                  colors={['rgba(255,255,255,0.2)', 'transparent']}
                  style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 24 }}
               />
            </Box>
            <VStack space="0">
               <Heading className="text-white text-xl font-bold">Alex Johnson</Heading>
               <Text className="text-typography-500 text-sm">Pro Member</Text>
            </VStack>
          </HStack>

          {/* Current Session Card */}
          <Box className="bg-[#1C1C22] p-5 rounded-3xl border border-[#2D2D35] overflow-hidden">
             <Box className="absolute top-[-20px] left-[-20px] w-40 h-40 rounded-full bg-red-500/5" />
             <HStack className="justify-between items-center">
                <VStack space="xs">
                   <Text className="text-white font-bold text-base">Jazz Vibes FM</Text>
                   <HStack space="xs" className="items-center">
                      <Box className="w-1.5 h-1.5 rounded-full bg-red-500" />
                      <Text className="text-typography-500 text-xs font-medium">Jazz • LIVE</Text>
                   </HStack>
                </VStack>
                <TouchableOpacity className="w-10 h-10 bg-white/5 rounded-full items-center justify-center border border-white/10">
                   <Radio size={18} color="#EF4444" />
                </TouchableOpacity>
             </HStack>
          </Box>
        </VStack>

        <Box className="px-4">
          <SectionHeader title="App" />
          <MenuItem 
            icon={Radio} 
            label="Now Playing" 
            isSelected 
            badge="LIVE"
          />
          <MenuItem 
            icon={Search} 
            label="Browse Stations" 
            badge="50K+"
          />
          <MenuItem 
            icon={Heart} 
            label="Favorites" 
            badge="8"
          />

          <SectionHeader title="Account" />
          <MenuItem icon={User} label="Profile" />
          <MenuItem icon={Settings} label="Settings" />
          <MenuItem icon={Bell} label="Notifications" />

          <SectionHeader title="Onboarding" />
          <MenuItem icon={Layout} label="Welcome" />
          <MenuItem icon={Compass} label="Discover" />
          <MenuItem icon={Zap} label="Personalize" />

          <Box className="mt-8 pt-6 border-t border-[#2D2D35]">
             <MenuItem icon={Settings} label="Settings" showArrow />
             <MenuItem icon={LogOut} label="Sign Out" color="#EF4444" textColor="text-red-500" />
          </Box>
        </Box>
      </ScrollView>
    </Box>
  );
}
