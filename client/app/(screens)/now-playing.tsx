import React from 'react';
import { ScrollView, TouchableOpacity, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';
import { HStack } from '@/components/ui/hstack';
import { Heading } from '@/components/ui/heading';
import { Text } from '@/components/ui/text';
import { Button, ButtonIcon } from '@/components/ui/button';
import { 
  Heart, 
  SkipBack, 
  SkipForward, 
  Pause, 
  Volume2, 
  MoreVertical,
  Radio,
  Music,
  User
} from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Slider } from '@/components/ui/slider';

const RecentTrack = ({ title, artist, duration }: { title: string, artist: string, duration: string }) => (
  <Box className="bg-[#1C1C22] p-4 rounded-2xl border border-[#2D2D35] mb-2">
    <HStack className="justify-between items-center">
      <VStack space="xs">
        <Text className="text-white font-bold text-base">{title}</Text>
        <Text className="text-typography-500 text-sm">{artist}</Text>
      </VStack>
      <Text className="text-typography-500 text-sm">{duration}</Text>
    </HStack>
  </Box>
);

export default function NowPlayingScreen() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <Box className="flex-1 bg-[#0B0B0F]">
      {/* Background Glow */}
      <Box className="absolute top-0 left-0 right-0 h-[500px] opacity-10">
        <LinearGradient
          colors={['#EF4444', 'transparent']}
          style={{ flex: 1 }}
        />
      </Box>

      {/* Custom Header */}
      <HStack className="px-6 pt-12 pb-4 justify-between items-center">
        <Pressable onPress={handleLogout}>
          <Text className="text-typography-400 font-medium">Logout</Text>
        </Pressable>
        <Heading className="text-white text-lg font-bold">Radio</Heading>
        <Box className="flex-row items-center bg-[#1C1C22] px-3 py-1.5 rounded-full border border-[#2D2D35]">
           <Text className="text-white font-bold text-sm mr-2">{user?.name ? user.name.split(' ')[0] : 'Guest'}</Text>
           <Box className="w-7 h-7 rounded-full bg-red-500 items-center justify-center">
              <User size={14} color="white" />
           </Box>
        </Box>
      </HStack>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <VStack className="px-8 pt-8 items-center" space="3xl">
          
          {/* Vinyl Visual */}
          <Box className="w-72 h-72 items-center justify-center relative">
            {/* Live Tag */}
            <Box className="absolute top-0 right-0 z-10 bg-[#EF4444] px-3 py-1 rounded-full items-center justify-center shadow-lg shadow-red-500/50">
               <Text className="text-white text-[10px] font-bold uppercase tracking-widest">Live</Text>
            </Box>

            {/* Vinyl Rings */}
            <Box className="w-full h-full rounded-full border border-white/5 opacity-50" />
            <Box className="absolute w-[85%] h-[85%] rounded-full border border-white/10" />
            <Box className="absolute w-[70%] h-[70%] rounded-full border border-white/10" />
            <Box className="absolute w-[55%] h-[55%] rounded-full border border-white/10" />
            
            {/* Center Hub */}
            <Box className="absolute w-28 h-28 bg-[#EF4444] rounded-full items-center justify-center shadow-2xl shadow-red-500/50">
               <Radio size={48} color="white" strokeWidth={2} />
               {/* Pulsing visual circles */}
               <Box className="absolute w-full h-full rounded-full border border-white/20 scale-125" />
            </Box>
          </Box>

          {/* Station Info */}
          <VStack className="items-center" space="xs">
            <Heading className="text-white text-3xl font-bold">Jazz Vibes FM</Heading>
            <Text className="text-red-500 font-semibold text-lg">Jazz - 88.3 FM</Text>
            <Text className="text-typography-500 text-sm">12.4K listeners</Text>
          </VStack>

          {/* Controls */}
          <VStack className="w-full" space="xl">
            <Box className="items-center">
              <Heart size={28} color="#EF4444" fill="#EF4444" />
            </Box>

            {/* Waveform Visualization (Mockup) */}
            <HStack space="xs" className="justify-center items-center h-12">
               {[2, 4, 3, 5, 2, 6, 8, 4, 3, 2, 5, 7, 4, 3, 5, 2, 4, 3, 2].map((h, i) => (
                 <Box key={i} className="w-1 rounded-full bg-red-400" style={{ height: h * 4, opacity: 0.3 + (h/10) }} />
               ))}
            </HStack>

            {/* Volume Slider */}
            <HStack space="md" className="items-center w-full px-4">
              <Volume2 size={20} color="#6B7280" />
              <Box className="flex-1 h-1.5 bg-[#1C1C22] rounded-full relative">
                 <Box className="absolute top-0 left-0 w-[72%] h-full bg-white rounded-full">
                    <Box className="absolute right-[-6px] top-[-5px] w-4 h-4 bg-white rounded-full shadow-lg" />
                 </Box>
              </Box>
              <Text className="text-typography-500 text-xs font-bold">72</Text>
            </HStack>

            {/* Playback Buttons */}
            <HStack space="2xl" className="justify-center items-center">
               <TouchableOpacity className="w-14 h-14 rounded-full bg-[#1C1C22] border border-[#2D2D35] items-center justify-center">
                  <SkipBack size={24} color="white" />
               </TouchableOpacity>

               <TouchableOpacity className="w-20 h-20 rounded-full bg-[#EF4444] items-center justify-center shadow-2xl shadow-red-500/50">
                  <Pause size={36} color="white" fill="white" />
               </TouchableOpacity>

               <TouchableOpacity className="w-14 h-14 rounded-full bg-[#1C1C22] border border-[#2D2D35] items-center justify-center">
                  <SkipForward size={24} color="white" />
               </TouchableOpacity>
            </HStack>
          </VStack>

          {/* Recently Played */}
          <VStack className="w-full mt-4" space="md">
            <Text className="text-typography-400 text-xs font-bold uppercase tracking-widest ml-1">Recently Played</Text>
            <RecentTrack title="Autumn Leaves" artist="Miles Davis" duration="4:32" />
            <RecentTrack title="Take Five" artist="Dave Brubeck" duration="5:24" />
            <RecentTrack title="So What" artist="Miles Davis" duration="9:22" />
          </VStack>

        </VStack>
      </ScrollView>
    </Box>
  );
}
