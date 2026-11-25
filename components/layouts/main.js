import Head from 'next/head'
import dynamic from 'next/dynamic'
import NavBar from '../navbar'
import { Box, Container, useColorModeValue } from '@chakra-ui/react'
import Footer from '../footer'
import VoxelBunnyLoader from '../voxel-bunny-loader'
import DarkVeil from '../dark-veil'

const LazyVoxelBunny = dynamic(() => import('../voxel-bunny'), {
  ssr: false,
  loading: () => <VoxelBunnyLoader />
})

const Main = ({ children, router }) => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
  const isLight = useColorModeValue(true, false)
  const heroBaseGradient = useColorModeValue(
    'linear-gradient(180deg, #e7ece6 0%, #ede8dd 55%, #f0e7db 100%)',
    'linear-gradient(180deg, #070a0f 0%, #0d1117 48%, #14171c 100%)'
  )
  const dimOverlay = useColorModeValue(
    'rgba(240, 231, 219, 0.35)',
    'rgba(10, 13, 18, 0.36)'
  )
  const bottomFadeGradient = useColorModeValue(
    'linear-gradient(180deg, rgba(240, 231, 219, 0) 0%, rgba(240, 231, 219, 0.78) 62%, #f0e7db 100%)',
    'linear-gradient(180deg, rgba(20, 23, 28, 0) 0%, rgba(20, 23, 28, 0.8) 62%, #14171c 100%)'
  )

  return (
    <Box as="main" pb={8} position="relative" overflowX="clip">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta
          name="description"
          content="김예원 (Yewon Kim) - 한국외국어대학교 ELLT학과 & 컴퓨터공학부 포트폴리오"
        />
        <meta name="author" content="김예원 (Yewon Kim)" />
        <meta property="og:site_name" content="김예원 (Yewon Kim)" />
        <meta property="og:title" content="김예원 (Yewon Kim) - Homepage" />
        <meta property="og:type" content="website" />
        <link rel="icon" type="image/svg+xml" href={`${basePath}/favicon.svg`} />
        <link rel="apple-touch-icon" href={`${basePath}/favicon.svg`} />
        <title>김예원 (Yewon Kim) - Homepage</title>
      </Head>

      {/* 상단 DarkVeil 배경 + 하단 끊김 없는 그라데이션 연결 (마우스 인터랙션 OFF) */}
      <Box
        position="absolute"
        top={0}
        left={0}
        right={0}
        h={{ base: '660px', md: '860px' }}
        zIndex={0}
        pointerEvents="none"
        bg={heroBaseGradient}
        overflow="hidden"
      >
        <DarkVeil
          color="#81e6d9"
          speed={0.68}
          mouseInteraction={false}
          mouseStrength={0}
          lightMode={isLight}
          brightness={0.82}
          opacity={isLight ? 0.48 : 0.78}
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 42%, rgba(0,0,0,0.3) 76%, rgba(0,0,0,0) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.88) 42%, rgba(0,0,0,0.3) 76%, rgba(0,0,0,0) 100%)'
          }}
        />
        {/* 배경 딤드(Dimmed) 레이어 */}
        <Box
          position="absolute"
          inset={0}
          pointerEvents="none"
          bg={dimOverlay}
        />
        <Box
          position="absolute"
          left={0}
          right={0}
          bottom={0}
          h="45%"
          pointerEvents="none"
          bg={bottomFadeGradient}
        />
      </Box>

      <NavBar path={router.asPath} />

      <Container maxW="container.md" pt={14} position="relative" zIndex={1}>
        <LazyVoxelBunny />

        {children}

        <Footer />
      </Container>
    </Box>
  )
}

export default Main
